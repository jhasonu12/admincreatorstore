'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import Logo from './Logo'
import HeaderLink from './Navigation/HeaderLink'
import MobileHeaderLink from './Navigation/MobileHeaderLink'
import Signin from '../../Auth/SignIn'
import SignUp from '../../Auth/SignUp'
import { Icon } from '@iconify/react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { createPortal } from 'react-dom'

const Header = () => {
  const [navbarOpen, setNavbarOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const [isSignInOpen, setIsSignInOpen] = useState(false)
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)

  const navbarRef = useRef(null)
  const signInRef = useRef(null)
  const signUpRef = useRef(null)
  const mobileMenuRef = useRef(null)

  const handleScroll = () => {
    setSticky(window.scrollY >= 80)
  }

  const handleClickOutside = (event) => {
    if (signInRef.current && !signInRef.current.contains(event.target)) {
      setIsSignInOpen(false)
    }
    if (signUpRef.current && !signUpRef.current.contains(event.target)) {
      setIsSignUpOpen(false)
    }
    if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) && navbarOpen) {
      setNavbarOpen(false)
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [navbarOpen, isSignInOpen, isSignUpOpen])

  useEffect(() => {
    if (isSignInOpen || isSignUpOpen || navbarOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isSignInOpen, isSignUpOpen, navbarOpen])

  const [headerData, setHeaderData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setHeaderData(data.headerData)
      } catch (error) {
        console.error('Error fetching services:', error)
      }
    }
    fetchData()
  }, [])

  return (
    <motion.header
      className={`sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-gray-200/50 transition-shadow duration-300 ${
        sticky ? 'shadow-lg' : 'shadow-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.15 }}
          >
            <a href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                <span className="font-['Urbanist',sans-serif] font-bold text-white text-xl">CW</span>
              </div>
              <span className="font-['Urbanist',sans-serif] font-semibold text-2xl text-gray-900 hidden sm:block">
                Creator World
              </span>
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {headerData.map((item, index) => (
              <motion.a
                key={item.label || index}
                href={item.href || '#'}
                className="relative font-['Manrope',sans-serif] px-4 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 rounded-lg group"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                {item.label || item.title || 'Link'}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 group-hover:w-3/4 transition-all duration-300" />
              </motion.a>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.button
              className="font-['Manrope',sans-serif] font-medium px-6 py-2.5 text-gray-700 hover:text-blue-600 transition-colors duration-200 rounded-lg hover:bg-blue-50"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsSignInOpen(true)}
            >
              Sign In
            </motion.button>
            <motion.button
              className="font-['Manrope',sans-serif] font-medium px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transition-all duration-300"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsSignUpOpen(true)}
            >
              Sign Up
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
            onClick={() => setNavbarOpen(!navbarOpen)}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle mobile menu"
          >
            {navbarOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu & overlay */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {navbarOpen && (
            <>
              <motion.div
                className="fixed inset-0 bg-black/40 z-[60]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setNavbarOpen(false)}
              />

              <motion.div
                ref={mobileMenuRef}
                className="lg:hidden fixed top-0 right-0 h-full w-full max-w-xs sm:max-w-sm z-[70]"
                initial={{ x: '100%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ type: 'tween', duration: 0.22 }}
              >
                <div className="h-full flex flex-col bg-white/95 backdrop-blur-md shadow-lg border-l border-gray-200/60">
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-2">
                      <Logo />
                    </div>
                    <button
                      onClick={() => setNavbarOpen(false)}
                      aria-label="Close menu"
                      className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <nav className="flex-1 overflow-auto px-4 py-2 space-y-1">
                    {headerData.map((item, index) => (
                      <motion.a
                        key={item.label || index}
                        href={item.href || '#'}
                        onClick={() => setNavbarOpen(false)}
                        className="block font-['Manrope',sans-serif] px-4 py-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        {item.label || item.title || 'Link'}
                      </motion.a>
                    ))}
                  </nav>

                  <div className="p-4 border-t border-gray-200/50 space-y-3">
                    <button
                      onClick={() => {
                        setIsSignInOpen(true)
                        setNavbarOpen(false)
                      }}
                      className="w-full font-['Manrope',sans-serif] font-medium px-4 py-3 text-gray-700 hover:text-blue-600 border border-gray-300 hover:border-blue-600 rounded-lg transition-all duration-200"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        setIsSignUpOpen(true)
                        setNavbarOpen(false)
                      }}
                      className="w-full font-['Manrope',sans-serif] font-medium px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg shadow-lg shadow-blue-600/30 transition-all duration-300"
                    >
                      Sign Up
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body,
      )}

      {/* Sign-in modal (portal) */}
      {typeof document !== 'undefined' && isSignInOpen && createPortal(
        <div className='fixed inset-0 bg-black/60 flex items-center justify-center z-[90]'>
          <div
            ref={signInRef}
            className='relative mx-auto w-full max-w-md bg-white overflow-hidden rounded-lg px-8 pt-14 pb-8 text-center bg-dark_grey/90 backdrop-blur-md z-[100]'>
            <button
              onClick={() => setIsSignInOpen(false)}
              className='absolute top-0 right-0 mr-8 mt-8 dark:invert'
              aria-label='Close Sign In Modal'>
              <Icon
                icon='tabler:currency-xrp'
                className='text-black hover:text-primary text-24 inline-block me-2 cursor-pointer'
              />
            </button>
            <Signin />
          </div>
        </div>,
        document.body,
      )}

      {/* Sign-up modal (portal) */}
      {typeof document !== 'undefined' && isSignUpOpen && createPortal(
        <div className='fixed inset-0 bg-black/60 flex items-center justify-center z-[90]'>
          <div
            ref={signUpRef}
            className='relative mx-auto w-full max-w-md overflow-hidden bg-white rounded-lg bg-dark_grey/90 backdrop-blur-md px-8 pt-14 pb-8 text-center z-[100]'>
            <button
              onClick={() => setIsSignUpOpen(false)}
              className='absolute top-0 right-0 mr-8 mt-8 dark:invert'
              aria-label='Close Sign Up Modal'>
              <Icon
                icon='tabler:currency-xrp'
                className='text-black hover:text-primary text-24 inline-block me-2 cursor-pointer'
              />
            </button>
            <SignUp />
          </div>
        </div>,
        document.body,
      )}
    </motion.header>
  )
}

export default Header
