import App from './App.jsx'
// import App from './App1';
// import App from '../src/Counter/App3';
// import App from '../src/Todo/App4';
// import App from '../src/ComponentComposition/App5';
// import App from '../src/Form/App6';
// import App from './App1';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// import App from '../src/props/App2';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
