class Batch {
  final int id;
  final int rawMaterialId;
  final String batchNumber;
  final DateTime productionDate;
  final DateTime? expirationDate;
  final double quantity;
  final String? notes;

  Batch({
    required this.id,
    required this.rawMaterialId,
    required this.batchNumber,
    required this.productionDate,
    this.expirationDate,
    required this.quantity,
    this.notes,
  });

  factory Batch.fromJson(Map<String, dynamic> json) => Batch(
        id: json['id'],
        rawMaterialId: json['raw_material_id'],
        batchNumber: json['batch_number'],
        productionDate: DateTime.parse(json['production_date']),
        expirationDate: json['expiration_date'] != null
            ? DateTime.parse(json['expiration_date'])
            : null,
        quantity: (json['quantity'] as num).toDouble(),
        notes: json['notes'],
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'raw_material_id': rawMaterialId,
        'batch_number': batchNumber,
        'production_date': productionDate.toIso8601String(),
        'expiration_date':
            expirationDate != null ? expirationDate!.toIso8601String() : null,
        'quantity': quantity,
        'notes': notes,
      };
}