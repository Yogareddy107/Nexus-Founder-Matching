from .models import Profile

def calculate_compatibility(user1_profile, user2_profile):
    """
    Advanced AI-inspired compatibility scoring between two founders.
    Returns a score (0-100) and a breakdown of factors.
    """
    score = 0
    breakdown = {}

    # 1. Skill Match (Weight: 45)
    skills1 = {s.strip().lower() for s in user1_profile.skills.split(',') if s.strip()}
    skills2 = {s.strip().lower() for s in user2_profile.skills.split(',') if s.strip()}
    common_skills = skills1.intersection(skills2)
    
    # We want COMPLEMENTARY skills for co-founders, 
    # but some overlap is good for communication.
    skill_score = (len(common_skills) * 10) # 10 points per shared skill
    complementary_score = (abs(len(skills1) - len(skills2)) * 5) # Value in different skill set sizes
    
    breakdown['skill_match'] = min(45, skill_score + complementary_score)
    score += breakdown['skill_match']

    # 2. Experience Synergy (Weight: 30)
    # Similar experience levels or high-low synergy
    exp_diff = abs(user1_profile.experience - user2_profile.experience)
    if exp_diff <= 2:
        breakdown['experience_synergy'] = 30
    elif exp_diff <= 5:
        breakdown['experience_synergy'] = 20
    else:
        breakdown['experience_synergy'] = 10
    score += breakdown['experience_synergy']

    # 3. Location / Logistics (Weight: 25)
    if user1_profile.location and user2_profile.location and user1_profile.location.lower() == user2_profile.location.lower():
        breakdown['logistics'] = 25
    else:
        breakdown['logistics'] = 10 # Remote compatibility
    score += breakdown['logistics']

    return {
        'total_score': min(100, score),
        'breakdown': breakdown,
        'label': 'High Compatibility' if score > 80 else 'Medium Compatibility' if score > 50 else 'Potential Match'
    }

def get_matches(user_profile):
    matches = []
    others = Profile.objects.exclude(id=user_profile.id)
    
    for other in others:
        comp = calculate_compatibility(user_profile, other)
        matches.append({
            'profile': other,
            'compatibility': comp
        })
    
def get_recommendations(user_profile):
    from .models import Profile
    matches = get_matches(user_profile)
    
    # Simple recommendation logic: Top 3 highest scores
    # But could also weight by specific factors like 'is_investor' if user is founder, etc.
    recommendations = matches[:3]
    return recommendations

# Update get_matches to handle limited results if needed
