# Problem 2: Fancy Form

A modern, responsive Currency Swap interface built with React, Vite, and Tailwind CSS. This application allows users to swap between different currencies with real-time exchange rates and interactive validation.

## Features

- **Dynamic Currency Selection**: Choose from a wide range of supported currencies.
- **Real-time Exchange Rates**: Fetches live currency prices from a provided API.
- **Form Validation**:
  - Ensures the amount is a valid positive number.
  - Prevents swapping between the same currency.
  - Shows visual feedback for errors and success states.
- **Modern UI/UX**:
  - Glassmorphism effects.
  - Smooth transitions and hover animations.
  - Fully responsive design for mobile and desktop.
- **Interactive Swap**: Quickly swap the "From" and "To" currencies with a single button click.

## Tech Stack

- **Framework**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Heroicons](https://heroicons.com/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Navigate to the problem directory:
   ```bash
   cd src/problem2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## Project Structure

- `src/components/`: Reusable UI components.
- `src/hooks/`: Custom React hooks (e.g., for fetching prices).
- `src/assets/`: Static assets and icons.
- `src/App.tsx`: Main application logic and layout.
