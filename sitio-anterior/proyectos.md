---
title: Proyectos
nav_order: 3
---

# Proyectos

## Sistema para decidir qué calles reparar primero – CDMX

**Materia:** Fundamentos de Programación (lenguaje C)
**Autor:** Gabriel Attie Bucay

En la CDMX no todas las colonias reciben la misma atención cuando se trata de reparar baches: en algunas los arreglan en días y en otras el mismo problema se queda meses. Este programa propone una forma **objetiva y transparente** de decidir qué calles se reparan primero, usando la misma fórmula para todas sin importar la colonia.

### ¿Qué hace el programa?

- Muestra un catálogo de **10 calles reales** de la CDMX.
- Pide al usuario (como si fuera inspector) el **nivel de deterioro**, los **daños o accidentes** y los **días que lleva esperando** cada calle.
- Calcula un **índice de prioridad** y ordena las calles de la más urgente a la menos urgente.
- **Simula el reparto de un presupuesto** limitado: qué calles se reparan y cuáles quedan pendientes.
- Muestra un **resumen** y **estadísticas** generales.

### Conceptos de programación que usé

- Menú con `do-while` y `switch`
- Arreglos y funciones
- Validación de datos de entrada
- Algoritmo de ordenamiento (burbuja) programado por mí

### Archivos

- 📄 [Documento del proyecto (PDF)]({{ "/assets/files/proyecto-calles-cdmx.pdf" | relative_url }})
- 💻 [Código fuente en C](https://github.com/Gabrielattie25/Portafolio/blob/main/assets/files/calles-cdmx.c)

---

## Aromatica – Recomendador de perfumes a partir de recuerdos

**Materia:** Lógica Matemática y Matemáticas Discretas
**Equipo:** Jorge Velázquez de León, Gabriel Attie y Nathan Marcos

Aromatica recibe una descripción libre en español, como un recuerdo, un lugar o una sensación (por ejemplo: *"playa, sexy, piña y atardecer"*), y recomienda **perfumes reales**, explicando qué notas del perfume corresponden a cada palabra.

### ¿Cómo funciona?

- Está programado en **Python**, sin usar inteligencia artificial ni APIs dentro del programa.
- Un **diccionario interno** traduce las palabras a notas y acordes de perfume.
- Una base de datos de más de **136,000 perfumes** se filtra como un **embudo**: cada palabra va descartando perfumes que no cumplen.
- Corre en el navegador, publicada en GitHub Pages.

### Temas de la materia que aplicamos

- Lógica proposicional y cuantificadores
- Conjuntos (intersecciones para el embudo de filtrado)
- Relaciones y funciones

### Enlaces

- 🌐 [Probar la aplicación](https://jorgevlpg.github.io/proyecto-logica/)
- 💻 [Código en GitHub](https://github.com/jorgevlpg/proyecto-logica)
- 📄 [Documento final (versión corta)]({{ "/assets/files/aromatica-documento-final.pdf" | relative_url }})
- 📚 [Documentación completa]({{ "/assets/files/aromatica-documentacion-completa.pdf" | relative_url }})
