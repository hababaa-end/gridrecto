import { CheckCircle2 } from 'lucide-react'
import Button from '../ui/Button'

export default function BookingSuccess({ firstName, onDone }) {
  return (
    <div className="py-8 text-center">
      <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-lime/40 bg-lime/15 text-lime">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>

      <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
        Thanks, {firstName}. You&apos;re on our calendar shortlist.
      </h3>

      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        We have received your project notes and will reply within one business day with a few
        times for a 30-minute discovery call.
      </p>

      <div className="mt-8">
        <Button variant="primary" size="md" onClick={onDone}>
          Back to site
        </Button>
      </div>
    </div>
  )
}
