# Random Place Blueprint

## Overview

This document outlines the design and implementation of a "Random Place" name generator application. The app displays a random country name and allows the user to start and stop a spinning animation that cycles through a list of countries.

## Design & Features

### **Visual Design**

- **Layout:** The application features a clean, centered layout with a modern, card-based design.
- **Color Palette:** A vibrant and energetic color palette is used to create a visually engaging experience.
- **Typography:** Expressive and easy-to-read fonts are used to enhance the user experience. The main headline is large and bold to draw attention.
- **Background:** A subtle noise texture is applied to the main background to add a premium, tactile feel.
- **Card:** The main interactive card has a soft, deep shadow to create a "lifted" effect.
- **Button:** The start/stop button has a "glow" effect and a smooth transition on hover to enhance interactivity.

### **Functionality**

- **Random Country Generator:** The app displays a random country from a predefined list.
- **Country Image Background:** The application now displays an image of the selected country as a background for the country name. A semi-transparent overlay is used to ensure the text remains readable.
- **Start/Stop Control:** The user can start and stop the random country selection using a button.
- **Animation:** When active, the country name changes rapidly to create a spinning effect.

## Implementation Details

- **Framework:** The application is built using Next.js with the App Router.
- **Language:** The code is written in TypeScript.
- **Styling:** Tailwind CSS is used for styling.
- **State Management:** The component uses React's `useState`, `useEffect`, and `useRef` hooks to manage the application state.
- **Linting:** ESLint is used to ensure code quality.
