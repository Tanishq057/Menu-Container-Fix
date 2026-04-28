from django.contrib.auth.models import AbstractUser
from django.db import models
import uuid


class User(AbstractUser):
    USER_TYPES = (
        ('user', 'Individual'),
        ('company', 'Company'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user_type = models.CharField(max_length=20, choices=USER_TYPES, default='user')
    bio = models.TextField(blank=True)
    avatar = models.URLField(blank=True)
    banner = models.URLField(blank=True)
    location = models.CharField(max_length=255, blank=True)
    website = models.URLField(blank=True)
    allow_messages = models.BooleanField(default=True)
    is_verified = models.BooleanField(default=False)
    is_premium = models.BooleanField(default=False)
    skills = models.JSONField(default=list, blank=True)

    def __str__(self):
        return self.username