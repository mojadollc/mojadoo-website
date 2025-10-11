import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { auth } from './config'

export const signIn = (email: string, password: string) => {
  if (!auth) throw new Error('Firebase not initialized')
  return signInWithEmailAndPassword(auth, email, password)
}

export const signUp = (email: string, password: string) => {
  if (!auth) throw new Error('Firebase not initialized')
  return createUserWithEmailAndPassword(auth, email, password)
}

export const logout = () => {
  if (!auth) throw new Error('Firebase not initialized')
  return signOut(auth)
}

export const onAuthChange = (callback: (user: any) => void) => {
  if (!auth) throw new Error('Firebase not initialized')
  return onAuthStateChanged(auth, callback)
}