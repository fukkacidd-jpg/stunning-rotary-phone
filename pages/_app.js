import '../styles/globals.css'
import { AuthProvider } from '../contexts/AuthContext'
import { useEffect } from 'react'
import { initializeMockData } from '../utils/localStorage'

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      initializeMockData();
    }
  }, []);

  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  )
}

export default MyApp
