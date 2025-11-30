import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getAnalytics } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: 'AIzaSyBV2mqc_qvC4OdBAj5jrzfCvVjKlyuFBUc',
  authDomain: 'budgetcontrol-3d97b.firebaseapp.com',
  projectId: 'budgetcontrol-3d97b',
  storageBucket: 'budgetcontrol-3d97b.firebasestorage.app',
  messagingSenderId: '992816538928',
  appId: '1:992816538928:web:04843e85a8e2fafd0794f5',
  measurementId: 'G-JJLF5YFRFR',
}

if (import.meta.env.DEV) {
  console.log('Firebase Config:', {
    apiKey: firebaseConfig.apiKey?.substring(0, 20) + '...',
    authDomain: firebaseConfig.authDomain,
    projectId: firebaseConfig.projectId,
  })
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

let analytics: ReturnType<typeof getAnalytics> | null = null
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app)
  } catch (error) {
    console.warn('Firebase Analytics initialization failed:', error)
  }
}

export { analytics }
export default app
