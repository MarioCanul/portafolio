# Portafolio · Mario Canul

Sitio personal hecho con **React + TypeScript + Vite**. Muestra mis datos, tecnologías, experiencia y proyectos.
La sección **"Directo desde GitHub"** carga mis repositorios públicos automáticamente, así que cada proyecto nuevo aparece solo.

## Trabajar en VS Code

```bash
git clone https://github.com/MarioCanul/portafolio.git
cd portafolio
code .
npm install
npm run dev      # abre http://localhost:5173
```

## ¿Dónde edito mi información?

Todo está en **`src/data/profile.ts`**:

| Qué | Variable |
|---|---|
| Nombre, puesto, frase, "Sobre mí", correo, LinkedIn, CV | `profile` |
| Números del encabezado | `stats` |
| Tecnologías (íconos de [devicon.dev](https://devicon.dev)) | `skills` |
| Experiencia laboral | `experience` |
| Proyectos destacados y colaboraciones (también privados) | `featuredProjects` |
| Repos que no quieres mostrar | `hiddenRepos` |

Estilos: `src/index.css` (colores en `:root`). Componentes: `src/App.tsx`.

Tip: para que un repo se vea mejor en la sección automática, ponle **descripción** en GitHub (botón ⚙️ junto a "About").

## Publicar (GitHub Pages)

1. El repositorio debe ser **público** (Settings → General → Danger Zone → Change visibility), salvo que tengas GitHub Pro.
2. Settings → **Pages** → Source: **GitHub Actions**.
3. Cada `git push` a `main` publica el sitio en `https://mariocanul.github.io/portafolio/`.
