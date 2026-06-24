import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

interface SummaryCardsProps {
  totalIncome: number
  totalExpense: number
}

export function SummaryCards({ totalIncome, totalExpense }: SummaryCardsProps) {
  const balance = totalIncome - totalExpense

  const cards = [
    {
      title: 'Receitas',
      value: totalIncome,
      icon: TrendingUp,
      colorClass: 'text-emerald-600',
      bgClass: 'bg-emerald-50',
      valueClass: 'text-emerald-600',
    },
    {
      title: 'Despesas',
      value: totalExpense,
      icon: TrendingDown,
      colorClass: 'text-red-600',
      bgClass: 'bg-red-50',
      valueClass: 'text-red-600',
    },
    {
      title: 'Saldo',
      value: balance,
      icon: Wallet,
      colorClass: balance >= 0 ? 'text-blue-600' : 'text-red-600',
      bgClass: balance >= 0 ? 'bg-blue-50' : 'bg-red-50',
      valueClass: balance >= 0 ? 'text-blue-600' : 'text-red-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', card.bgClass)}>
              <card.icon className={cn('h-5 w-5', card.colorClass)} />
            </div>
          </CardHeader>
          <CardContent>
            <p className={cn('text-2xl font-bold', card.valueClass)}>
              {formatCurrency(card.value)}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
