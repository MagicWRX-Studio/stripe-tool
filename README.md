# @magicwrx/stripe-tool

Shared Stripe monetization components and utilities for subscriptions, payments, and webhooks across the Amazing Business ecosystem.

## Features

- ✅ Client-side Stripe.js integration
- ✅ Server-side Stripe SDK utilities
- ✅ Subscription checkout sessions
- ✅ Customer portal management
- ✅ Webhook event handling
- ✅ React components for checkout and portal
- ✅ TypeScript support
- ✅ Framework-agnostic design

## Installation

```bash
npm install @magicwrx/stripe-tool
```

## Environment Variables

Add these to your `.env.local`:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Quick Start

### Client-Side Usage

```tsx
import { CheckoutButton, getStripe } from '@magicwrx/stripe-tool'

// Initialize Stripe
const stripe = await getStripe()

// Use checkout button
<CheckoutButton priceId="price_1234567890">
  Subscribe Now
</CheckoutButton>
```

### Server-Side API Routes

#### Checkout Session

```ts
// /api/stripe/checkout/route.ts
import { createCheckoutSession } from '@magicwrx/stripe-tool'

export async function POST(request: Request) {
  const { priceId, customerEmail } = await request.json()
  const session = await createCheckoutSession({ priceId, customerEmail })
  return Response.json({ sessionId: session.id })
}
```

#### Webhook Handler

```ts
// /api/stripe/webhook/route.ts
import { handleStripeWebhook } from '@magicwrx/stripe-tool'

export async function POST(request: Request) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  const result = await handleStripeWebhook(
    body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!,
    {
      onCheckoutSessionCompleted: async (session) => {
        // Handle successful checkout
        console.log('Checkout completed:', session.id)
      },
      onSubscriptionCreated: async (subscription) => {
        // Handle new subscription
        console.log('Subscription created:', subscription.id)
      }
    }
  )

  return Response.json(result)
}
```

## API Reference

### Core Functions

#### `getStripe(publishableKey?: string)`
Returns a Stripe.js instance for client-side operations.

#### `createStripeClient(secretKey?: string)`
Returns a Stripe SDK instance for server-side operations.

#### `createCheckoutSession(options: CheckoutSessionOptions)`
Creates a Stripe checkout session for subscriptions.

#### `createPortalSession(customerId: string, returnUrl?: string)`
Creates a customer portal session for billing management.

#### `handleStripeWebhook(body, signature, webhookSecret, handlers)`
Processes Stripe webhook events with custom handlers.

### Components

#### `<CheckoutButton priceId={string} />`
Renders a button that initiates Stripe checkout.

#### `<PortalButton customerId={string} />`
Renders a button that opens the customer portal.

### Types

```ts
interface SubscriptionPlan {
  id: string
  name: string
  price: number // in cents
  interval: 'month' | 'year'
  features: string[]
  stripePriceId?: string
  popular?: boolean
}

interface CheckoutSessionOptions {
  priceId: string
  customerEmail?: string
  userId?: string
  plan?: string
  successUrl?: string
  cancelUrl?: string
  metadata?: Record<string, string>
}
```

## Integration Examples

### MagicWRX Pricing Page

```tsx
import { CheckoutButton } from '@magicwrx/stripe-tool'

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 1999,
    priceId: 'price_basic_monthly',
    features: ['5 sites', 'Premium templates']
  }
]

export default function PricingPage() {
  return (
    <div>
      {plans.map(plan => (
        <div key={plan.id}>
          <h3>{plan.name}</h3>
          <p>${plan.price / 100}/month</p>
          <CheckoutButton priceId={plan.priceId}>
            Subscribe
          </CheckoutButton>
        </div>
      ))}
    </div>
  )
}
```

### MXN.CHAT Alias Purchase

```tsx
// Similar pattern for one-time payments
const createPaymentSession = async (amount: number) => {
  // Use Stripe for one-time payments
}
```

## Development

```bash
# Build the package
npm run build

# Watch mode
npm run dev
```

## Contributing

Follow the Amazing Business development standards:
- SOLID principles
- TypeScript strict mode
- Comprehensive error handling
- Framework-agnostic design</content>
<parameter name="filePath">/Users/brianlindahl/Development/Business/SHARED/stripe-tool/README.md