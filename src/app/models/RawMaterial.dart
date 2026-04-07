class RawMaterial {
  final int id;
  final String name;
  final String type;
  final double stock;
  final String unit;
  final String? notes;

  RawMaterial({
    required this.id,
    required this.name,
    required this.type,
    required this.stock,
    required this.unit,
    this.notes,
  });

  factory RawMaterial.fromJson(Map<String, dynamic> json) => RawMaterial(
        id: json['id'],
        name: json['name'],
        type: json['type'],
        stock: (json['stock'] as num).toDouble(),
        unit: json['unit'],
        notes: json['notes'],
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'type': type,
        'stock': stock,
        'unit': unit,
        'notes': notes,
      };
}