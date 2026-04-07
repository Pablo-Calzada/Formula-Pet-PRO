import 'package:flutter/material.dart';

/// Estados disponibles para [StatusBadge].
/// Añade aquí nuevos estados según crezca el proyecto.
enum BadgeStatus {
  active,
  inactive,
  pending,
  cancelled,
  completed,
  draft,
}

/// Tamaños predefinidos del badge.
enum BadgeSize {
  small,
  medium,
  large,
}

/// Etiqueta de estado visual reutilizable en todo el proyecto.
///
/// Ejemplo mínimo:
/// ```dart
/// StatusBadge(status: BadgeStatus.active)
/// StatusBadge(status: BadgeStatus.pending)
/// StatusBadge(status: BadgeStatus.inactive)
/// ```
///
/// Con etiqueta personalizada:
/// ```dart
/// StatusBadge(status: BadgeStatus.active, label: 'En línea')
/// ```
class StatusBadge extends StatelessWidget {
  const StatusBadge({
    super.key,
    required this.status,
    this.label,
    this.size = BadgeSize.medium,
    this.showDot = true,
    this.showIcon = false,
  });

  /// Estado que determina color, icono y etiqueta por defecto.
  final BadgeStatus status;

  /// Texto personalizado. Si es null se usa la etiqueta por defecto del [status].
  final String? label;

  /// Tamaño del badge.
  final BadgeSize size;

  /// Muestra el punto de color a la izquierda.
  final bool showDot;

  /// Muestra un icono en lugar del punto.
  final bool showIcon;

  // ---------------------------------------------------------------------------
  // Configuración por estado
  // ---------------------------------------------------------------------------

  static const _config = {
    BadgeStatus.active: _BadgeConfig(
      label: 'Activo',
      icon: Icons.check_circle_outline,
      color: Color(0xFF0F6E56),       // teal 600
      backgroundColor: Color(0xFFE1F5EE), // teal 50
      dotColor: Color(0xFF1D9E75),    // teal 400
    ),
    BadgeStatus.inactive: _BadgeConfig(
      label: 'Inactivo',
      icon: Icons.cancel_outlined,
      color: Color(0xFF5F5E5A),       // gray 600
      backgroundColor: Color(0xFFF1EFE8), // gray 50
      dotColor: Color(0xFF888780),    // gray 400
    ),
    BadgeStatus.pending: _BadgeConfig(
      label: 'Pendiente',
      icon: Icons.schedule_outlined,
      color: Color(0xFF854F0B),       // amber 600
      backgroundColor: Color(0xFFFAEEDA), // amber 50
      dotColor: Color(0xFFEF9F27),    // amber 400
    ),
    BadgeStatus.cancelled: _BadgeConfig(
      label: 'Cancelado',
      icon: Icons.remove_circle_outline,
      color: Color(0xFFA32D2D),       // red 600
      backgroundColor: Color(0xFFFCEBEB), // red 50
      dotColor: Color(0xFFE24B4A),    // red 400
    ),
    BadgeStatus.completed: _BadgeConfig(
      label: 'Completado',
      icon: Icons.task_alt_outlined,
      color: Color(0xFF3B6D11),       // green 600
      backgroundColor: Color(0xFFEAF3DE), // green 50
      dotColor: Color(0xFF639922),    // green 400
    ),
    BadgeStatus.draft: _BadgeConfig(
      label: 'Borrador',
      icon: Icons.edit_outlined,
      color: Color(0xFF185FA5),       // blue 600
      backgroundColor: Color(0xFFE6F1FB), // blue 50
      dotColor: Color(0xFF378ADD),    // blue 400
    ),
  };

  // ---------------------------------------------------------------------------
  // Dimensiones por tamaño
  // ---------------------------------------------------------------------------

  static const _sizes = {
    BadgeSize.small: _BadgeDimensions(
      fontSize: 11,
      dotSize: 6,
      iconSize: 12,
      paddingH: 6,
      paddingV: 2,
      gap: 4,
      radius: 4,
    ),
    BadgeSize.medium: _BadgeDimensions(
      fontSize: 13,
      dotSize: 7,
      iconSize: 14,
      paddingH: 8,
      paddingV: 4,
      gap: 5,
      radius: 6,
    ),
    BadgeSize.large: _BadgeDimensions(
      fontSize: 15,
      dotSize: 8,
      iconSize: 16,
      paddingH: 12,
      paddingV: 6,
      gap: 6,
      radius: 8,
    ),
  };

  @override
  Widget build(BuildContext context) {
    final cfg = _config[status]!;
    final dim = _sizes[size]!;
    final resolvedLabel = label ?? cfg.label;

    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: dim.paddingH,
        vertical: dim.paddingV,
      ),
      decoration: BoxDecoration(
        color: cfg.backgroundColor,
        borderRadius: BorderRadius.circular(dim.radius),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          if (showIcon)
            Padding(
              padding: EdgeInsets.only(right: dim.gap),
              child: Icon(cfg.icon, size: dim.iconSize, color: cfg.color),
            )
          else if (showDot)
            Padding(
              padding: EdgeInsets.only(right: dim.gap),
              child: _AnimatedDot(
                size: dim.dotSize,
                color: cfg.dotColor,
                animate: status == BadgeStatus.pending,
              ),
            ),
          Text(
            resolvedLabel,
            style: TextStyle(
              fontSize: dim.fontSize,
              fontWeight: FontWeight.w600,
              color: cfg.color,
              height: 1,
            ),
          ),
        ],
      ),
    );
  }
}

// -----------------------------------------------------------------------------
// Dot animado (pulsa suavemente en estado pendiente)
// -----------------------------------------------------------------------------

class _AnimatedDot extends StatefulWidget {
  const _AnimatedDot({
    required this.size,
    required this.color,
    required this.animate,
  });

  final double size;
  final Color color;
  final bool animate;

  @override
  State<_AnimatedDot> createState() => _AnimatedDotState();
}

class _AnimatedDotState extends State<_AnimatedDot>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _opacity;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 900),
    );
    _opacity = Tween<double>(begin: 1, end: 0.3).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeInOut),
    );
    if (widget.animate) {
      _controller.repeat(reverse: true);
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final dot = Container(
      width: widget.size,
      height: widget.size,
      decoration: BoxDecoration(
        color: widget.color,
        shape: BoxShape.circle,
      ),
    );

    if (!widget.animate) return dot;

    return FadeTransition(opacity: _opacity, child: dot);
  }
}

// -----------------------------------------------------------------------------
// Modelos internos
// -----------------------------------------------------------------------------

class _BadgeConfig {
  const _BadgeConfig({
    required this.label,
    required this.icon,
    required this.color,
    required this.backgroundColor,
    required this.dotColor,
  });

  final String label;
  final IconData icon;
  final Color color;
  final Color backgroundColor;
  final Color dotColor;
}

class _BadgeDimensions {
  const _BadgeDimensions({
    required this.fontSize,
    required this.dotSize,
    required this.iconSize,
    required this.paddingH,
    required this.paddingV,
    required this.gap,
    required this.radius,
  });

  final double fontSize;
  final double dotSize;
  final double iconSize;
  final double paddingH;
  final double paddingV;
  final double gap;
  final double radius;
}