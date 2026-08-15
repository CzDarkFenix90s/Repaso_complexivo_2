from datetime import datetime
from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Gate, Flight
from .serializers import GateSerializer, FlightSerializer
from .permissions import IsAdminOrReadOnly
##from .mongo import db

class GateViewSet(viewsets.ModelViewSet):
    queryset = Gate.objects.all().order_by("id")
    serializer_class = GateSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["code", "terminal"]
    ordering_fields = ["id", "code"]

class FlightViewSet(viewsets.ModelViewSet):
    queryset = Flight.objects.select_related("gate").all().order_by("-id")
    serializer_class = FlightSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["gate", "status"]
    search_fields = ["flight_number", "destination", "gate__code"]
    ordering_fields = ["id", "departure_time", "creado_en"]

    def perform_create(self, serializer):
        flight = serializer.save()
        # Generar evento automático en Mongo al crear vuelo en PostgreSQL
        db["flight_events"].insert_one({
            "flight_id": flight.id,
            "event_type": "CREATED",
            "source": "SYSTEM",
            "note": f"Vuelo {flight.flight_number} con destino a {flight.destination} registrado",
            "created_at": datetime.now()
        })

    def get_permissions(self):
        # Público: SOLO listar vuelos
        if self.action == "list":
            return [AllowAny()]
        return super().get_permissions()