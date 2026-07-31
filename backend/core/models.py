from django.db import models


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class SiteProfile(TimeStampedModel):
    site_title = models.CharField(max_length=120, default="Ujwal Guragain | Python & Django Full Stack Developer")
    meta_description = models.CharField(max_length=180, default="Premium portfolio for a Python and Django full stack developer.")
    full_name = models.CharField(max_length=120, default="Ujwal Guragain")
    headline = models.CharField(max_length=180, default="Python Developer | Django Developer | Full Stack Developer")
    bio = models.TextField(default="I build clean, scalable, and performance-focused web products with Django, REST APIs, and React.")
    availability = models.CharField(max_length=120, default="Available for freelance and full-time opportunities")
    email = models.EmailField(default="hello@ujwalguragain.com.np")
    github_url = models.URLField(blank=True, default="https://github.com/")
    linkedin_url = models.URLField(blank=True, default="https://linkedin.com/")
    location = models.CharField(max_length=120, default="Kathmandu, Nepal")
    avatar = models.ImageField(upload_to="profile/", blank=True, null=True)
    hero_roles = models.JSONField(default=list, blank=True)
    education_items = models.JSONField(default=list, blank=True)
    career_goals = models.JSONField(default=list, blank=True)
    resume_note = models.CharField(max_length=160, default="Open my CV in a polished PDF viewer or download it directly.")

    class Meta:
        verbose_name = "Site Profile"

    def __str__(self) -> str:
        return self.full_name


class Skill(TimeStampedModel):
    CATEGORY_CHOICES = [
        ("Backend", "Backend"),
        ("Frontend", "Frontend"),
        ("Database", "Database"),
        ("DevOps", "DevOps"),
        ("Tools", "Tools"),
    ]

    name = models.CharField(max_length=120)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default="Backend")
    proficiency = models.PositiveSmallIntegerField(default=80)
    description = models.CharField(max_length=180, blank=True)
    icon = models.CharField(max_length=60, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]

    def __str__(self) -> str:
        return self.name


class Service(TimeStampedModel):
    title = models.CharField(max_length=120)
    description = models.CharField(max_length=220)
    icon = models.CharField(max_length=60, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "title"]

    def __str__(self) -> str:
        return self.title


class Project(TimeStampedModel):
    title = models.CharField(max_length=140)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    technologies = models.JSONField(default=list, blank=True)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    image = models.ImageField(upload_to="projects/", blank=True, null=True)
    featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-featured", "order", "title"]

    def __str__(self) -> str:
        return self.title


class Experience(TimeStampedModel):
    title = models.CharField(max_length=140)
    company = models.CharField(max_length=140)
    location = models.CharField(max_length=120, blank=True)
    start_date = models.CharField(max_length=30)
    end_date = models.CharField(max_length=30, blank=True)
    currently_working = models.BooleanField(default=False)
    summary = models.TextField()
    highlights = models.JSONField(default=list, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-order", "-start_date"]

    def __str__(self) -> str:
        return f"{self.title} @ {self.company}"


class Achievement(TimeStampedModel):
    label = models.CharField(max_length=120)
    value = models.PositiveIntegerField(default=0)
    suffix = models.CharField(max_length=20, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "label"]

    def __str__(self) -> str:
        return self.label


class Certificate(TimeStampedModel):
    title = models.CharField(max_length=160)
    issuer = models.CharField(max_length=140)
    issued_on = models.CharField(max_length=40, blank=True)
    credential_url = models.URLField(blank=True)
    image = models.ImageField(upload_to="certificates/", blank=True, null=True)
    description = models.CharField(max_length=240, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "title"]

    def __str__(self) -> str:
        return self.title


class Resume(TimeStampedModel):
    title = models.CharField(max_length=120, default="Ujwal Guragain CV")
    file = models.FileField(upload_to="resume/", blank=True, null=True)
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ["-updated_at"]

    def __str__(self) -> str:
        return self.title


class ContactMessage(TimeStampedModel):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=160)
    message = models.TextField()
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} - {self.subject}"
