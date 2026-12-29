# Neural Portfolio

A responsive personal portfolio with a profile photo, a procedural 3D neural network, interactive pointer movement, motion controls, and six selected project cards. Built with plain HTML, CSS, and JavaScript.

## Run locally

Requires Node.js 18 or newer.

```sh
npm run dev
```

Open http://127.0.0.1:3000. Set the `PORT` environment variable to use another port.

## Build

```sh
npm run build
npm run preview
```

The generated `dist/` directory can be deployed to any static host, including GitHub Pages. For Pages, set the publishing source to GitHub Actions and use the included workflow.

## Personalize

Edit `content.js` to update the name, role, bio, social URLs, optional email, and projects. Add a `url` to a project to make its title clickable. Update the page title in `index.html` when changing your name.

The extended profile, project focus and working principles are in `about.js`. Their responsive styles are in `about.css`.

The canvas respects the system reduced-motion preference and provides a pause control.
