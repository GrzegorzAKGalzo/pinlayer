# PinLayer

A web app for placing pins on your own map images. Upload a map (for example from a game), drop pins with icons and descriptions, and keep everything in your browser. No account or backend needed.

> 🚧 **Work in progress.** The project is in its initial setup phase. Features listed below are planned, not yet available.

## Planned features

- Upload multiple map images (PNG, JPG, WebP)
- Pan and zoom the map with mouse and touch
- Add, edit and delete pins with an icon, color, title and description
- Searchable pin list with icon filtering
- Export and import maps as `.pinlayer.json` files
- All data stays in the browser (IndexedDB)

## Tech stack

React 19 · TypeScript 7 · Vite 8 · Tailwind CSS 4 · Vitest + React Testing Library · oxlint · Prettier

## Requirements

- [Node.js](https://nodejs.org/) 24 or newer (see [`.nvmrc`](.nvmrc))
- npm (bundled with Node.js)

## Getting started

```bash
git clone https://github.com/GrzegorzAKGalzo/pinlayer.git
cd pinlayer
npm ci
npm run dev
```

Then open the URL printed in the terminal (by default http://localhost:5173).

## Production build locally

```bash
npm run build
npm run preview
```

`preview` serves the built `dist/` folder, which is exactly what gets deployed. If something works in `dev` but not in `preview`, it will not work in production either.

## Scripts

| Script                 | Description                                                 |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Start the development server with hot reload                |
| `npm run build`        | Type-check and build the app into `dist/`                   |
| `npm run preview`      | Serve the production build locally                          |
| `npm run lint`         | Lint the code with oxlint                                   |
| `npm run format`       | Format all files with Prettier                              |
| `npm run format:check` | Check formatting without changing files                     |
| `npm run typecheck`    | Run the TypeScript compiler without emitting files          |
| `npm test`             | Run the test suite once                                     |
| `npm run test:watch`   | Run tests in watch mode                                     |
| `npm run check`        | Run lint, format check, type check, tests and build in turn |

## License

[MIT](LICENSE)
