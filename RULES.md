# RULES.md

# Reglas generales

Estas reglas son obligatorias para todo el proyecto.

Si alguna implementación entra en conflicto con estas reglas, detenerse y proponer una alternativa antes de escribir código.

En caso de conflicto entre documentos, el orden de prioridad es:

1. AGENTS.md
2. RULES.md
3. ROADMAP.md
4. README.md

---

# Arquitectura

- Mantener una arquitectura modular.
- Cada componente debe tener una única responsabilidad.
- Evitar componentes demasiado grandes.
- Evitar lógica duplicada.
- Favorecer la reutilización.
- Mantener bajo acoplamiento entre módulos.
- No crear estructuras complejas sin necesidad.

---

# Código

- Utilizar TypeScript estricto.
- Evitar el uso de `any`.
- Escribir código claro y legible.
- Utilizar nombres descriptivos.
- Mantener funciones pequeñas.
- Evitar comentarios innecesarios; el código debe ser autoexplicativo.
- Eliminar código muerto antes de finalizar una tarea.

---

# Componentes

- Crear componentes reutilizables.
- No mezclar lógica de negocio con presentación.
- Mantener una estructura consistente.
- Dividir componentes cuando aumente su complejidad.
- Evitar componentes monolíticos.

---

# Estado

- Utilizar estado local cuando sea suficiente.
- Utilizar Zustand únicamente para estado compartido.
- Evitar estados globales innecesarios.
- No duplicar información en distintos estados.

---

# Three.js / React Three Fiber

- Mantener la escena organizada.
- Optimizar la cantidad de renderizados.
- Reutilizar geometrías y materiales cuando sea posible.
- No cargar modelos innecesariamente.
- Mantener una buena organización de luces, cámaras y controles.

---

# Rendimiento

- Priorizar siempre la fluidez de la aplicación.
- Minimizar renderizados innecesarios.
- Utilizar Lazy Loading cuando aporte valor.
- Optimizar modelos GLTF y texturas.
- Evitar cálculos costosos durante cada render.

---

# Dependencias

- No agregar librerías sin una necesidad real.
- Justificar cada nueva dependencia.
- Priorizar soluciones simples antes de incorporar nuevas herramientas.

---

# Estilos

- Utilizar Tailwind CSS.
- Mantener consistencia visual.
- Evitar estilos duplicados.
- Priorizar componentes reutilizables.

---

# Experiencia de usuario

Cada interacción debe sentirse:

- rápida;
- intuitiva;
- fluida;
- consistente.

Las animaciones deben mejorar la experiencia, nunca distraer.

---

# Antes de implementar una funcionalidad

Siempre verificar:

- ¿Respeta la arquitectura?
- ¿Es reutilizable?
- ¿Existe una solución más simple?
- ¿Afecta el rendimiento?
- ¿Puede reutilizarse para futuros clientes?

Si alguna respuesta genera dudas, analizar antes de implementar.

# Regla de simplicidad

Siempre elegir la solución más simple que cumpla correctamente el objetivo.

No implementar funcionalidades "por si acaso".

No desarrollar características que todavía no fueron solicitadas.

El proyecto debe crecer únicamente cuando exista una necesidad real.

# Antes de finalizar una tarea

Verificar que:

- No se rompió funcionalidad existente.
- No quedó código sin utilizar.
- No se agregaron dependencias innecesarias.
- El código es legible.
- La solución respeta la arquitectura del proyecto.
- La funcionalidad quedó preparada para reutilizarse.

## Elección de tecnologías

Antes de implementar cualquier funcionalidad, evaluar cuál es la mejor tecnología para resolverla.

No utilizar renderizado 3D cuando una solución mediante HTML, SVG, imágenes o video ofrezca una mejor relación entre rendimiento, mantenibilidad y experiencia de usuario.

Las decisiones técnicas deben priorizar:

- Simplicidad
- Escalabilidad
- Rendimiento
- Reutilización
- Calidad visual

No incorporar nuevas dependencias o tecnologías sin una justificación clara y sin evaluar alternativas más simples.
Solo después de esa revisión la tarea puede considerarse finalizada.

---

Última actualización: 2026-07-10

Versión: 1.0
