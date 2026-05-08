import { NextResponse } from 'next/server'

import { isBillingPlanId } from '@/lib/billing-plans'
import { getStripeClient } from '@/lib/stripe'
import { canAccessWorkspaceAction } from '@/lib/workspaces/permissions'
import { resolveActiveWorkspaceContext } from '@/lib/workspaces/active'
import { createClient } from '@/lib/supabase/server'
import { upsertWorkspaceSubscription } from '@/lib/workspaces/queries'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('session_id')?.trim()

    if (!sessionId) {
      return NextResponse.json({ error: 'Missing session_id.' }, { status: 400 })
    }

    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user?.id) {
      return NextResponse.json({ error: 'Please sign in before checking Stripe status.' }, { status: 401 })
    }

    const workspaceContext = await resolveActiveWorkspaceContext({
      supabase,
      userId: user.id,
      request,
    })

    if (!canAccessWorkspaceAction(workspaceContext.currentRole, 'subscriptions:manage')) {
      return NextResponse.json(
        { error: 'Only workspace owners and admins can view billing details.' },
        { status: 403 },
      )
    }

    const stripe = getStripeClient()
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    const ownerUserId = session.metadata?.userId ?? session.client_reference_id

    if (!ownerUserId || ownerUserId !== user.id) {
      return NextResponse.json({ error: 'This checkout session does not belong to the current user.' }, { status: 403 })
    }

    const rawPlanId = session.metadata?.planId
    const planId = isBillingPlanId(rawPlanId) ? rawPlanId : null
    const workspaceId = session.metadata?.workspaceId?.trim() || workspaceContext.currentWorkspace.id
    const subscriptionId =
      typeof session.subscription === 'string'
        ? session.subscription
        : session.subscription && 'id' in session.subscription
          ? session.subscription.id
          : null

    if (workspaceId !== workspaceContext.currentWorkspace.id) {
      return NextResponse.json({ error: 'This Stripe session belongs to a different workspace.' }, { status: 403 })
    }

    if (subscriptionId || planId) {
      await upsertWorkspaceSubscription(
        supabase,
        {
          workspace_id: workspaceId,
          created_by: user.id,
          provider: 'stripe',
          plan_id: planId,
          status: session.payment_status === 'unpaid' ? 'past_due' : session.status ?? 'inactive',
          stripe_customer_id:
            typeof session.customer === 'string'
              ? session.customer
              : session.customer && 'id' in session.customer
                ? session.customer.id
                : null,
          stripe_subscription_id: subscriptionId,
          metadata: {
            checkoutSessionId: session.id,
            paymentStatus: session.payment_status,
          },
        },
        workspaceId,
      )
    }

    return NextResponse.json({
      id: session.id,
      status: session.status,
      paymentStatus: session.payment_status,
      workspaceId,
      planId,
      customerEmail: session.customer_details?.email ?? session.customer_email ?? user.email ?? null,
      subscriptionId,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load Stripe session.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
