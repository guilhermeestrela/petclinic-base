# Petclinic React Shell

This is the minimal React shell application for Petclinic, following Feature-Sliced Design principles.

## Features

- Minimal React application structure with proper FSD layering (app → pages → widgets → features → entities → shared)
- Routing using react-router-dom
- Tailwind CSS styling integrated with Vite
- Responsive design
- TypeScript support

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. The application will be available at http://localhost:4200

## Project Structure

```
src/
├── app/              # Application root component and routing
├── pages/            # Page-level components
├── widgets/          # UI components that combine features
├── features/         # Business logic units
├── entities/         # Domain entities
└── shared/           # Reusable components, utils, constants
```

## Build

To build the application for production:
```bash
npm run build
```

To preview the built application:
```bash
npm run preview
```

## Testing

Tests are located in `src/__tests__/` and can be run with:
```bash
npm test
```