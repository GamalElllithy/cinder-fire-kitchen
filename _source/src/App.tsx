import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { MobileActionBar } from './components/layout/MobileActionBar'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { PageBoundary } from './components/layout/PageBoundary'

const Home = lazy(() => import('./pages/Home'))
const Menu = lazy(() => import('./pages/Menu'))
const DishDetails = lazy(() => import('./pages/DishDetails'))
const Story = lazy(() => import('./pages/Story'))
const People = lazy(() => import('./pages/People'))
const Experience = lazy(() => import('./pages/Experience'))
const Reservations = lazy(() => import('./pages/Reservations'))
const Visit = lazy(() => import('./pages/Visit'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Suspense fallback={<div className="min-h-[70svh] bg-coal" />}>
          <Routes>
            <Route path="/" element={<PageBoundary><Home /></PageBoundary>} />
            <Route path="/menu" element={<PageBoundary><Menu /></PageBoundary>} />
            <Route path="/menu/:slug" element={<PageBoundary><DishDetails /></PageBoundary>} />
            <Route path="/story" element={<PageBoundary><Story /></PageBoundary>} />
            <Route path="/people" element={<PageBoundary><People /></PageBoundary>} />
            <Route path="/experience" element={<PageBoundary><Experience /></PageBoundary>} />
            <Route path="/reservations" element={<PageBoundary><Reservations /></PageBoundary>} />
            <Route path="/visit" element={<PageBoundary><Visit /></PageBoundary>} />
            <Route path="*" element={<PageBoundary><NotFound /></PageBoundary>} />
          </Routes>
        </Suspense>
      </main>
      <div className="pb-[68px] lg:pb-0">
        <Footer />
      </div>
      <MobileActionBar />
      <div className="grain-layer" aria-hidden="true" />
    </>
  )
}
