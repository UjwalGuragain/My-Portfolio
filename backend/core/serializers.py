from rest_framework import serializers

from .models import Achievement, Certificate, ContactMessage, Experience, Project, Resume, Service, SiteProfile, Skill


def _file_url(instance, field_name: str, request) -> str:
    field = getattr(instance, field_name, None)
    if not field:
        return ""
    url = field.url
    if request is not None:
        return request.build_absolute_uri(url)
    return url


class SiteProfileSerializer(serializers.ModelSerializer):
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = SiteProfile
        fields = [
            "site_title",
            "meta_description",
            "full_name",
            "headline",
            "bio",
            "availability",
            "email",
            "github_url",
            "linkedin_url",
            "location",
            "hero_roles",
            "education_items",
            "career_goals",
            "resume_note",
            "avatar_url",
        ]

    def get_avatar_url(self, obj):
        return _file_url(obj, "avatar", self.context.get("request"))


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ["id", "name", "category", "proficiency", "description", "icon", "order"]


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ["id", "title", "description", "icon", "order"]


class ProjectSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "slug",
            "description",
            "technologies",
            "github_url",
            "live_url",
            "featured",
            "order",
            "image_url",
        ]

    def get_image_url(self, obj):
        return _file_url(obj, "image", self.context.get("request"))


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = [
            "id",
            "title",
            "company",
            "location",
            "start_date",
            "end_date",
            "currently_working",
            "summary",
            "highlights",
            "order",
        ]


class AchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Achievement
        fields = ["id", "label", "value", "suffix", "order"]


class CertificateSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Certificate
        fields = ["id", "title", "issuer", "issued_on", "credential_url", "description", "order", "image_url"]

    def get_image_url(self, obj):
        return _file_url(obj, "image", self.context.get("request"))


class ResumeSerializer(serializers.ModelSerializer):
    view_url = serializers.SerializerMethodField()
    download_url = serializers.SerializerMethodField()

    class Meta:
        model = Resume
        fields = ["id", "title", "active", "updated_at", "view_url", "download_url"]

    def _base(self, request):
        if request is not None:
            return request.build_absolute_uri("/").rstrip("/")
        return ""

    def get_view_url(self, obj):
        request = self.context.get("request")
        return f"{self._base(request)}/api/resume/view/"

    def get_download_url(self, obj):
        request = self.context.get("request")
        return f"{self._base(request)}/api/resume/download/"


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "subject", "message", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_name(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError("Name must be at least 2 characters long.")
        return value.strip()

    def validate_subject(self, value):
        if len(value.strip()) < 3:
            raise serializers.ValidationError("Subject must be at least 3 characters long.")
        return value.strip()

    def validate_message(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError("Message must be at least 20 characters long.")
        return value.strip()
