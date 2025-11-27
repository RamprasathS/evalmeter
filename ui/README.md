# EvalMeter UI

Modern React + Vite dashboard for visualizing EvalMeter evaluation results.

## Features

- 📊 **Dashboard**: Overview of all experiments with key metrics
- 🔍 **Experiment Details**: Deep dive into individual experiment results
- ⚖️ **Compare**: Side-by-side comparison of experiments
- 📈 **Visualizations**: Interactive charts powered by Recharts
- 🎨 **Modern Design**: Dark theme with gradient accents

## Quick Start

### 1. Start the API Server

```bash
# From the evalmeter root directory
evalmeter-api
```

The API will be available at `http://localhost:8000`

### 2. Start the UI Development Server

```bash
# From the ui directory
cd ui
npm run dev
```

The UI will be available at `http://localhost:5173`

## Building for Production

```bash
cd ui
npm run build
```

The production build will be in the `dist` directory.

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TanStack Query** - Data fetching and caching
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Lucide React** - Icons

## API Endpoints

The UI connects to the FastAPI backend:

- `GET /api/experiments` - List all experiments
- `GET /api/experiments/{id}` - Get experiment details
- `GET /api/experiments/{id}/metrics` - Get experiment metrics
- `GET /api/experiments/{id}/results` - Get experiment results
- `GET /api/stats` - Get overall statistics

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Environment Variables

Create a `.env` file in the `ui` directory:

```env
VITE_API_URL=http://localhost:8000
```
