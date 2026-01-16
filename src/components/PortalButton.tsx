'use client'

import { useState } from 'react'

interface PortalButtonProps {
  customerId: string
  children: React.ReactNode
  className?: string
  onSuccess?: () => void
  onError?: (error: Error) => void
}

export default function PortalButton({
  customerId,
  children,
  className = '',
  onSuccess,
  onError
}: PortalButtonProps) {
  const [loading, setLoading] = useState(false)

  const handlePortal = async () => {
    setLoading(true)

    try {
      const response = await fetch('/api/stripe/portal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ customerId }),
      })

      const { url, error } = await response.json()

      if (error) {
        throw new Error(error)
      }

      window.location.href = url
      onSuccess?.()
    } catch (error) {
      console.error('Portal error:', error)
      onError?.(error as Error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handlePortal}
      disabled={loading}
      className={className}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}