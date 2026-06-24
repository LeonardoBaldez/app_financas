import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const userName = user.user_metadata?.full_name as string | undefined

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userEmail={user.email} userName={userName} />
      <main className="container mx-auto px-4 py-6">{children}</main>
    </div>
  )
}
