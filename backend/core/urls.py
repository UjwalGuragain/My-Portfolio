from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    AchievementViewSet,
    CertificateViewSet,
    ContactMessageCreateView,
    ExperienceViewSet,
    HomeContentView,
    ProfileView,
    ProjectViewSet,
    ResumeDownloadView,
    ResumeInlineView,
    ResumeMetaView,
    ServiceViewSet,
    SkillViewSet,
)


router = DefaultRouter()
router.register(r"skills", SkillViewSet, basename="skill")
router.register(r"services", ServiceViewSet, basename="service")
router.register(r"projects", ProjectViewSet, basename="project")
router.register(r"experience", ExperienceViewSet, basename="experience")
router.register(r"achievements", AchievementViewSet, basename="achievement")
router.register(r"certificates", CertificateViewSet, basename="certificate")


urlpatterns = [
    path("home/", HomeContentView.as_view(), name="home-content"),
    path("profile/", ProfileView.as_view(), name="profile"),
    path("resume/", ResumeMetaView.as_view(), name="resume-meta"),
    path("resume/view/", ResumeInlineView.as_view(), name="resume-view"),
    path("resume/download/", ResumeDownloadView.as_view(), name="resume-download"),
    path("contact/", ContactMessageCreateView.as_view(), name="contact-message"),
    path("", include(router.urls)),
]
