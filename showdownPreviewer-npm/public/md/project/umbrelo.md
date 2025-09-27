# Perfecto, Marc. Si estás trabajando con **Umbrello UML Modeller** en Ubuntu, aquí tienes una guía clara para usarlo correctamente y elegir el diagrama adecuado para definir tu proyecto en TypeScript.

---

## 🧱 ¿Qué diagrama crear para tu proyecto?

Para definir la arquitectura completa de tu sistema —módulos, clases, relaciones, y estructura— lo ideal es comenzar con:

### ✅ **Diagrama de Componentes UML**
- Representa los **módulos principales** de tu sistema (por ejemplo: `TagBuilder`, `ContentFactory`, `TemplateLoader`, etc.)
- Muestra **dependencias entre archivos o módulos**
- Es el punto de partida para visualizar el proyecto entero

Una vez definido, puedes afinar con:

### ✅ **Diagrama de Clases UML**
- Para cada componente, define sus clases internas
- Incluye propiedades, métodos, relaciones (herencia, asociación, composición)
- Muy útil si usas clases como `HtmlTagBuilder`, `CustomElementFactory`, etc.

---

## 🧩 Cómo crear y usar diagramas en Umbrello

### 1. **Abrir Umbrello y crear un nuevo proyecto**
- Abre Umbrello desde tu menú de aplicaciones
- Ve a **Archivo → Nuevo**
- Elige un nombre para tu proyecto

### 2. **Seleccionar el tipo de diagrama**
- En el panel izquierdo, haz clic derecho en “Vistas” → **Nuevo diagrama**
- Elige:
  - **Diagrama de componentes** para empezar
  - **Diagrama de clases** para afinar detalles
  - Puedes crear varios diagramas en paralelo

### 3. **Añadir componentes o clases**
- Usa la barra lateral para arrastrar elementos al lienzo:
  - Para componentes: usa el símbolo de caja con dos pestañas
  - Para clases: usa el rectángulo con tres secciones (nombre, atributos, métodos)

### 4. **Definir relaciones**
- Usa las herramientas de conexión:
  - **Dependencia** (línea punteada con flecha)
  - **Asociación** (línea sólida)
  - **Herencia** (línea con triángulo vacío)
  - **Composición** (línea con rombo negro)

### 5. **Guardar y exportar**
- Guarda tu proyecto como `.xmi` para seguir editando
- Exporta como imagen o PDF si necesitas compartirlo

---

## 🔚 Conclusión

- Empieza con un **diagrama de componentes** para definir el proyecto entero
- Usa **diagramas de clases** para detallar cada parte
- Umbrello te permite trabajar modularmente, sin AVX, y con total control

Si quieres que te ayude a estructurar el primer diagrama con tus módulos actuales, lo hacemos ahora mismo. Tú marcas el siguiente paso
