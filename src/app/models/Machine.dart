class Machine {
  final int id;
  final String name;
  final String type;
  final String status; // Ej: activo, inactivo, mantenimiento
  final DateTime? lastMaintenance;
  final String? notes;

  Machine({
    required this.id,
    required this.name,
    required this.type,
    required this.status,
    this.lastMaintenance,
    this.notes,
  });

  factory Machine.fromJson(Map<String, dynamic> json) => Machine(
        id: json['id'],
        name: json['name'],
        type: json['type'],
        status: json['status'],
        lastMaintenance: json['last_maintenance'] != null
            ? DateTime.parse(json['last_maintenance'])
            : null,
        notes: json['notes'],
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'type': type,
        'status': status,
        'last_maintenance':
            lastMaintenance != null ? lastMaintenance!.toIso8601String() : null,
        'notes': notes,
      };
}