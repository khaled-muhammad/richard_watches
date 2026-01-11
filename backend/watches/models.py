from django.db import models
from django.utils.text import slugify


class Collection(models.Model):
    """A collection/category of watches (e.g., Space Timer, Opus, etc.)"""
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=100, unique=True, blank=True)
    description = models.TextField(blank=True)
    image = models.URLField(max_length=500, blank=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Watch(models.Model):
    """A luxury watch product"""
    MATERIAL_CHOICES = [
        ('red-gold', 'Red Gold'),
        ('titanium', 'Titanium'),
        ('carbon', 'Carbon'),
        ('platinum', 'Platinum'),
        ('ceramic', 'Ceramic'),
        ('stainless-steel', 'Stainless Steel'),
    ]
    
    FUNCTIONS_CHOICES = [
        (1, 'Single Dial'),
        (2, 'Dual Dial'),
        (3, 'Triple Dial'),
    ]

    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    model_number = models.CharField(max_length=50)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    limited_to = models.PositiveIntegerField(help_text="Limited edition count")
    base_color = models.CharField(max_length=7, help_text="Hex color code for theming")
    
    # Filter fields
    material_type = models.CharField(max_length=20, choices=MATERIAL_CHOICES, default='stainless-steel')
    case_size = models.PositiveIntegerField(default=40, help_text="Case diameter in mm")
    functions_count = models.PositiveIntegerField(choices=FUNCTIONS_CHOICES, default=2)
    
    collection = models.ForeignKey(
        Collection, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='watches'
    )
    
    # Images
    image = models.URLField(max_length=500)
    image_alt = models.URLField(max_length=500, blank=True)
    
    # Stock
    in_stock = models.BooleanField(default=True)
    stock_quantity = models.PositiveIntegerField(default=1)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Watches'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.model_number})"


class WatchSpec(models.Model):
    """Technical specifications for a watch"""
    watch = models.OneToOneField(
        Watch, 
        on_delete=models.CASCADE, 
        related_name='specs'
    )
    case_material = models.CharField(max_length=100)
    diameter = models.CharField(max_length=20)  # e.g., "44 mm"
    movement = models.CharField(max_length=100)
    power_reserve = models.CharField(max_length=50)  # e.g., "42 hours"
    water_resistance = models.CharField(max_length=50)  # e.g., "10 bar"
    crystal = models.CharField(max_length=100, blank=True)
    strap = models.CharField(max_length=100, blank=True)

    class Meta:
        verbose_name = 'Watch Specification'
        verbose_name_plural = 'Watch Specifications'

    def __str__(self):
        return f"Specs for {self.watch.name}"
