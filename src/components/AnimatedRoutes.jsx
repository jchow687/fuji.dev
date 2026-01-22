import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import PageTransition from './PageTransition'
import Directory from './Directory'
import LandingPage1 from '../pages/LandingPage1'
import AboutMe from '../pages/AboutMe'

export default function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Directory />
            </PageTransition>
          }
        />
        <Route
          path="/projectShowCase"
          element={
            <PageTransition>
              <LandingPage1 />
            </PageTransition>
          }
        />
        <Route
          path="/aboutMe"
          element={
            <PageTransition>
              <AboutMe />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}
