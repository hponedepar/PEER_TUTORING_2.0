// =============================================================================
// index.js – the starting point of the React app (Lesson 2: rendering the root component)
// -----------------------------------------------------------------------------
// It finds the <div id="root"> in public/index.html and tells React to draw
// the App component inside it. Everything else on screen comes from App.
// =============================================================================

import React from "react"; // React: JSX and component logic
import ReactDOM from "react-dom/client"; // ReactDOM: connects React to the browser page
import "./index.css"; // the external CSS file for the whole app (Lesson 5, Option 2)
import App from "./App"; // our root component

// createRoot() makes a React root container on the #root element (where to render).
const root = ReactDOM.createRoot(document.getElementById("root"));

// render() shows the App component inside it (what to render).
// React.StrictMode is added by create-react-app; it only does extra checks while developing.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
