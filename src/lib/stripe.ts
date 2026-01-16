import { loadStripe } from '@stripe/stripe-js'
import Stripe from 'stripe'

// Client-side Stripe instance
export const getStripe = (publishableKey?: string) => {
  const key = publishableKey || process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  if (!key) {
    throw new Error('Stripe publishable key not found')
  }
  return loadStripe(key)
}

// Server-side Stripe instance
export const createStripeClient = (secretKey?: string) => {
  const key = secretKey || process.env.STRIPE_SECRET_KEY
  if (!key) {
    return null
  }
  return new Stripe(key, {
    apiVersion: '2025-02-24.acacia',
  })
}

// Default server-side instance
export const stripe = createStripeClient()