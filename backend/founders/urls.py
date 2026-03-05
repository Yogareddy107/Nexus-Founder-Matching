from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegisterView, ProfileViewSet, StartupIdeaViewSet, ApplicationViewSet, FundingRoundViewSet, MilestoneViewSet, RecommendationsView, AdminStatsView

router = DefaultRouter()
router.register(r'profiles', ProfileViewSet)
router.register(r'startups', StartupIdeaViewSet)
router.register(r'applications', ApplicationViewSet)
router.register(r'funding-rounds', FundingRoundViewSet)
router.register(r'milestones', MilestoneViewSet)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('recommendations/', RecommendationsView.as_view(), name='recommendations'),
    path('admin/stats/', AdminStatsView.as_view(), name='admin_stats'),
    path('', include(router.urls)),
]
