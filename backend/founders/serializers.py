from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Profile, StartupIdea, Application, FundingRound, Milestone

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'is_staff', 'is_superuser']
        extra_kwargs = {
            'password': {'write_only': True},
            'is_staff': {'read_only': True},
            'is_superuser': {'read_only': True}
        }

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = Profile
        fields = ['id', 'user', 'bio', 'skills', 'experience', 'location', 'role', 'linkedin', 'portfolio', 'ticket_size_min', 'ticket_size_max', 'investment_interests']
        read_only_fields = ['user']

class FundingRoundSerializer(serializers.ModelSerializer):
    class Meta:
        model = FundingRound
        fields = '__all__'

class MilestoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Milestone
        fields = '__all__'

class StartupIdeaSerializer(serializers.ModelSerializer):
    founder_name = serializers.ReadOnlyField(source='founder.username')
    funding_rounds = FundingRoundSerializer(many=True, read_only=True)
    milestones = MilestoneSerializer(many=True, read_only=True)

    class Meta:
        model = StartupIdea
        fields = ['id', 'founder', 'founder_name', 'title', 'description', 'industry', 'equity', 'stage', 'video_url', 'created_at', 'funding_rounds', 'milestones']
        read_only_fields = ['founder']

class ApplicationSerializer(serializers.ModelSerializer):
    user_name = serializers.ReadOnlyField(source='user.username')
    startup_title = serializers.ReadOnlyField(source='startup.title')
    
    class Meta:
        model = Application
        fields = '__all__'
        read_only_fields = ['user']
