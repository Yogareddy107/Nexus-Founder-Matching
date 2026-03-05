from rest_framework import generics, permissions, status, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import action
from django.contrib.auth.models import User
from .models import Profile, StartupIdea, Application, FundingRound, Milestone
from .serializers import (
    UserSerializer, ProfileSerializer, StartupIdeaSerializer, 
    ApplicationSerializer, FundingRoundSerializer, MilestoneSerializer
)
from django.db.models import Q, Sum

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = UserSerializer

class ProfileViewSet(viewsets.ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    
    def get_queryset(self):
        if self.action == 'list':
            return Profile.objects.exclude(user=self.request.user)
        return Profile.objects.filter(user=self.request.user)

    @action(detail=False, methods=['get', 'put', 'patch'])
    def me(self, request):
        profile, created = Profile.objects.get_or_create(user=request.user)
        if request.method == 'GET':
            serializer = self.get_serializer(profile)
            return Response(serializer.data)
        
        serializer = self.get_serializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def matches(self, request):
        profile, created = Profile.objects.get_or_create(user=request.user)
        from .matching import get_matches
        matches = get_matches(profile)
        
        results = []
        for m in matches:
            p_data = self.get_serializer(m['profile']).data
            results.append({
                'profile': p_data,
                'compatibility': m['compatibility']
            })
        return Response(results)

class StartupIdeaViewSet(viewsets.ModelViewSet):
    queryset = StartupIdea.objects.all()
    serializer_class = StartupIdeaSerializer

    def perform_create(self, serializer):
        serializer.save(founder=self.request.user)

class ApplicationViewSet(viewsets.ModelViewSet):
    queryset = Application.objects.all()
    serializer_class = ApplicationSerializer

    def get_queryset(self):
        return Application.objects.filter(Q(user=self.request.user) | Q(startup__founder=self.request.user))

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class FundingRoundViewSet(viewsets.ModelViewSet):
    queryset = FundingRound.objects.all()
    serializer_class = FundingRoundSerializer
    
    def get_queryset(self):
        return FundingRound.objects.filter(startup__founder=self.request.user)

class MilestoneViewSet(viewsets.ModelViewSet):
    queryset = Milestone.objects.all()
    serializer_class = MilestoneSerializer
    
    def get_queryset(self):
        return Milestone.objects.filter(startup__founder=self.request.user)

class RecommendationsView(APIView):
    def get(self, request):
        profile = request.user.profile
        from .matching import get_recommendations
        recs = get_recommendations(profile)
        
        results = []
        for r in recs:
            p_data = ProfileSerializer(r['profile']).data
            results.append({
                'profile': p_data,
                'compatibility': r['compatibility']
            })
        return Response(results)

class AdminStatsView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        total_users = User.objects.count()
        total_founders = Profile.objects.filter(role='Founder').count()
        total_investors = Profile.objects.filter(role='Investor').count()
        total_ideas = StartupIdea.objects.count()
        total_funding = FundingRound.objects.aggregate(total=Sum('amount'))['total'] or 0
        total_rounds = FundingRound.objects.count()
        
        return Response({
            'total_users': total_users,
            'total_founders': total_founders,
            'total_investors': total_investors,
            'total_ideas': total_ideas,
            'total_funding': total_funding,
            'total_rounds': total_rounds,
        })
