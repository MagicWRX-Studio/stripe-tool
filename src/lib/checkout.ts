import { stripe } from './stripe'

export interface ProductConfig {
  name: string
  price: number // in cents
  interval: 'month' | 'year'
  features: string[]
  stripePriceId?: string
}

export interface CheckoutSessionOptions {
  priceId: string
  customerEmail?: string
  userId?: string
  plan?: string
  successUrl?: string
  cancelUrl?: string
  metadata?: Record<string, string>
}

// Create Stripe checkout session
export const createCheckoutSession = async (options: CheckoutSessionOptions) => {
  if (!stripe) {
    throw new Error('Stripe is not configured. Please set STRIPE_SECRET_KEY environment variable.')
  }

  const {
    priceId,
    customerEmail,
    userId,
    plan,
    successUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard?success=true`,
    cancelUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/pricing?canceled=true`,
    metadata = {}
  } = options

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: customerEmail,
      metadata: {
        userId,
        plan,
        ...metadata
      },
    } as any)

    return session
  } catch (error) {
    console.error('Error creating checkout session:', error)
    throw error
  }
}

// Create customer portal session
export const createPortalSession = async (customerId: string, returnUrl?: string) => {
  if (!stripe) {
    throw new Error('Stripe is not configured. Please set STRIPE_SECRET_KEY environment variable.')
  }

  const url = returnUrl || `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard`

  try {
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: url,
    })

    return session
  } catch (error) {
    console.error('Error creating portal session:', error)
    throw error
  }
}