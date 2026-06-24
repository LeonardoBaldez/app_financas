'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Transaction } from '@/lib/types'
import { TransactionFilters, type Filters } from '@/components/transactions/transaction-filters'
import { TransactionTable } from '@/components/transactions/transaction-table'
import { TransactionForm } from '@/components/transactions/transaction-form'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Plus, Download } from 'lucide-react'
import { toast } from 'sonner'

function exportToCsv(transactions: Transaction[]) {
  const headers = ['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor (R$)']
  const rows = transactions.map((t) => [
    t.date,
    `"${t.description.replace(/"/g, '""')}"`,
    t.category,
    t.type === 'income' ? 'Receita' : 'Despesa',
    t.amount.toFixed(2).replace('.', ','),
  ])

  const csv = [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n')
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `transacoes_${new Date().toISOString().split('T')[0]}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

const now = new Date()

const defaultFilters: Filters = {
  month: String(now.getMonth() + 1),
  year: String(now.getFullYear()),
  type: 'all',
  category: 'all',
  search: '',
}

export default function TransacoesPage() {
  const [filters, setFilters] = useState<Filters>(defaultFilters)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  const fetchTransactions = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()

    const startDate = `${filters.year}-${filters.month.padStart(2, '0')}-01`
    const endDate = new Date(parseInt(filters.year), parseInt(filters.month), 0)
      .toISOString()
      .split('T')[0]

    let query = supabase
      .from('transactions')
      .select('*')
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: false })

    if (filters.type !== 'all') {
      query = query.eq('type', filters.type)
    }

    if (filters.category !== 'all') {
      query = query.eq('category', filters.category)
    }

    if (filters.search.trim()) {
      query = query.ilike('description', `%${filters.search.trim()}%`)
    }

    const { data, error } = await query

    if (!error && data) {
      setTransactions(data as Transaction[])
    }
    setLoading(false)
  }, [filters])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  function handleEdit(transaction: Transaction) {
    setEditingTransaction(transaction)
    setFormOpen(true)
  }

  function handleNewTransaction() {
    setEditingTransaction(null)
    setFormOpen(true)
  }

  function handleExport() {
    if (transactions.length === 0) {
      toast.error('Nenhuma transação para exportar')
      return
    }
    exportToCsv(transactions)
    toast.success(`${transactions.length} transações exportadas!`)
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transações</h1>
          <p className="text-sm text-muted-foreground">
            {loading ? '...' : `${transactions.length} transação${transactions.length !== 1 ? 'ões' : ''} encontrada${transactions.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleExport} className="gap-1.5">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Exportar CSV</span>
            <span className="sm:hidden">CSV</span>
          </Button>
          <Button
            size="sm"
            onClick={handleNewTransaction}
            className="gap-1.5 bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Nova Transação
          </Button>
        </div>
      </div>

      {/* Filters */}
      <TransactionFilters filters={filters} onChange={setFilters} />

      {/* Table */}
      {loading ? (
        <Skeleton className="h-64 rounded-lg" />
      ) : (
        <TransactionTable
          transactions={transactions}
          onEdit={handleEdit}
          onRefresh={fetchTransactions}
        />
      )}

      {/* Form dialog */}
      <TransactionForm
        open={formOpen}
        onOpenChange={setFormOpen}
        transaction={editingTransaction}
        onSuccess={fetchTransactions}
      />
    </div>
  )
}
