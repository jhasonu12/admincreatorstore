import { Manrope } from 'next/font/google'
import './globals.css'
import ScrollToTop from '../components/ScrollToTop'
import Aoscompo from '../utils/aos'
import { AuthProvider } from '../context/AuthContext'
import { ToastContainer } from '../components/Toast/ToastContainer'

const font = Manrope({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${font.className}`}>
        <AuthProvider>
          <Aoscompo>
            {/* No header/footer - dashboard specific app */}
            <main>
              {children}
            </main>
          </Aoscompo>
          <ScrollToTop />
          <ToastContainer />
        </AuthProvider>
      </body>
    </html>
  )
}
