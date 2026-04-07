import 'package:flutter/material.dart';

class SlideOverPanel extends StatelessWidget {
  final bool isOpen;
  final VoidCallback onClose;
  final Widget child;
  final double width;

  const SlideOverPanel({
    super.key,
    required this.isOpen,
    required this.onClose,
    required this.child,
    this.width = 400,
  });

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        // 🔹 Fondo oscuro (overlay)
        if (isOpen)
          GestureDetector(
            onTap: onClose,
            child: Container(
              color: Colors.black.withOpacity(0.4),
            ),
          ),

        // 🔹 Panel lateral
        AnimatedPositioned(
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeInOut,
          top: 0,
          bottom: 0,
          right: isOpen ? 0 : -width,
          child: Material(
            elevation: 8,
            child: Container(
              width: width,
              color: Colors.white,
              child: Column(
                children: [
                  // 🔹 Header del panel
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                    decoration: const BoxDecoration(
                      border: Border(
                        bottom: BorderSide(color: Colors.grey),
                      ),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text(
                          "Panel",
                          style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                        ),
                        IconButton(
                          icon: const Icon(Icons.close),
                          onPressed: onClose,
                        )
                      ],
                    ),
                  ),

                  // 🔹 Contenido dinámico
                  Expanded(child: child),
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }
}