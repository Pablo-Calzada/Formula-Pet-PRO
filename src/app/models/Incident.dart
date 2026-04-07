class Incident {
  final int id;
  final String title;
  final String description;
  final DateTime date;
  final String severity; // baja, media, alta
  final int? relatedAnimalId;
  final int? relatedMachineId;

  Incident({
    required this.id,
    required this.title,
    required this.description,
    required this.date,
    required this.severity,
    this.relatedAnimalId,
    this.relatedMachineId,
  });

  factory Incident.fromJson(Map<String, dynamic> json) => Incident(
        id: json['id'],
        title: json['title'],
        description: json['description'],
        date: DateTime.parse(json['date']),
        severity: json['severity'],
        relatedAnimalId: json['related_animal_id'],
        relatedMachineId: json['related_machine_id'],
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'title': title,
        'description': description,
        'date': date.toIso8601String(),
        'severity': severity,
        'related_animal_id': relatedAnimalId,
        'related_machine_id': relatedMachineId,
      };
}