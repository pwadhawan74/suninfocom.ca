'use client'
import dynamic from 'next/dynamic'
import { WhatsAppButton } from '@/components/contact/WhatsAppButton'

// These must live in a Client Component to use ssr: false
const LuminaCursor    = dynamic(() => import('./LuminaCursor').then(m => ({ default: m.LuminaCursor })), { ssr: false })
const ExitIntentPopup = dynamic(() => import('./ExitIntentPopup').then(m => ({ default: m.ExitIntentPopup })), { ssr: false })

export function ClientShell() {
  return (
    <>
      <WhatsAppButton />
      <LuminaCursor />
      <ExitIntentPopup />
    </>
  )
}
