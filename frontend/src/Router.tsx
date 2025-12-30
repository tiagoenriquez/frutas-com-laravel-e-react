import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import EdicaoPage from './pages/EdicaoPage'
import ListaPage from './pages/ListaPage'

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/frutas/lista" />} />
        <Route path="/frutas/cadastro" element={<EdicaoPage />} />
        <Route path="/frutas/edicao/:id" element={<EdicaoPage />} />
        <Route path="/frutas/lista" element={<ListaPage />} />
      </Routes>
    </BrowserRouter>
  )
}
