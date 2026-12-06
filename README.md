# Anthony Adlawon Portfolio

A responsive personal portfolio built with HTML, CSS, and JavaScript. It presents Anthony's profile, skills, projects, certificates, education, and contact information.

## Features

- Responsive desktop and mobile navigation
- Animated hero section and scroll reveal effects
- About profile tabs
- Interactive project showcase
- Certificate previews
- Email copy button
- Mail-to contact form
- GitHub Pages deployment workflow

## Run Locally

From the project directory, start a local static server:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Project Structure

- `index.html` - Page structure and content
- `styles.css` - Visual styling and responsive layouts
- `script.js` - Navigation, tabs, projects, copy button, and contact behavior
- `assets/` - Portrait, project screenshots, certificates, and profile images
- `.github/workflows/static.yml` - GitHub Pages deployment workflow

## Deployment

The repository is configured to deploy to GitHub Pages on every push to the `main` branch. The deployment workflow is located in `.github/workflows/static.yml`.
