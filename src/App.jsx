import { useState, useEffect } from 'react'
import Navbar from './components/NavBar'
import Footer from './components/Footer'
import HomePage from './components/HomePage'
import AboutPage from './components/AboutPage'
import RCDSMUNCIPage from './components/RCDSMUNCIPage'
import { Analytics } from "@vercel/analytics/react"

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [showComingSoon, setShowComingSoon] = useState(false)

  // Jump back to the top whenever the page changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentPage])

  const renderPage = () => {
    if (currentPage === 'about') return <AboutPage />
    if (currentPage === 'rcdsmunc1') return <RCDSMUNCIPage />
    return <HomePage />
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onOpenComingSoon={() => setShowComingSoon(true)}
      />

      {/* Page Content */}
      <div className="pt-16 flex-grow">
        {renderPage()}
      </div>

      <Footer setCurrentPage={setCurrentPage} />
      <Analytics />

      {/* RCDSMUNC II Coming Soon Popup */}
      {showComingSoon && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] px-4"
          onClick={() => setShowComingSoon(false)}
        >
          <div
            className="relative bg-white rounded-xl shadow-2xl p-8 max-w-md w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close (X) button */}
            <button
              onClick={() => setShowComingSoon(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="text-3xl font-bold text-navy mb-4">RCDSMUNC II</h3>
            <p className="text-navy text-lg mb-2">
              More information is coming soon!
            </p>
            <p className="text-navy mb-6">
              Save the date: RCDSMUNC II will take place on <strong>April 3rd, 2027</strong>.
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdsZUp2lZ0ptuqnbZn-waabMwKgbVktEaUgwppxnl5Spf6xyA/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-navy text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Register for RCDSMUNC II
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default App