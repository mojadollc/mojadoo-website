import { auth } from './config'

export function createClient() {
  if (typeof window === 'undefined') {
    throw new Error('Firebase client can only be used in browser environment')
  }
  return auth
}