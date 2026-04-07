import 'package:flutter/material.dart';

/// Tipos predefinidos de empty state.
/// Cada variante aplica un color de icono semántico por defecto.
enum EmptyStateType {
  generic,
  search,
  error,
  history,
  list,
}

/// Widget reutilizable de empty state para todo el proyecto.
///
/// Ejemplo mínimo:
/// ```dart
/// EmptyState(
///   icon: Icons.inbox_outlined,
///   title: 'No hay pedidos aún',
///   description: 'Cuando realices tu primer pedido aparecerá aquí.',
///   action: EmptyStateAction(label: 'Crear pedido', onPressed: () {}),
/// )
/// ```
class EmptyState extends StatelessWidget {
  const EmptyState({
    super.key,
    required this.title,
    this.description,
    this.icon,
    this.type = EmptyStateType.generic,
    this.action,
    this.secondaryAction,
    this.iconSize = 32,
    this.spacing = 16,
    this.padding = const EdgeInsets.symmetric(horizontal: 32, vertical: 48),
  });

  /// Título principal del empty state.
  final String title;

  /// Descripción opcional debajo del título.
  final String? description;

  /// Icono a mostrar. Si es null se usa el icono por defecto del [type].
  final IconData? icon;

  /// Tipo semántico que determina el color del icono por defecto.
  final EmptyStateType type;

  /// Acción principal (botón CTA).
  final EmptyStateAction? action;

  /// Acción secundaria opcional (botón de texto).
  final EmptyStateAction? secondaryAction;

  /// Tamaño del icono dentro del contenedor.
  final double iconSize;

  /// Espacio vertical entre elementos.
  final double spacing;

  /// Padding exterior del widget.
  final EdgeInsetsGeometry padding;

  // ---------------------------------------------------------------------------
  // Defaults por tipo
  // ---------------------------------------------------------------------------

  static const _defaultIcons = {
    EmptyStateType.generic: Icons.inbox_outlined,
    EmptyStateType.search: Icons.search_off_outlined,
    EmptyStateType.error: Icons.warning_amber_outlined,
    EmptyStateType.history: Icons.history_outlined,
    EmptyStateType.list: Icons.list_alt_outlined,
  };

  static const _defaultColors = {
    EmptyStateType.generic: Color(0xFF185FA5),   // blue
    EmptyStateType.search: Color(0xFFBA7517),    // amber
    EmptyStateType.error: Color(0xFFD85A30),     // coral/red
    EmptyStateType.history: Color(0xFF0F6E56),   // teal
    EmptyStateType.list: Color(0xFF185FA5),      // blue
  };

  static const _defaultBackgrounds = {
    EmptyStateType.generic: Color(0xFFE6F1FB),
    EmptyStateType.search: Color(0xFFFAEEDA),
    EmptyStateType.error: Color(0xFFFAECE7),
    EmptyStateType.history: Color(0xFFE1F5EE),
    EmptyStateType.list: Color(0xFFE6F1FB),
  };

  // ---------------------------------------------------------------------------

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final resolvedIcon = icon ?? _defaultIcons[type]!;
    final iconColor = _defaultColors[type]!;
    final iconBg = _defaultBackgrounds[type]!;

    return Padding(
      padding: padding,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          // Icono
          _IconContainer(
            icon: resolvedIcon,
            iconColor: iconColor,
            backgroundColor: iconBg,
            iconSize: iconSize,
          ),
          SizedBox(height: spacing),

          // Título
          Text(
            title,
            textAlign: TextAlign.center,
            style: theme.textTheme.titleMedium?.copyWith(
              fontWeight: FontWeight.w600,
              color: theme.colorScheme.onSurface,
            ),
          ),

          // Descripción
          if (description != null) ...[
            SizedBox(height: spacing / 2),
            Text(
              description!,
              textAlign: TextAlign.center,
              style: theme.textTheme.bodyMedium?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
                height: 1.5,
              ),
            ),
          ],

          // Acciones
          if (action != null) ...[
            SizedBox(height: spacing * 1.25),
            _ActionButton(action: action!, isPrimary: true),
          ],
          if (secondaryAction != null) ...[
            SizedBox(height: spacing / 2),
            _ActionButton(action: secondaryAction!, isPrimary: false),
          ],
        ],
      ),
    );
  }
}

// -----------------------------------------------------------------------------
// Subwidgets internos
// -----------------------------------------------------------------------------

class _IconContainer extends StatelessWidget {
  const _IconContainer({
    required this.icon,
    required this.iconColor,
    required this.backgroundColor,
    required this.iconSize,
  });

  final IconData icon;
  final Color iconColor;
  final Color backgroundColor;
  final double iconSize;

  @override
  Widget build(BuildContext context) {
    final containerSize = iconSize * 1.85;
    return Container(
      width: containerSize,
      height: containerSize,
      decoration: BoxDecoration(
        color: backgroundColor,
        borderRadius: BorderRadius.circular(containerSize * 0.28),
      ),
      child: Icon(icon, size: iconSize, color: iconColor),
    );
  }
}

class _ActionButton extends StatelessWidget {
  const _ActionButton({required this.action, required this.isPrimary});

  final EmptyStateAction action;
  final bool isPrimary;

  @override
  Widget build(BuildContext context) {
    if (isPrimary) {
      return FilledButton(
        onPressed: action.onPressed,
        style: action.style,
        child: Text(action.label),
      );
    }
    return TextButton(
      onPressed: action.onPressed,
      style: action.style,
      child: Text(action.label),
    );
  }
}

// -----------------------------------------------------------------------------
// Modelo de acción
// -----------------------------------------------------------------------------

/// Define un botón de acción para el [EmptyState].
class EmptyStateAction {
  const EmptyStateAction({
    required this.label,
    required this.onPressed,
    this.style,
  });

  /// Texto del botón.
  final String label;

  /// Callback al pulsar el botón.
  final VoidCallback onPressed;

  /// Estilo personalizado opcional (FilledButton o TextButton según posición).
  final ButtonStyle? style;
}