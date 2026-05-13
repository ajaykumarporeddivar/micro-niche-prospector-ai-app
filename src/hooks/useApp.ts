'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'

/**
 * Custom hook for managing state in localStorage, with SSR safety.
 *
 * @param key The key to store the value under in localStorage.
 * @param initialValue The initial value if no item is found in localStorage.
 * @returns A tuple containing the stored value and a setter function.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue
    }
    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key)
      // Parse stored json or if none return initialValue
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      // If error also return initialValue
      console.error('Error reading from localStorage:', error)
      return initialValue
    }
  })

  // useEffect to update local storage when the state changes
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(storedValue))
      }
    } catch (error) {
      console.error('Error writing to localStorage:', error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}

/**
 * Custom hook for filtering a list of items based on search string and status.
 *
 * @param items The array of items to filter.
 * @param fields The keys of the item objects to search within.
 * @returns An object containing the filtered items, search string, search setter, status string, and status setter.
 */
export function useFilter<T extends Record<string, unknown>>(
  items: T[],
  fields: (keyof T)[]
): {
  filtered: T[]
  search: string
  setSearch: (s: string) => void
  status: string
  setStatus: (s: string) => void
} {
  const [search, setSearch] = useState<string>('')
  const [status, setStatus] = useState<string>('')

  const filtered = React.useMemo(() => {
    let tempItems = items

    // Filter by status first
    if (status && status !== 'All') {
      tempItems = tempItems.filter(item => item.status === status)
    }

    // Then filter by search string across specified fields
    if (search) {
      const lowercasedSearch = search.toLowerCase()
      tempItems = tempItems.filter(item =>
        fields.some(field =>
          String(item[field]).toLowerCase().includes(lowercasedSearch)
        )
      )
    }

    return tempItems
  }, [items, fields, search, status])

  return { filtered, search, setSearch, status, setStatus }
}

/**
 * Custom hook for managing modal state (open/close and active item).
 *
 * @returns An object containing `isOpen`, `open`, `close`, and `activeItem`.
 */
export function useModal<T = unknown>(): {
  isOpen: boolean
  open: (item?: T) => void
  close: () => void
  activeItem: T | null
} {
  const [isOpen, setIsOpen] = useState(false)
  const [activeItem, setActiveItem] = useState<T | null>(null)

  const open = useCallback((item?: T) => {
    setActiveItem(item ?? null)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    setActiveItem(null)
  }, [])

  return { isOpen, open, close, activeItem }
}

/**
 * Custom hook to show transient toast messages.
 * Messages automatically hide after 2.5 seconds.
 */
export function useDemoToast(): {
  message: string
  type: 'success' | 'error' | 'info'
  visible: boolean
  show: (msg: string, type?: 'success' | 'error' | 'info') => void
} {
  const [message, setMessage] = useState<string>('')
  const [type, setType] = useState<'success' | 'error' | 'info'>('info')
  const [visible, setVisible] = useState<boolean>(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const show = useCallback((msg: string, toastType: 'success' | 'error' | 'info' = 'info') => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    setMessage(msg)
    setType(toastType)
    setVisible(true)

    timerRef.current = setTimeout(() => {
      setVisible(false)
      setMessage('')
      timerRef.current = null
    }, 2500)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  return { message, type, visible, show }
}