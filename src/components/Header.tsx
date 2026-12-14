import { ArrowUpRight, Menu, Printer } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { label: 'Visão geral', to: '/' },
  { label: 'Área externa', to: '/dashboard-externo' },
  { label: 'Painel interno', to: '/dashboard-interno' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#f5f7fa]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0e7490] text-white shadow-lg shadow-cyan-900/15"><Printer size={19} /></span>
          <span className="font-heading text-lg font-bold tracking-tight text-[#18324b]">Print<span className="text-[#0e7490]">Flow</span></span>
        </NavLink>
        <button className="rounded-lg p-2 text-slate-600 md:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menu"><Menu size={22} /></button>
        <nav className={`${open ? 'absolute left-4 right-4 top-16 flex' : 'hidden'} flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          {links.map((link) => <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-cyan-50 text-[#0e7490]' : 'text-slate-500 hover:text-[#18324b]'}`}>{link.label}</NavLink>)}
          <NavLink to="/dashboard-interno" className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#18324b] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0e7490] md:mt-0">Abrir workspace <ArrowUpRight size={16} /></NavLink>
        </nav>
      </div>
    </header>
  )
}