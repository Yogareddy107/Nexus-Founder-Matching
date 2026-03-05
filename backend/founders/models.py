from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    bio = models.TextField(blank=True)
    skills = models.CharField(max_length=500, blank=True, help_text="Comma-separated skills")
    experience = models.IntegerField(default=0)
    location = models.CharField(max_length=100, blank=True)
    linkedin = models.URLField(blank=True)
    portfolio = models.URLField(blank=True)
    role = models.CharField(max_length=20, choices=[
        ('Founder', 'Founder'),
        ('Co-founder', 'Co-founder'),
        ('Investor', 'Investor'),
    ], default='Founder')
    
    # Investor specific fields
    ticket_size_min = models.IntegerField(default=0)
    ticket_size_max = models.IntegerField(default=0)
    investment_interests = models.TextField(blank=True, help_text="Comma separated industries")
    
    def __str__(self):
        return f"{self.user.username}'s profile"

class StartupIdea(models.Model):
    founder = models.ForeignKey(User, on_delete=models.CASCADE, related_name="startup_ideas")
    title = models.CharField(max_length=200)
    description = models.TextField()
    industry = models.CharField(max_length=100)
    equity = models.IntegerField(default=10)
    stage = models.CharField(max_length=20, choices=[
        ('idea', 'Idea'),
        ('mvp', 'MVP'),
        ('launched', 'Launched'),
    ], default='idea')
    video_url = models.URLField(blank=True, null=True, help_text="Loom or YouTube pitch link")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class FundingRound(models.Model):
    startup = models.ForeignKey(StartupIdea, on_delete=models.CASCADE, related_name="funding_rounds")
    amount = models.IntegerField()
    valuation = models.IntegerField(blank=True, null=True)
    stage = models.CharField(max_length=50) # e.g., Pre-seed, Seed, Series A
    date = models.DateField()
    investors = models.TextField(blank=True)

    def __str__(self):
        return f"{self.startup.title} - {self.stage} Round"

class Milestone(models.Model):
    startup = models.ForeignKey(StartupIdea, on_delete=models.CASCADE, related_name="milestones")
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    date = models.DateField()
    is_completed = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.startup.title} - {self.title}"

class Application(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="applications")
    startup = models.ForeignKey(StartupIdea, on_delete=models.CASCADE, related_name="applications")
    message = models.TextField()
    status = models.CharField(max_length=20, choices=[
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('rejected', 'Rejected'),
    ], default="pending")
    applied_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} -> {self.startup.title}"
