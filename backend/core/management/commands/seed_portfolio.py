from pathlib import Path

from django.core.files import File
from django.core.management.base import BaseCommand

from core.models import Achievement, Certificate, Experience, Project, Resume, Service, SiteProfile, Skill


class Command(BaseCommand):
    help = "Seed the portfolio with the CV-derived content and resume PDF."

    def handle(self, *args, **options):
        SiteProfile.objects.update_or_create(
            id=1,
            defaults={
                "site_title": "Ujwal Guragain | Django Intern",
                "meta_description": "BSc (Hons) Computing student and Django intern at EkGhanti Services building modern web applications.",
                "full_name": "Ujwal Guragain",
                "headline": "Django Intern | Python Developer | Full Stack Developer",
                "bio": (
                    "BSc (Hons) Computing student and Django intern at EkGhanti Services in Panipokhari, Lazimpat. "
                    "Hands-on with full-stack web applications and backend systems using Java, Python, JDBC, MySQL, React, HTML, CSS, "
                    "and JavaScript. Focused on clean code, MVC/MVT architecture, and scalable backend design."
                ),
                "availability": "Open to internship and junior Django roles",
                "email": "ujwalguragain436@gmail.com",
                "github_url": "https://github.com/UjwalGuragain",
                "linkedin_url": "https://www.linkedin.com/in/ujwal-guragain/",
                "location": "Sundarharaincha-12, Morang, Nepal",
                "hero_roles": ["Django Intern", "Python Developer", "Full Stack Developer"],
                "education_items": [
                    "BSc (Hons) Computing, Itahari International College - Expected 2027",
                    "Higher Secondary Education (+2), Sukuna Secondary School - 2024",
                    "Secondary Education (SEE), Gothatar English Secondary Boarding School - 2022",
                ],
                "career_goals": [
                    "Contribute meaningful technical value as a Django intern and junior developer",
                    "Build scalable products with clean backend architecture and polished interfaces",
                    "Keep growing in backend engineering, system design, and product delivery",
                ],
                "resume_note": "Open my CV in an embedded PDF viewer or download it directly.",
            },
        )

        profile = SiteProfile.objects.get(id=1)
        avatar_path = Path(__file__).resolve().parents[3] / "media" / "profile" / "Ujwal_Guragain_Profile.JPG"
        if avatar_path.exists():
            with avatar_path.open("rb") as file_handle:
                profile.avatar.save(avatar_path.name, File(file_handle), save=True)

        resume_path = Path(__file__).resolve().parents[3] / "media" / "resume" / "Ujwal_Guragain_CV.pdf"
        if resume_path.exists():
            resume, _ = Resume.objects.get_or_create(title="Ujwal Guragain CV")
            with resume_path.open("rb") as file_handle:
                resume.file.save(resume_path.name, File(file_handle), save=False)
            resume.active = True
            resume.save()

        Skill.objects.all().delete()
        Service.objects.all().delete()
        Project.objects.all().delete()
        Experience.objects.all().delete()
        Achievement.objects.all().delete()
        Certificate.objects.all().delete()

        skills = [
            ("Python", "Backend", 96, "Primary backend programming language."),
            ("Django", "Backend", 95, "Scalable and admin-friendly backend development."),
            ("Django REST Framework", "Backend", 94, "API development and serialization."),
            ("Java", "Backend", 92, "Full-stack application development and OOP."),
            ("JavaScript", "Frontend", 90, "Interactive frontend behavior and validation."),
            ("React", "Frontend", 88, "Modern component-based frontend UI."),
            ("HTML5", "Frontend", 96, "Semantic markup and structure."),
            ("CSS3", "Frontend", 94, "Responsive layout and visual styling."),
            ("MySQL", "Database", 92, "Relational schema design and CRUD workflows."),
            ("Git", "Tools", 93, "Version control and collaboration."),
            ("GitHub", "Tools", 93, "Repository management and code sharing."),
            ("Node.js", "Backend", 84, "Server-side JavaScript for project work."),
            ("JDBC", "Backend", 88, "Java database connectivity."),
            ("MVC / MVT", "Backend", 90, "Architecture patterns used in real projects."),
            ("CRUD Operations", "Backend", 97, "Core application workflows."),
            ("Session Handling", "Backend", 90, "Authentication and stateful user flows."),
            ("Database Design", "Database", 92, "Normalized, practical data models."),
        ]

        for order, (name, category, proficiency, description) in enumerate(skills, start=1):
            Skill.objects.create(name=name, category=category, proficiency=proficiency, description=description, order=order)

        services = [
            ("Web Development", "Responsive, premium web applications with modern UI and clean architecture."),
            ("REST API Development", "Backend APIs with validation, serialization, and maintainability."),
            ("Backend Development", "Reliable server-side logic, authentication, and business rules."),
            ("Database Design", "Structured schemas and relational data workflows."),
            ("Automation Scripts", "Practical scripts that reduce repetitive work and manual steps."),
        ]

        for order, (title, description) in enumerate(services, start=1):
            Service.objects.create(title=title, description=description, order=order)

        projects = [
            (
                "GEARGO Mechanic Hiring System",
                "geargo-mechanic-hiring-system",
                "A full-stack mechanic hiring platform that streamlines the service lifecycle from customer accounts to mechanic onboarding and booking coordination.",
                ["React", "Node.js", "MySQL", "CSS", "JavaScript"],
                True,
                "https://github.com/UjwalGuragain/geargo",
            ),
            (
                "BookMyEvent Event Management System",
                "bookmyevent-event-management-system",
                "A full-stack event management platform covering authentication, event discovery, booking, and admin control.",
                ["Java", "JDBC", "MySQL", "JSP", "CSS", "JavaScript"],
                True,
                "https://github.com/UjwalGuragain/bookmyevent",
            ),
            (
                "Gym Management System",
                "gym-management-system",
                "A desktop application for managing member registrations, plans, attendance, and renewals.",
                ["Java"],
                False,
                "https://github.com/UjwalGuragain/Gym-Management-System",
            ),
            (
                "Inventory Management System",
                "inventory-management-system",
                "A database-driven inventory tracker with real-time stock monitoring and CRUD workflows.",
                ["Python"],
                False,
                "https://github.com/UjwalGuragain/Inventory-Management-System",
            ),
            (
                "Inso Ecommerce Website",
                "inso-ecommerce-website",
                "A responsive watch sales website with dynamic product listings, category filtering, and a conversion-focused UI.",
                ["HTML", "CSS", "JavaScript"],
                False,
                "https://github.com/UjwalGuragain/Inventory-Management-System",
            ),
        ]

        for order, (title, slug, description, technologies, featured, live_url) in enumerate(projects, start=1):
            Project.objects.create(
                title=title,
                slug=slug,
                description=description,
                technologies=technologies,
                github_url="https://github.com/UjwalGuragain",
                live_url=live_url,
                featured=featured,
                order=order,
            )

        experiences = [
            (
                "Django Intern",
                "EkGhanti Services",
                "Panipokhari, Lazimpat",
                "2026",
                "Present",
                True,
                "Working as a Django intern at EkGhanti Services with focus on backend tasks, admin workflows, and API development.",
                ["Django backend tasks", "API development", "Admin workflows"],
            ),
        ]

        for order, (title, company, location, start_date, end_date, current, summary, highlights) in enumerate(experiences, start=1):
            Experience.objects.create(
                title=title,
                company=company,
                location=location,
                start_date=start_date,
                end_date=end_date,
                currently_working=current,
                summary=summary,
                highlights=highlights,
                order=order,
            )

        achievements = [
            ("Projects Completed", 5, "+"),
            ("Core Technologies", 17, "+"),
            ("Software Categories", 5, "+"),
            ("Certificates", 1, "+"),
        ]

        for order, (label, value, suffix) in enumerate(achievements, start=1):
            Achievement.objects.create(label=label, value=value, suffix=suffix, order=order)

        Certificate.objects.create(
            title="Django Web Development",
            issuer="Professional Training",
            issued_on="Completed",
            description="Completed comprehensive training in Python-based web development with Django.",
            order=1,
        )

        self.stdout.write(self.style.SUCCESS("Portfolio content seeded successfully."))
