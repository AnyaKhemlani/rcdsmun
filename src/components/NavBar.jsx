import { useState } from 'react'

function Navbar({ currentPage, setCurrentPage, onOpenComingSoon }) {
  const [showArchiveDropdown, setShowArchiveDropdown] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <button onClick={() => setCurrentPage('home')} className="flex items-center space-x-3">
              <img 
                src="/media/DarkBlue.png" 
                alt="RCDSMUN Logo" 
                className="h-10 w-10 object-contain"
              />
              <h1 className="text-2xl font-bold text-navy">RCDSMUN</h1>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={onOpenComingSoon}
              className="text-gray-700 hover:text-navy transition"
            >
              RCDSMUNC II
            </button>

            {/* Archive with dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setShowArchiveDropdown(true)}
              onMouseLeave={() => setShowArchiveDropdown(false)}
            >
              <button 
                onClick={() => setShowArchiveDropdown(!showArchiveDropdown)}
                className={`${currentPage === 'rcdsmunc1' ? 'text-navy font-semibold' : 'text-gray-700'} hover:text-navy transition`}
              >
                Archive
              </button>
              {showArchiveDropdown && (
                <div className="absolute top-full left-0 pt-2 w-48">
                  <div className="bg-white shadow-lg rounded-lg py-2">
                    <button
                      onClick={() => {
                        setCurrentPage('rcdsmunc1')
                        setShowArchiveDropdown(false)
                      }}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-navy"
                    >
                      RCDSMUNC I
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => setCurrentPage('about')}
              className={`${currentPage === 'about' ? 'text-navy font-semibold' : 'text-gray-700'} hover:text-navy transition`}
            >
              About Us
            </button>
          </div>
          
          {/* Mobile Hamburger Menu Button */}
          <button 
            className="md:hidden text-navy"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {showMobileMenu ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden pb-4">
            <button 
              onClick={() => {
                onOpenComingSoon()
                setShowMobileMenu(false)
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-navy"
            >
              RCDSMUNC II
            </button>

            <p className="px-4 pt-2 text-gray-700">Archive</p>
            <button 
              onClick={() => {
                setCurrentPage('rcdsmunc1')
                setShowMobileMenu(false)
              }}
              className="block w-full text-left px-8 py-2 text-gray-600 hover:bg-gray-100 hover:text-navy"
            >
              RCDSMUNC I
            </button>

            <button 
              onClick={() => {
                setCurrentPage('about')
                setShowMobileMenu(false)
              }}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-navy"
            >
              About Us
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar