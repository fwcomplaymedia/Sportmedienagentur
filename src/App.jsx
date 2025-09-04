import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Landing from './pages/Landing'
import Leistungen from './pages/Leistungen'
import Kontakt from './pages/Kontakt'

export default function App() {
  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/leistungen" element={<Leistungen />} />
        <Route path="/kontakt" element={<Kontakt />} />
      </Routes>
    </div>
  )
}
