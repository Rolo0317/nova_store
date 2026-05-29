import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import CartDrawer from '@/components/cart/CartDrawer/CartDrawer'
import { Toast } from '@/components/ui'
import WhatsAppButton from '@/components/ui/WhatsAppButton/WhatsAppButton'
import QuickViewModal from '@/components/ui/QuickViewModal/QuickViewModal'

const CatalogPage       = lazy(() => import('@/pages/CatalogPage/CatalogPage'))
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage/ProductDetailPage'))
const FavoritesPage     = lazy(() => import('@/pages/FavoritesPage/FavoritesPage'))
const NotFoundPage      = lazy(() => import('@/pages/NotFoundPage/NotFoundPage'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageWrapper loading />}>
        <Routes>
          <Route path="/"                element={<CatalogPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/favorites"       element={<FavoritesPage />} />
          <Route path="*"                element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      {/* Overlays globales — persisten entre navegaciones */}
      <CartDrawer />
      <Toast />
      <QuickViewModal />
      <WhatsAppButton />
    </BrowserRouter>
  )
}

export default App
