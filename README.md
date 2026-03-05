# RedTail Golf — Reports Manager

React + Vite reporting prototype for RedTail Golf Center.

## Getting Started

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  App.jsx       # Main application (all components)
  main.jsx      # React entry point
  index.css     # Global styles
index.html      # HTML shell
vite.config.js  # Vite configuration
```

## Notes

- All report data is currently mocked in `buildReport()` inside `App.jsx`
- To connect to the backend, replace `buildReport()` with real API fetch calls
- The `App.jsx` file can be split into separate component files as the codebase grows
