'use client'
import { createContext, useContext } from 'react'

export type Dir = 'ltr' | 'rtl'
export const DirectionContext = createContext<Dir>('ltr')

export function useDirection() {
  return useContext(DirectionContext)
}
