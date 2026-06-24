'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Transaction, CATEGORY_COLORS } from '@/lib/types'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

interface TransactionTableProps {
  transactions: Transaction[]
  onEdit: (transaction: Transaction) => void
  onRefresh: () => void
}

export function TransactionTable({ transactions, onEdit, onRefresh }: TransactionTableProps) {
  async function handleDelete(id: string) {
    if (!confirm('Tem certeza que deseja excluir esta transação?')) return

    const supabase = createClient()
    const { error } = await supabase.from('transactions').delete().eq('id', id)

    if (error) {
      toast.error('Erro ao excluir transação')
      return
    }

    toast.success('Transação excluída')
    onRefresh()
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-white border rounded-lg p-12 text-center text-muted-foreground text-sm">
        Nenhuma transação encontrada para os filtros selecionados.
      </div>
    )
  }

  return (
    <div className="bg-white border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50 hover:bg-gray-50">
            <TableHead className="font-semibold">Data</TableHead>
            <TableHead className="font-semibold">Descrição</TableHead>
            <TableHead className="font-semibold hidden sm:table-cell">Categoria</TableHead>
            <TableHead className="font-semibold hidden md:table-cell">Tipo</TableHead>
            <TableHead className="font-semibold text-right">Valor</TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((t) => (
            <TableRow key={t.id} className="hover:bg-gray-50/50">
              <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                {format(parseISO(t.date), 'dd/MM/yyyy', { locale: ptBR })}
              </TableCell>
              <TableCell className="font-medium text-sm">{t.description}</TableCell>
              <TableCell className="hidden sm:table-cell">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: CATEGORY_COLORS[t.category] ?? '#94a3b8' }}
                  />
                  <span className="text-sm text-muted-foreground">{t.category}</span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <Badge
                  variant="secondary"
                  className={cn(
                    'text-xs font-medium',
                    t.type === 'income'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-red-50 text-red-700'
                  )}
                >
                  {t.type === 'income' ? 'Receita' : 'Despesa'}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <span
                  className={cn(
                    'font-semibold text-sm',
                    t.type === 'income' ? 'text-emerald-600' : 'text-red-600'
                  )}
                >
                  {t.type === 'income' ? '+' : '-'} {formatCurrency(t.amount)}
                </span>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger className="focus:outline-none">
                    <div className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-100 cursor-pointer transition-colors">
                      <MoreHorizontal className="h-4 w-4" />
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(t)} className="cursor-pointer">
                      <Pencil className="mr-2 h-4 w-4" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDelete(t.id)}
                      className="cursor-pointer text-destructive"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
