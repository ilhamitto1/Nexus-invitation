import { useState, lazy, Suspense } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Preloader from './components/Preloader'
import Navigation from './components/Navigation'
import Hero from './components/Hero'

const Countdown = lazy(() => import('./components/Countdown'))
const About = lazy(() => import('./components/About'))
const Stats = lazy(() => import('./components/Stats'))
const Program = lazy(() => import('./components/Program'))
const Speakers = lazy(() => import('./components/Speakers'))
const Venue = lazy(() => import('./components/Venue'))
const Details = lazy(() => import('./components/Details'))
const Gallery = lazy(() => import('./components/Gallery'))
const RSVP = lazy(() => import('./components/RSVP'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Sponsors = lazy(() => import('./components/Sponsors'))
const FAQ = lazy(() => import('./components/FAQ'))
const Footer = lazy(() => import('./components/Footer'))

function SectionFallback() {
  return <div className="min-h-[200px]" />
}

function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <Countdown />
        <About />
        <Stats />
        <Program />
        <Speakers />
        <Venue />
        <Details />
        <Gallery />
        <RSVP />
        <Testimonials />
        <Sponsors />
        <FAQ />
        <Footer />
      </Suspense>
    </>
  )
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)

  return (
    <HashRouter>
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <Navigation />
      <main className="relative z-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
    </HashRouter>
  )
}
