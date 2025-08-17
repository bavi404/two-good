import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import MainApplication from './App';

// Create the root element for React rendering
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the main application component
root.render(
  <React.StrictMode>
    <MainApplication />
  </React.StrictMode>
);
