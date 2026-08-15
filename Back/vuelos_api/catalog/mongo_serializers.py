from rest_framework import serializers

class AirlineSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120)
    code = serializers.CharField(max_length=10)
    country = serializers.CharField(max_length=100)
    is_active = serializers.BooleanField(default=True)
    created_at = serializers.DateTimeField(required=False)

class FlightEventSerializer(serializers.Serializer):
    flight_id = serializers.IntegerField()       
    event_type = serializers.CharField(max_length=50)
    source = serializers.CharField(max_length=50)
    note = serializers.CharField(required=False, allow_blank=True, default="")
    created_at = serializers.DateTimeField(required=False)