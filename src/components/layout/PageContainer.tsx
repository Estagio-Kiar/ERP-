import type { ReactNode } from 'react'

interface PageContainerProps {
  children: ReactNode
}

/** Wrapper de página com padding e largura máxima, usado por baixo da Topbar. */
export default function PageContainer({ children }: PageContainerProps) {
  return (
    <main className="flex-1 px-4 pb-24 pt-5 sm:px-6 sm:pb-10 lg:pb-10">
      <div className="mx-auto max-w-7xl">{children}</div>
    </main>
  )
}
