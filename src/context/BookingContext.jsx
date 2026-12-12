import { createContext, useCallback, useContext, useState } from 'react'

const BookingContext = createContext(null)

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

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) {
    throw new Error('useBooking must be used inside BookingProvider')
  }
  return ctx
}
