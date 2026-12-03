# 🗂️ Kanban React

Tablero Kanban de tareas hecho con **React + Vite**. Proyecto de aprendizaje para practicar React y trabajar en equipo con **Git y GitHub** (ramas, Pull Requests y Projects).

## 🎯 Objetivos

- Practicar React: componentes, props, estado y efectos.
- Implementar un CRUD completo (Crear, Leer, Actualizar, Borrar).
- Aprender a colaborar en GitHub sin pisarse el trabajo.
- Gestionar el propio proyecto con un tablero Kanban en GitHub Projects.

## 🧰 Tecnologías

- React 18
- Vite
- CSS (o Tailwind CSS, a elección del equipo)
- `localStorage` (Nivel 3) y backend simple (Nivel 4)

## 🚀 Puesta en marcha

```bash
# 1. Crear el proyecto (solo una persona, una vez)
npm create vite@latest kanban-react -- --template react
cd kanban-react
npm install
npm run dev
```

La otra persona solo clona el repositorio:

```bash
git clone <URL-DEL-REPO>
cd kanban-react
npm install
npm run dev
```

## 📁 Estructura sugerida

```
src/
├── components/
│   ├── Tablero.jsx
│   ├── Columna.jsx
│   ├── Tarjeta.jsx
│   └── FormularioTarea.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## ✅ Funcionalidades

Cada punto es un *Issue* en GitHub Projects. Marcá con `[x]` cuando se complete.

### Nivel 1: Base
- [ ] 1. Estructura del proyecto con Vite y componente `Tarjeta`
- [ ] 2. Mostrar una lista fija de tareas (Leer)
- [ ] 3. Diseño de 3 columnas: Por hacer, En curso, Hecho

### Nivel 2: CRUD básico
- [ ] 4. Crear tarea con formulario (`useState`)
- [ ] 5. Borrar tarea
- [ ] 6. Editar título y descripción
- [ ] 7. Mover tarea entre columnas con un botón

### Nivel 3: Más interacción
- [ ] 8. Guardar en `localStorage` (`useEffect`)
- [ ] 9. Prioridad (alta, media, baja) con colores
- [ ] 10. Buscador y filtros
- [ ] 11. Contador de tareas por columna

### Nivel 4: Avanzado
- [ ] 12. Arrastrar y soltar con `@dnd-kit`
- [ ] 13. Modo oscuro
- [ ] 14. Backend simple (json-server o Supabase)
- [ ] 15. Login de usuarios y asignación de tareas
- [ ] 16. Deploy en Vercel o Netlify

## 🤝 Flujo de trabajo en equipo

### Configuración inicial
1. Una persona crea el repositorio en GitHub.
2. Invita a la otra en **Settings → Collaborators**.
3. Activa la protección de `main` en **Settings → Branches** (exigir Pull Request antes de hacer merge).
4. Crea un tablero en la pestaña **Projects** con las columnas *Por hacer / En curso / Hecho* y convierte cada funcionalidad en un Issue.

### Ciclo de cada tarea

```bash
# 1. Actualizar main
git checkout main
git pull origin main

# 2. Crear rama para la tarea
git checkout -b feature/crear-tarea

# 3. Trabajar y hacer commits pequeños
git add .
git commit -m "feat: agrega formulario de nueva tarea"

# 4. Subir la rama
git push -u origin feature/crear-tarea
```

5. Abrir un **Pull Request** en GitHub y enlazar el Issue (`Closes #4`).
6. La otra persona revisa, comenta y hace el *merge*.
7. Borrar la rama y volver al paso 1.

### Convenciones

**Ramas**
- `feature/nombre-corto` para funcionalidades nuevas
- `fix/nombre-corto` para correcciones
- `docs/nombre-corto` para documentación

**Commits** (prefijo + descripción en presente)
- `feat:` funcionalidad nueva
- `fix:` corrección de error
- `style:` cambios de estilos
- `refactor:` reorganizar código sin cambiar el comportamiento
- `docs:` documentación

**Reglas**
- Nunca se hace commit directo a `main`.
- Todo cambio entra por Pull Request revisado por la otra persona.
- Ramas cortas: hacer merge seguido, no dejarlas vivas por días.
- Dividir el trabajo por componentes o archivos para evitar conflictos.
- Hacer `git pull origin main` antes de empezar algo nuevo.

## 🧪 Ejercicio: resolver un conflicto

1. Cada persona crea una rama y edita la **misma línea** de `App.jsx`.
2. Una hace merge primero.
3. La otra hace `git pull origin main` en su rama y resuelve el conflicto.
4. Se hace commit de la resolución y se abre el Pull Request.

## 📝 Plantilla de Pull Request

```md
## Qué hace
Breve descripción del cambio.

## Issue relacionado
Closes #

## Cómo probarlo
1. ...
2. ...

## Checklist
- [ ] Funciona en el navegador
- [ ] No hay errores en consola
- [ ] Probé con `npm run build`
```

## 👥 Equipo

| Persona | Usuario de GitHub | Responsabilidades iniciales |
|---------|-------------------|------------------------------|
| Persona 1 | @usuario1 | |
| Persona 2 | @usuario2 | |

## 📄 Licencia

Proyecto educativo de uso libre.
