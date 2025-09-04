# AI Assistant Rules for Contentflow Pro

This document outlines the technical stack and specific library usage guidelines for developing the Contentflow Pro application. Adhering to these rules ensures consistency, maintainability, and leverages the strengths of our chosen technologies.

## 🚀 Tech Stack Overview

*   **React 18**: The core library for building user interfaces.
*   **Vite**: A fast build tool and development server for a rapid development experience.
*   **TypeScript**: Preferred language for new components and logic, ensuring type safety and better maintainability. Existing `.jsx` files will be maintained as such unless explicitly requested for conversion.
*   **Tailwind CSS**: A utility-first CSS framework for styling all components, ensuring responsive and consistent design.
*   **shadcn/ui**: A collection of reusable UI components built with Radix UI and Tailwind CSS. These are pre-installed and should be the primary source for common UI elements.
*   **React Router v6**: For declarative routing within the application. Routes are primarily managed in `src/Routes.jsx`.
*   **Redux Toolkit**: For efficient and scalable state management across the application.
*   **Lucide React**: A library for vector icons, integrated via the `AppIcon` component.
*   **Recharts & D3.js**: Libraries for data visualization, used for displaying charts and graphs.
*   **React Hook Form**: For managing form state and validation.
*   **Axios**: A promise-based HTTP client for making API requests.
*   **Framer Motion**: For smooth and engaging UI animations.

## 📚 Library Usage Rules

To maintain a consistent and efficient codebase, please follow these guidelines when developing:

1.  **UI Components**:
    *   **Always** prioritize using existing components from `src/components/ui/` (e.g., `Button`, `Input`, `Select`, `Checkbox`, `Header`, `Sidebar`, `QuickActionButton`, `NotificationBadge`, `StatusIndicator`).
    *   If a required UI component does not exist in `src/components/ui`, create a new, small, and focused component in `src/components/` or `src/components/ui/` following shadcn/ui principles and Tailwind CSS for styling.

2.  **Styling**:
    *   **Exclusively** use Tailwind CSS classes for all styling. Avoid inline styles or separate CSS files for components unless absolutely necessary for global styles (e.g., `src/styles/index.css`).
    *   Ensure designs are responsive by utilizing Tailwind's responsive utility classes.

3.  **Icons**:
    *   Use the `AppIcon` component (from `src/components/AppIcon.jsx`) for all icons, leveraging the `lucide-react` library.

4.  **Routing**:
    *   Manage all application routes using `react-router-dom` (v6) within `src/Routes.jsx`.

5.  **State Management**:
    *   For local component state, use React's `useState` and `useReducer` hooks.
    *   For global application state, `Redux Toolkit` is available.

6.  **Forms**:
    *   For complex forms with validation, utilize `React Hook Form`. For simpler input fields, standard React state management is acceptable.

7.  **Data Visualization**:
    *   Use `recharts` for creating charts and graphs. `D3.js` is available for more advanced or custom data visualizations.

8.  **Animations**:
    *   Implement UI animations using `Framer Motion`.

9.  **HTTP Requests**:
    *   Use `axios` for all asynchronous data fetching and API interactions.

10. **Utility Functions**:
    *   For combining Tailwind CSS classes conditionally, use the `cn` utility function from `src/utils/cn.js` (which wraps `clsx` and `tailwind-merge`).

11. **File Structure**:
    *   New components should reside in `src/components/`.
    *   New pages should reside in `src/pages/`.
    *   Directory names must be all lower-case.

12. **TypeScript**:
    *   All newly created files (components, pages, hooks, utilities) should be written in TypeScript (`.tsx` or `.ts`).
    *   When modifying existing `.jsx` files, consider converting them to `.tsx` if the changes are substantial or if it improves clarity, but this is not strictly mandatory for minor edits.