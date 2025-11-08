import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import 'primereact/resources/themes/lara-light-blue/theme.css';   // theme
import 'primereact/resources/primereact.min.css';                 // core
import 'primeicons/primeicons.css';
// import BranchList from './BranchList';
// import Corporate from './Corporate';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    {/* <BranchList/> */}
    {/* <Corporate/> */}
  </StrictMode>,
)
