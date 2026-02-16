import { type LucideIcon } from 'lucide-react'

interface StatsCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  iconColor?: string
}

export function StatsCard({
  label,
  value,
  icon: Icon,
  iconColor = 'text-[#204A87]',
}: StatsCardProps) {
  return (
    <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div className={`rounded-full bg-[#F5F5F5] p-3 ${iconColor}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  )
}
