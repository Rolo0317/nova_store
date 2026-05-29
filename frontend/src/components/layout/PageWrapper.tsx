interface PageWrapperProps {
  children?: React.ReactNode
  loading?: boolean
}

export default function PageWrapper({ children, loading }: PageWrapperProps) {
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
          <p className="text-sm text-slate-500">Cargando...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
