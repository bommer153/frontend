# IP Address Tracker - Frontend Application

A React-based web application for tracking and visualizing IP addresses with geolocation mapping. Features include user authentication, IP address search, location tracking, and search history management.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js) or **yarn**
- A backend API server running at `http://127.0.0.1:8000` (for authentication and search history)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/bommer153/frontend
cd frontend
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

### 3. Environment Setup

The application uses the following API endpoints:

- **Backend API**: `http://127.0.0.1:8000/api`
  - Login: `POST /api/login`
  - Search History: `GET /api/ip-search-history`
  - Delete History: `DELETE /api/ip-search-history/:id`

- **External APIs**:
  - Current Location: `https://ipinfo.io/geo`
  - IP Search: `https://ipinfo.io/{ip}/geo`
  - IP Info Token: `8c314ada13dead` (configured in code)

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── IPInformation.jsx    # IP details display
│   │   ├── IPMap.jsx            # Map visualization
│   │   ├── ProtectedRoute.jsx   # Route protection
│   │   └── SearchHistory.jsx   # Search history list
│   ├── Context/             # React Context providers
│   │   ├── AuthContext.jsx      # Authentication state
│   │   └── HomeContext.jsx      # Home page state
│   ├── Pages/               # Page components
│   │   ├── Login.jsx            # Login page
│   │   └── Home.jsx             # Main dashboard
│   ├── utils/               # Utility functions
│   │   ├── api.js               # Axios instance
│   │   └── fetcher.js           # SWR fetcher
│   ├── App.jsx               # Root component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── package.json              # Dependencies
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router v7** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **SWR** - Data fetching and caching
- **Axios** - HTTP client
- **Leaflet** - Interactive maps
- **React Leaflet** - React bindings for Leaflet

## Usage

### Login

1. Navigate to the login page
2. Enter your email and password
3. Upon successful authentication, you'll be redirected to the home page

### IP Address Search

1. Enter an IP address in the search field
2. Click "Search" or press Enter
3. View IP information and location on the map
4. Search history is automatically saved

### Search History

- Click on any history item to search that IP again
- Use checkboxes to select multiple items
- Click "Delete Selected" to remove multiple items at once
- A confirmation dialog will appear before deletion

### Map Visualization

- The map automatically displays the location of the current IP or searched IP
- Click on the marker to see location details
- Zoom and pan to explore the area

## API Configuration

### Backend API

Update the base URL in `src/utils/api.js` if your backend runs on a different port:

```javascript
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  // ...
})
```

### IP Info API Token

The IP Info API token is currently hardcoded. For production, consider moving it to environment variables:

1. Create a `.env` file:
```
VITE_IPINFO_TOKEN=your_token_here
```

2. Update the API calls to use the environment variable:
```javascript
const token = import.meta.env.VITE_IPINFO_TOKEN
```

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.


