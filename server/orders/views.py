
from decimal import Decimal
from django.db import transaction
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .models import Order, OrderItem
from products.models import Product


DELIVERY_FEE = Decimal("15.00")
DISCOUNT_RATE = Decimal("0.20")


class OrderListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(
            user=request.user
        ).prefetch_related(
            "items__product"
        ).order_by("-created_at")

        data = []

        for order in orders:
            items = []

            for item in order.items.all():
                items.append({
                    "product_id": item.product.id,
                    "product_name": item.product.name,
                    "quantity": item.quantity,
                    "price": str(item.price),
                    "subtotal": str(item.price * item.quantity),
                    "size": item.size,
                    "color": item.color,
                })

            data.append({
                "id": order.id,
                "customer_name": order.customer_name,
                "email": order.email,
                "phone": order.phone,
                "address": order.address,
                "city": order.city,
                "pincode": order.pincode,
                "total_amount": str(order.total_amount),
                "status": order.status,
                "created_at": order.created_at.isoformat(),
                "items": items,
            })

        return Response(data)

    def post(self, request):
        data = request.data
        items = data.get("items")

        required_fields = [
            "customer_name",
            "email",
            "phone",
            "address",
            "city",
            "pincode",
        ]

        for field in required_fields:
            if not data.get(field):
                return Response(
                    {"error": f"{field} is required"},
                    status=status.HTTP_400_BAD_REQUEST
                )

        if not isinstance(items, list) or not items:
            return Response(
                {"error": "At least one product is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Keep different size/color combinations separate.
        quantities = {}

        for item in items:
            if not isinstance(item, dict):
                return Response(
                    {"error": "Invalid item format"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            try:
                product_id = int(item.get("product_id"))
                quantity = int(item.get("quantity"))
            except (TypeError, ValueError):
                return Response(
                    {"error": "Invalid product ID or quantity"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if product_id <= 0 or quantity <= 0:
                return Response(
                    {"error": "Product ID and quantity must be positive"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            size = str(item.get("size") or "")
            color = str(item.get("color") or "")

            key = (product_id, size, color)

            quantities[key] = quantities.get(key, 0) + quantity

        promo_code = str(
            data.get("promo_code", "")
        ).strip().upper()

        if promo_code and promo_code != "SAVE20":
            return Response(
                {"error": "Invalid promo code"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            with transaction.atomic():
                product_ids = sorted({
                    key[0] for key in quantities
                })

                products = {
                    product.id: product
                    for product in Product.objects.select_for_update()
                    .filter(id__in=product_ids)
                }

                # Check total stock across all variants of each product.
                stock_required = {}

                for (product_id, size, color), quantity in quantities.items():
                    stock_required[product_id] = (
                        stock_required.get(product_id, 0) + quantity
                    )

                for product_id, required in stock_required.items():
                    product = products.get(product_id)

                    if product is None:
                        return Response(
                            {"error": f"Product {product_id} not found"},
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    if product.stock < required:
                        return Response(
                            {
                                "error": (
                                    f"Only {product.stock} units of "
                                    f"{product.name} are available"
                                )
                            },
                            status=status.HTTP_400_BAD_REQUEST
                        )

                order_items = []
                subtotal = Decimal("0.00")

                for (product_id, size, color), quantity in quantities.items():
                    product = products[product_id]
                    price = product.price

                    subtotal += price * quantity

                    order_items.append(
                        OrderItem(
                            product=product,
                            quantity=quantity,
                            price=price,
                            size=size,
                            color=color,
                        )
                    )

                discount = (
                    subtotal * DISCOUNT_RATE
                    if promo_code == "SAVE20"
                    else Decimal("0.00")
                )

                delivery_fee = (
                    DELIVERY_FEE if order_items else Decimal("0.00")
                )

                total = subtotal - discount + delivery_fee

                order = Order.objects.create(
                    user=request.user,
                    customer_name=data["customer_name"],
                    email=data["email"],
                    phone=data["phone"],
                    address=data["address"],
                    city=data["city"],
                    pincode=data["pincode"],
                    total_amount=total,
                )

                for item in order_items:
                    item.order = order

                OrderItem.objects.bulk_create(order_items)

                for product_id, quantity in stock_required.items():
                    product = products[product_id]
                    product.stock -= quantity
                    product.save(update_fields=["stock"])

            return Response(
                {
                    "message": "Order created successfully",
                    "order_id": order.id,
                    "subtotal": str(subtotal),
                    "discount": str(discount),
                    "delivery_fee": str(delivery_fee),
                    "total_amount": str(total),
                },
                status=status.HTTP_201_CREATED
            )

        except Exception as error:
            print("Order creation error:", error)

            return Response(
                {"error": "Unable to create order"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
