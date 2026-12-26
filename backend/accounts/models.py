
from django.contrib.auth.base_user import BaseUserManager
from django.contrib.auth.models import AbstractUser
from django.db import models


class UserManager(BaseUserManager):
    use_in_migrations = True

    def _create_user(self, email, password, **extra_fields):
        if not email:
            raise ValueError('The email address must be set')

        email = self.normalize_email(email).strip().lower()

        if extra_fields.get('role') not in self.model.Role.values:
            raise ValueError('A valid platform role must be set')

        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_user(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', False)
        extra_fields.setdefault('is_superuser', False)
        return self._create_user(email, password, **extra_fields)

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)

        if extra_fields.get('is_staff') is not True:
            raise ValueError('A superuser must have is_staff=True')

        if extra_fields.get('is_superuser') is not True:
            raise ValueError('A superuser must have is_superuser=True')

        return self._create_user(email, password, **extra_fields)


class User(AbstractUser):
    class Role(models.TextChoices):
        ALUMNI = 'alumni', 'Alumni'
        STAFF_COORDINATOR = 'staff_coordinator', 'Staff Coordinator'
        HOD = 'hod', 'HOD'
        PRINCIPAL = 'principal', 'Principal'
        ADMIN = 'admin', 'Admin'

    username = None
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=32, choices=Role.choices)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['role']

    objects = UserManager()


class AlumniProfile(models.Model):
    class AlumniType(models.TextChoices):
        ENTREPRENEUR = 'entrepreneur', 'Entrepreneur'
        EMPLOYED = 'employed', 'Employed'
        UNEMPLOYED = 'unemployed', 'Unemployed'

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='alumni_profile'
    )

    alumni_type = models.CharField(
        max_length=20,
        choices=AlumniType.choices
    )

    department = models.CharField(max_length=100)
    graduation_year = models.PositiveSmallIntegerField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.email} - {self.get_alumni_type_display()}"
