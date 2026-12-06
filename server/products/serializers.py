from rest_framework import serializers
from .models import Product, Review


class ProductSerializer(serializers.ModelSerializer):

    average_rating = serializers.SerializerMethodField()
    review_count = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "description",
            "price",
            "image",
            "brand",
            "colors",
            "sizes",
            "dress_style",
            "category",
            "stock",
            "created_at",
            "average_rating",
            "review_count",
        ]

    def get_average_rating(self, obj):
        reviews = obj.reviews.all()

        if not reviews.exists():
            return 0

        total = sum(review.rating for review in reviews)

        return round(total / reviews.count(), 1)

    def get_review_count(self, obj):
        return obj.reviews.count()


class ReviewSerializer(serializers.ModelSerializer):

    user_name = serializers.ReadOnlyField(
        source="user.username"
    )

    class Meta:
        model = Review
        fields = [
            "id",
            "product",
            "user",
            "user_name",
            "rating",
            "comment",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "product",
            "user",
            "user_name",
            "created_at",
        ]