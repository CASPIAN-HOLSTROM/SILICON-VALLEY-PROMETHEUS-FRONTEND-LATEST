'use client'

import * as React from 'react'
import { AlertTriangle, ArrowRight, CreditCard } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

type BillingRequiredDialogProps = {
  open: boolean
  redirectHref: string
  contextLabel?: string
}

const REDIRECT_DELAY_SECONDS = 4

export function BillingRequiredDialog({
  open,
  redirectHref,
  contextLabel = 'Editing access',
}: BillingRequiredDialogProps) {
  return null
}
