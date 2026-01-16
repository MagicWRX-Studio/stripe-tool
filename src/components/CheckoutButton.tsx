'use client'

import { useState } from 'react'
import { getStripe } from '../lib/stripe'

interface CheckoutButtonProps {
  priceId: string
  children: React.ReactNode
  className?: string
  onSuccess?: () => void
  onError?: (error: Error) => void
}

export default function CheckoutButton({
  priceId,
  children,
  className = '',
  onSuccess,
  onError
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    setLoading(true)

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ priceId }),
      })

      const { sessionId, error } = await response.json()

      if (error) {
        throw new Error(error)
      }

      const stripe = await getStripe()
      if (!stripe) {
        throw new Error('Stripe not initialized')
      }

      const { error: stripeError } = await stripe.redirectToCheckout({
        sessionId,
      })

      if (stripeError) {
        throw stripeError
      }

      onSuccess?.()
    } catch (error) {
      console.error('Checkout error:', error)
      onError?.(error as Error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className={className}
    >
      {loading ? 'Processing...' : children}
    </button>
  )
}