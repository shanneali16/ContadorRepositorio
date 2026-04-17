import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CounterApp } from './CounterApp'
import { ContadorPadre } from './ContadorPadre'
import "./styles.css"


createRoot(document.getElementById('root')).render(
  <StrictMode>
   { /* <CounterApp></CounterApp> */}
    <ContadorPadre></ContadorPadre>
  </StrictMode>,
)
