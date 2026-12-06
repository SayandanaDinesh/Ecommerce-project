
from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from products.models import Product
from .models import CartItem


class CartView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        cart_items = CartItem.objects.filter(
            user=request.user
        ).select_related("product")

        data = []

        for item in cart_items:
            data.append({
                "id": item.id,
                "product_id": item.product.id,
                "name": item.product.name,
                "description": item.product.description,
                "price": str(item.product.price),
                "image": item.product.image,
                "stock": item.product.stock,
                "quantity": item.quantity,
                "color": item.color,
                "size": item.size,
            })

        return Response(data)

    def post(self, request):
        product_id = request.data.get("product_id")
        quantity = request.data.get("quantity", 1)
        color = request.data.get("color", "")
        size = request.data.get("size", "")

        if not product_id:
            return Response(
                {"error": "Product ID is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            quantity = int(quantity)
            if quantity < 1:
                raise ValueError
        except (TypeError, ValueError):
            return Response(
                {"error": "Quantity must be at least 1."},
                status=status.HTTP_400_BAD_REQUEST
            )

        product = get_object_or_404(Product, id=product_id)

        cart_item, created = CartItem.objects.get_or_create(
            user=request.user,
            product=product,
            color=color,
            size=size,
            defaults={"quantity": quantity}
        )

        if not created:
            cart_item.quantity += quantity
            cart_item.save()

        return Response({
            "id": cart_item.id,
            "message": "Product added to cart successfully.",
            "product_id": product.id,
            "product_name": product.name,
            "quantity": cart_item.quantity,
            "color": cart_item.color,
            "size": cart_item.size
        }, status=status.HTTP_201_CREATED)

    def patch(self, request):
        item_id = request.data.get("cart_item_id")
        quantity = request.data.get("quantity")

        if not item_id or quantity is None:
            return Response(
                {"error": "Cart item ID and quantity are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            quantity = int(quantity)
            if quantity < 1:
                raise ValueError
        except (TypeError, ValueError):
            return Response(
                {"error": "Quantity must be at least 1."},
                status=status.HTTP_400_BAD_REQUEST
            )

        item = get_object_or_404(
            CartItem,
            id=item_id,
            user=request.user
        )

        item.quantity = quantity
        item.save()

        return Response({"message": "Cart quantity updated."})

    def delete(self, request):
        item_id = request.data.get("cart_item_id")

        if not item_id:
            return Response(
                {"error": "Cart item ID is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        item = get_object_or_404(
            CartItem,
            id=item_id,
            user=request.user
        )

        item.delete()

        return Response(
            {"message": "Cart item removed."},
            status=status.HTTP_200_OK
        )
