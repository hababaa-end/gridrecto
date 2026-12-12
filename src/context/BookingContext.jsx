import { useCallback, useState } from 'react'
import { BookingContext } from './useBooking'

const EMPTY_PRESET = {
  service: '',
  budget: '',
}

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [preset, setPreset] = useState(EMPTY_PRESET)

  const openBooking = useCallback((options = {}) => {
    setPreset({
      service: options.service || '',
      budget: options.budget || '',
    })
    setIsOpen(true)
  }, [])

  const closeBooking = useCallback(() => {
    setIsOpen(false)
    setPreset(EMPTY_PRESET)
  }, [])

  return (
    <BookingContext.Provider value={{ isOpen, preset, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  )
}
