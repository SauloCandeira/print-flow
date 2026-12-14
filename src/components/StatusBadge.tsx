import { AlertTriangle, Check, Clock3 } from 'lucide-react'
import type { Status } from '../types'

const config = {
  aprovado: { label: 'Aprovado', icon: Check, className: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  pendente: { label: 'Pendente', icon: Clock3, className: 'bg-amber-50 text-amber-700 ring-amber-200' },
  divergencia: { label: 'Divergência', icon: AlertTriangle, className: 'bg-rose-50 text-rose-700 ring-rose-200' },
}

export function StatusBadge({ status }: { status: Status }) {
  const item = config[status]
  const Icon = item.icon
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${item.className}`}><Icon size={13} />{item.label}</span>
}