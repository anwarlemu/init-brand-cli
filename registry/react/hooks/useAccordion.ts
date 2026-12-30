'use client'
import { createContext, useContext } from 'react'

export type AccordionContextValue = { isOpen: (v: string) => boolean, toggle: (v: string) => void }
export const AccordionContext = createContext<AccordionContextValue | null>(null)

/** The Accordion around an item, or null outside one. */
export function useAccordion() {
  return useContext(AccordionContext)
}
