class Diet {
  final int id;
  final String name;
  final int animalId;
  final DateTime createdAt;
  final String status; // Ej: pendiente, aprobado, rechazado
  final List<DietItem> items;

  Diet({
    required this.id,
    required this.name,
    required this.animalId,
    required this.createdAt,
    required this.status,
    required this.items,
  });

  factory Diet.fromJson(Map<String, dynamic> json) => Diet(
        id: json['id'],
        name: json['name'],
        animalId: json['animal_id'],
        createdAt: DateTime.parse(json['created_at']),
        status: json['status'],
        items: json['items'] != null
            ? List<DietItem>.from(
                json['items'].map((x) => DietItem.fromJson(x)))
            : [],
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'animal_id': animalId,
        'created_at': createdAt.toIso8601String(),
        'status': status,
        'items': items.map((x) => x.toJson()).toList(),
      };
}

class DietItem {
  final int rawMaterialId;
  final double grams;

  DietItem({required this.rawMaterialId, required this.grams});

  factory DietItem.fromJson(Map<String, dynamic> json) => DietItem(
        rawMaterialId: json['raw_material_id'],
        grams: (json['grams'] as num).toDouble(),
      );

  Map<String, dynamic> toJson() => {
        'raw_material_id': rawMaterialId,
        'grams': grams,
      };
}