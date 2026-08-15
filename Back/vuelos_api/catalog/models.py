from django.db import models

class Gate(models.Model):
    code = models.CharField(max_length=10, unique=True)
    terminal = models.CharField(max_length=20)
    is_available = models.BooleanField(default=True)
    creado_en = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.code} - {self.terminal}"

class Flight(models.Model):
    gate = models.ForeignKey(Gate, on_delete=models.PROTECT, related_name="flights")
    flight_number = models.CharField(max_length=20)
    destination = models.CharField(max_length=100)
    status = models.CharField(max_length=20, default="SCHEDULED")
    departure_time = models.DateTimeField()
    creado_en = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.flight_number} ({self.destination})"