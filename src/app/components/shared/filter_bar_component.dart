import 'package:flutter/material.dart';

class FilterBar extends StatelessWidget {
  final Map<String, String>? selectFilters;
  final Function(String key, String? value)? onSelectChange;
  final Function(String key, bool? value)? onCheckboxChange;
  final Function(DateTimeRange? range)? onDateRangeChange;

  const FilterBar({
    super.key,
    this.selectFilters,
    this.onSelectChange,
    this.onCheckboxChange,
    this.onDateRangeChange,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.all(8),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Wrap(
          spacing: 16,
          runSpacing: 12,
          children: [
            // Ejemplo Select
            if (selectFilters != null)
              ...selectFilters!.entries.map((entry) {
                return DropdownButton<String>(
                  value: entry.value,
                  hint: Text(entry.key),
                  items: ['Opción 1', 'Opción 2', 'Opción 3']
                      .map((e) => DropdownMenuItem(value: e, child: Text(e)))
                      .toList(),
                  onChanged: (val) => onSelectChange?.call(entry.key, val),
                );
              }),

            // Checkbox ejemplo
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Text('Activo'),
                Checkbox(
                  value: true,
                  onChanged: (val) => onCheckboxChange?.call('activo', val),
                ),
              ],
            ),

            // Fecha ejemplo
            ElevatedButton(
              onPressed: () async {
                final range = await showDateRangePicker(
                  context: context,
                  firstDate: DateTime(2020),
                  lastDate: DateTime(2030),
                );
                onDateRangeChange?.call(range);
              },
              child: const Text('Seleccionar rango'),
            ),
          ],
        ),
      ),
    );
  }
}