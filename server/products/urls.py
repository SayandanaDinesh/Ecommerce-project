from django.urls import path,include
from .views import ProductListView, ProductDetailView,ProductReviewListCreateView


urlpatterns = [
    path('products/', ProductListView.as_view()),
    path('products/<int:pk>/', ProductDetailView.as_view()),
    path(
    "products/<int:product_id>/reviews/",
    ProductReviewListCreateView.as_view(),
    name="product-reviews",
),
]