import { useState } from 'react'
import { useBooking } from '../../context/useBooking'
import { submitBooking } from '../../lib/submitBooking'
import Modal from '../ui/Modal'
import BookingForm from './BookingForm'
import BookingSuccess from './BookingSuccess'

export default function BookingModal() {
  const { isOpen, preset, closeBooking } = useBooking()
  const [submittedName, setSubmittedName] = useState('')

  const handleClose = () => {
    setSubmittedName('')
    closeBooking()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      titleId="booking-modal-title"
      maxWidthClass="max-w-2xl"
    >
      <div className="clear-both p-6 sm:p-8 md:p-10">
        {submittedName ? (
          <BookingSuccess firstName={submittedName} onDone={handleClose} />
        ) : (
          <>
            <div className="mb-7 pr-10">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-lime">
                Q1 2027 Booking
              </p>
              <h3
                id="booking-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl"
              >
                Book a Discovery Call
              </h3>
              <p className="mt-2 text-sm text-muted sm:text-base">
                Share a few details about your scope and timeline so we can prepare for our first
                conversation.
              </p>
            </div>

            <BookingForm
              key={`${preset.service}-${preset.budget}`}
              preset={preset}
              submitFn={submitBooking}
              onSuccess={(firstName) => setSubmittedName(firstName)}
            />
          </>
        )}
      </div>
    </Modal>
  )
}
