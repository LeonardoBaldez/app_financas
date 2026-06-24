import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  TrendingUp,
  BarChart3,
  Shield,
  Download,
  Filter,
  Smartphone,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'

const features = [
  {
    icon: BarChart3,
    title: 'Dashboard Visual',
    description: 'Visualize receitas, despesas e saldo com gráficos e cards intuitivos.',
  },
  {
    icon: Filter,
    title: 'Filtros Avançados',
    description: 'Filtre transações por mês, categoria, tipo ou descrição.',
  },
  {
    icon: Shield,
    title: 'Dados Seguros',
    description: 'Autenticação e Row Level Security com Supabase. Só você vê seus dados.',
  },
  {
    icon: Download,
    title: 'Exportar CSV',
    description: 'Exporte suas transações filtradas para análise em planilhas.',
  },
  {
    icon: Smartphone,
    title: 'Responsivo',
    description: 'Funciona perfeitamente em celular, tablet e computador.',
  },
  {
    icon: TrendingUp,
    title: 'Categorias',
    description: 'Categorize receitas e despesas para entender seus hábitos financeiros.',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl">Finanças</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="inline-flex items-center justify-center h-8 px-3 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Entrar
            </Link>
            <Link
              href="/cadastro"
              className="inline-flex items-center justify-center h-8 px-3 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Criar conta grátis
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-24 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <Badge variant="secondary" className="mb-4 text-sm">
            Gratuito • Open Source • Sem cartão de crédito
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-gray-900 leading-tight">
            Suas finanças,{' '}
            <span className="text-blue-600">sob controle</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Registre receitas e despesas, visualize seu saldo mensal e tome decisões
            financeiras mais inteligentes com um dashboard moderno e fácil de usar.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/cadastro"
              className="inline-flex items-center justify-center gap-2 h-10 px-8 text-base font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Começar gratuitamente
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center h-10 px-8 text-base font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Já tenho conta
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 justify-center text-sm text-gray-500">
            {['Sem cartão de crédito', 'Dados criptografados', 'Cancele quando quiser'].map(
              (item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Tudo que você precisa</h2>
            <p className="text-gray-600 text-lg">
              Uma solução completa para gestão financeira pessoal
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border shadow-sm hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pronto para organizar suas finanças?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Crie sua conta grátis em menos de 1 minuto e comece a controlar seu dinheiro hoje.
          </p>
          <Link
            href="/cadastro"
            className="inline-flex items-center justify-center gap-2 h-10 px-8 text-base font-medium rounded-lg bg-white text-blue-600 hover:bg-blue-50 transition-colors"
          >
            Criar minha conta
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-white">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <TrendingUp className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-medium text-gray-700">Finanças Pessoais</span>
          </div>
          <p>© {new Date().getFullYear()} Finanças Pessoais. Feito com Next.js e Supabase.</p>
        </div>
      </footer>
    </div>
  )
}
