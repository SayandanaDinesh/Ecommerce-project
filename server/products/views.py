from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

# from .models import Product
from .serializers import ProductSerializer
from rest_framework import generics, permissions
from rest_framework.exceptions import ValidationError
from .models import Review, Product
from .serializers import ReviewSerializer


class ProductListView(APIView):

    def get(self, request):
        products = Product.objects.all()
        serializer = ProductSerializer(products, many=True)

        return Response(serializer.data)

    def post(self, request):
        serializer = ProductSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class ProductDetailView(APIView):

    def get(self, request, pk):

        try:
            product = Product.objects.get(pk=pk)

        except Product.DoesNotExist:
            return Response(
                {"message": "Product not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = ProductSerializer(product)

        return Response(serializer.data)

class ProductReviewListCreateView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer

    def get_queryset(self):
        return Review.objects.filter(
            product_id=self.kwargs["product_id"]
        ).select_related("user", "product")

    def get_permissions(self):
        if self.request.method == "POST":
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        product = generics.get_object_or_404(
            Product, pk=self.kwargs["product_id"]
        )

        if Review.objects.filter(
            product=product,
            user=self.request.user
        ).exists():
            raise ValidationError(
                {"detail": "You have already reviewed this product."}
            )

        serializer.save(
            product=product,
            user=self.request.user
        )
