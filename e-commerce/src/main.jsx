import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import CarrinhoProvider from './context/CarrinhoProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CarrinhoProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CarrinhoProvider>
  </StrictMode>,
)
