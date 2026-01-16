// Core Stripe clients
export { getStripe, createStripeClient, stripe } from './lib/stripe'

// Checkout utilities
export { createCheckoutSession, createPortalSession } from './lib/checkout'
export type { ProductConfig, CheckoutSessionOptions } from './lib/checkout'

// Webhook utilities
export { handleStripeWebhook } from './lib/webhooks'
export type { WebhookEventHandlers } from './lib/webhooks'

// React components
export { default as CheckoutButton } from './components/CheckoutButton'
export { default as PortalButton } from './components/PortalButton'

// Types
export type { SubscriptionPlan, StripeCustomer, SubscriptionStatus } from './types/stripe'