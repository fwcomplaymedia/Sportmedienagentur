import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Nav() {
  const linkCls = ({ isActive }) => (isActive ? { textDecoration: 'underline' } : {})
  return (
    <nav style={{display:'flex',gap:16, padding:16, borderBottom:'1px solid #eee'}}>
      <Link to="/" style={{fontWeight:700}}>Cinemotion Media</Link>
      <NavLink to="/" style={linkCls}>Home</NavLink>
      <NavLink to="/leistungen" style={linkCls}>Leistungen</NavLink>
      <NavLink to="/kontakt" style={linkCls}>Kontakt</NavLink>
    </nav>
  )
}
