from io import BytesIO

from django.http import FileResponse, Http404, HttpResponse
from django.shortcuts import get_object_or_404
from django.utils.decorators import method_decorator
from django.views.decorators.clickjacking import xframe_options_exempt
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle
from rest_framework import generics, mixins, viewsets
from rest_framework.decorators import api_view
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from django.http import JsonResponse

from .models import Achievement, Certificate, ContactMessage, Experience, Project, Resume, Service, SiteProfile, Skill
from .serializers import (
    AchievementSerializer,
    CertificateSerializer,
    ContactMessageSerializer,
    ExperienceSerializer,
    ProjectSerializer,
    ResumeSerializer,
    ServiceSerializer,
    SiteProfileSerializer,
    SkillSerializer,
)


def _singleton(model):
    return model.objects.order_by("-updated_at").first()


def _build_resume_pdf(profile: SiteProfile | None, resume: Resume | None) -> BytesIO:
    buffer = BytesIO()
    document = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=18 * mm,
        leftMargin=18 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
    )
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name="Hero", parent=styles["Title"], fontSize=22, leading=26, textColor=colors.HexColor("#0F172A")))
    styles.add(ParagraphStyle(name="Section", parent=styles["Heading2"], fontSize=12, leading=15, textColor=colors.HexColor("#1D4ED8")))
    styles.add(ParagraphStyle(name="Body", parent=styles["BodyText"], fontSize=10.5, leading=15, textColor=colors.HexColor("#111827")))

    story = []
    story.append(Paragraph(profile.full_name if profile else "Ujwal Guragain", styles["Hero"]))
    story.append(Paragraph(profile.headline if profile else "Python Developer | Django Developer | Full Stack Developer", styles["Body"]))
    story.append(Spacer(1, 6 * mm))
    story.append(Paragraph("Professional Summary", styles["Section"]))
    story.append(Paragraph(profile.bio if profile else "Full stack developer focused on Django, REST APIs, React, and premium user experiences.", styles["Body"]))
    story.append(Spacer(1, 4 * mm))

    tech_row = ["Python", "Django", "Django REST Framework", "React", "PostgreSQL", "Docker"]
    if profile and profile.hero_roles:
        tech_row = list(profile.hero_roles)

    table = Table([[item for item in tech_row]], colWidths=[40 * mm] * max(1, len(tech_row)))
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#E0E7FF")),
        ("TEXTCOLOR", (0, 0), (-1, -1), colors.HexColor("#111827")),
        ("INNERGRID", (0, 0), (-1, -1), 0.5, colors.white),
        ("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#93C5FD")),
        ("ALIGN", (0, 0), (-1, -1), "CENTER"),
        ("FONTSIZE", (0, 0), (-1, -1), 10),
    ]))
    story.append(table)
    story.append(Spacer(1, 6 * mm))
    story.append(Paragraph("Contact", styles["Section"]))
    contact_lines = [
        f"Email: {profile.email if profile else 'hello@ujwalguragain.com.np'}",
        f"Location: {profile.location if profile else 'Kathmandu, Nepal'}",
        f"GitHub: {profile.github_url if profile else 'https://github.com/'}",
        f"LinkedIn: {profile.linkedin_url if profile else 'https://linkedin.com/'}",
    ]
    for line in contact_lines:
        story.append(Paragraph(line, styles["Body"]))

    document.build(story)
    buffer.seek(0)
    return buffer


class ProfileView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        profile = _singleton(SiteProfile)
        return Response(SiteProfileSerializer(profile, context={"request": request}).data if profile else {})


class HomeContentView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        profile = _singleton(SiteProfile)
        resume = Resume.objects.filter(active=True).order_by("-updated_at").first()
        payload = {
            "profile": SiteProfileSerializer(profile, context={"request": request}).data if profile else {},
            "skills": SkillSerializer(Skill.objects.all(), many=True, context={"request": request}).data,
            "services": ServiceSerializer(Service.objects.all(), many=True, context={"request": request}).data,
            "projects": ProjectSerializer(Project.objects.all(), many=True, context={"request": request}).data,
            "experiences": ExperienceSerializer(Experience.objects.all(), many=True, context={"request": request}).data,
            "achievements": AchievementSerializer(Achievement.objects.all(), many=True, context={"request": request}).data,
            "certificates": CertificateSerializer(Certificate.objects.all(), many=True, context={"request": request}).data,
            "resume": ResumeSerializer(resume, context={"request": request}).data if resume else {},
        }
        return Response(payload)


class SkillViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class ExperienceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer


class AchievementViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Achievement.objects.all()
    serializer_class = AchievementSerializer


class CertificateViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Certificate.objects.all()
    serializer_class = CertificateSerializer


class ResumeMetaView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        resume = Resume.objects.filter(active=True).order_by("-updated_at").first()
        if not resume:
            return Response({"detail": "Resume not configured."}, status=404)
        return Response(ResumeSerializer(resume, context={"request": request}).data)


class ResumeInlineView(APIView):
    permission_classes = [AllowAny]

    @method_decorator(xframe_options_exempt)
    def dispatch(self, *args, **kwargs):
        return super().dispatch(*args, **kwargs)

    def get(self, request):
        resume = Resume.objects.filter(active=True).order_by("-updated_at").first()
        profile = _singleton(SiteProfile)
        if resume and resume.file:
            return FileResponse(resume.file.open("rb"), content_type="application/pdf")

        response = HttpResponse(content_type="application/pdf")
        response["Content-Disposition"] = 'inline; filename="ujwal-guragain-cv.pdf"'
        pdf_buffer = _build_resume_pdf(profile, resume)
        response.write(pdf_buffer.getvalue())
        return response


class ResumeDownloadView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        resume = Resume.objects.filter(active=True).order_by("-updated_at").first()
        profile = _singleton(SiteProfile)
        if resume and resume.file:
            file_handle = resume.file.open("rb")
            response = FileResponse(file_handle, content_type="application/pdf")
            response["Content-Disposition"] = f'attachment; filename="{resume.file.name.split("/")[-1]}"'
            return response

        response = HttpResponse(content_type="application/pdf")
        response["Content-Disposition"] = 'attachment; filename="ujwal-guragain-cv.pdf"'
        pdf_buffer = _build_resume_pdf(profile, resume)
        response.write(pdf_buffer.getvalue())
        return response


class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]

def api_root(request):
    return JsonResponse(
        {
            "name": "Ujwal Guragain Portfolio API",
            "status": "healthy",
            "version": "1.0.0",
            "author": "Ujwal Guragain",
            "documentation": "/api/",
            "website": "https://ujwalguragain.com.np",
        }
    )

