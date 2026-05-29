import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import CartDrawer from '@/components/cart/CartDrawer/CartDrawer'
import { Toast } from '@/components/ui'

const CatalogPage       = lazy(() => import('@/pages/CatalogPage/CatalogPage'))
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage/ProductDetailPage'))
const NotFoundPage      = lazy(() => import('@/pages/NotFoundPage/NotFoundPage'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageWrapper loading />}>
        <Routes>
          <Route path="/"                element={<CatalogPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="*"                element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      {/* Global overlays — rendered outside route tree so they persist across navigation */}
      <CartDrawer />
      <Toast />
    </BrowserRouter>
  )
}

export default App
