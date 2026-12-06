
from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("product", "quantity", "price", "size", "color")
    can_delete = False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "customer_name",
        "email",
        "phone",
        "total_amount",
        "status",
        "created_at",
    )

    list_filter = ("status", "created_at")
    search_fields = (
        "customer_name",
        "email",
        "phone",
    )

    ordering = ("-created_at",)

    readonly_fields = (
        "user",
        "customer_name",
        "email",
        "phone",
        "address",
        "city",
        "pincode",
        "total_amount",
        "created_at",
    )

    list_editable = ("status",)

    inlines = [OrderItemInline]

