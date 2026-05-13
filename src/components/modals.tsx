'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle, AlertTriangle, XCircle, Info, Search, Loader2 } from 'lucide-react'
import { Modal, Button, Badge, Input, cn } from '@/components/ui'
import { useDemoToast } from '@/hooks/useApp'
import { IAnalysisRequest, INicheReport } from '@/lib/data' // Import types for specific handling

interface EntityDetailModalProps {
  item: IAnalysisRequest | INicheReport | null
  open: boolean
  onClose: () => void
  title: string
}

// Helper to format values for display
const formatDetailValue = (key: string, value: unknown): React.ReactNode => {
  if (value === null || value === undefined) return 'N/A'
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  if (typeof value === 'string' && (key.includes('Date') || key.includes('At'))) {
    try {
      const date = new Date(value)
      if (!isNaN(date.getTime())) return date.toLocaleString()
    } catch (e) {
      // ignore
    }
  }
  if (typeof value === 'number' && (key.includes('Score') || key.includes('Demand'))) {
    return `${value}%` // Assuming scores are percentages
  }
  if (typeof value === 'string' && key.includes('keywords') && value.includes(',')) {
    return value.split(',').map((kw, i) => (
      <Badge key={i} variant="outline" className="mr-1 mb-1">
        {kw.trim()}
      </Badge>
    ))
  }
  if (typeof value === 'string' && value.includes('\n')) {
    return value.split('\n').map((line, i) => (
      <p key={i} className="text-sm text-zinc-600">
        {line}
      </p>
    ))
  }
  return String(value)
}

// Helper to get status badge variant
const getStatusBadgeVariant = (
  status: string | undefined
): 'info' | 'success' | 'warning' | 'danger' | 'default' => {
  if (!status) return 'default'
  const lowerStatus = status.toLowerCase()
  if (['ready', 'high_potential', 'reviewed'].includes(lowerStatus)) return 'success'
  if (['pending', 'processing', 'draft', 'moderate_potential'].includes(lowerStatus)) return 'info'
  if (['failed', 'low_potential'].includes(lowerStatus)) return 'danger'
  if (['cancelled'].includes(lowerStatus)) return 'warning'
  return 'default'
}

export function EntityDetailModal({ item, open, onClose, title }: EntityDetailModalProps) {
  const { show: showToast } = useDemoToast()

  if (!item) return null

  const actionHandler = (action: string) => {
    onClose()
    showToast(`${title} item ${action}ed. (Demo action)`, 'info')
  }

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="flex justify-end mb-4">
        {item.status && (
          <Badge variant={getStatusBadgeVariant(item.status as string)}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1).replace(/_/g, ' ')}
          </Badge>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-zinc-600">
        {Object.entries(item).map(([key, value]) => {
          if (
            ['id', 'userId', 'analysisRequestId', 'isDownloaded', 'isActioned', 'updatedAt'].includes(key)
          ) {
            return null
          }
          const label = key
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, str => str.toUpperCase())
            .replace('At', ' Date') // More readable for createdAt
            .replace('Swot', 'SWOT')

          return (
            <div key={key} className="flex flex-col">
              <span className="font-semibold text-zinc-800">{label}:</span>
              <span className="break-words">{formatDetailValue(key, value)}</span>
            </div>
          )
        })}
      </div>
      <div className="mt-6 pt-4 border-t border-zinc-200 flex justify-end gap-2">
        {item.status !== 'ready' && item.status !== 'high_potential' && (
          <Button variant="outline" onClick={() => actionHandler('Approv')} className="text-emerald-600 border-emerald-200 bg-emerald-50 hover:bg-emerald-100">
            Approve
          </Button>
        )}
        <Button variant="outline" onClick={() => actionHandler('Archiv')} className="text-zinc-600 border-zinc-200 bg-zinc-50 hover:bg-zinc-100">
          Archive
        </Button>
        <Button variant="danger" onClick={() => actionHandler('Delet')}>
          Delete
        </Button>
      </div>
    </Modal>
  )
}

interface ConfirmModalProps {
  open: boolean
  onClose: () => void
  title: string
  message: string
  onConfirm: () => void
  confirmLabel?: string
  variant?: 'danger' | 'info'
}

export function ConfirmModal({
  open,
  onClose,
  title,
  message,
  onConfirm,
  confirmLabel = 'Confirm',
  variant = 'info',
}: ConfirmModalProps) {
  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-zinc-600 mb-6">{message}</p>
      <div className="flex justify-end space-x-2">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant={variant === 'danger' ? 'danger' : 'primary'} onClick={handleConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}

interface CommandPaletteItem {
  label: string
  href: string
  icon?: React.ReactNode
  description?: string
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  items: CommandPaletteItem[]
}

export function CommandPalette({ open, onClose, items }: CommandPaletteProps) {
  const [search, setSearch] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    if (open) {
      setSearch('')
      setActiveIndex(0)
      inputRef.current?.focus()
    }
  }, [open])

  const filteredItems = React.useMemo(() => {
    if (!search) return items
    const lowercasedSearch = search.toLowerCase()
    return items.filter(
      item =>
        item.label.toLowerCase().includes(lowercasedSearch) ||
        item.description?.toLowerCase().includes(lowercasedSearch)
    )
  }, [items, search])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex(prev => Math.min(prev + 1, filteredItems.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex(prev => Math.max(prev - 1, 0))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (filteredItems[activeIndex]) {
          router.push(filteredItems[activeIndex].href)
          onClose()
        }
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    },
    [open, filteredItems, activeIndex, router, onClose]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])

  if (!open) return null

  return (
    <Modal open={open} onClose={onClose} title="Search Commands" disableCloseButton={true}>
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
        <Input
          ref={inputRef}
          placeholder="Search commands or navigate..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-10 pr-4 py-2"
        />
      </div>
      <div className="max-h-80 overflow-y-auto custom-scrollbar">
        {filteredItems.length === 0 ? (
          <p className="text-zinc-500 text-center py-8">No results found.</p>
        ) : (
          <ul className="space-y-1">
            {filteredItems.map((item, index) => (
              <li key={item.href}>
                <button
                  onClick={() => {
                    router.push(item.href)
                    onClose()
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={cn(
                    'flex items-center w-full px-4 py-2 rounded-md transition-colors duration-150',
                    'hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-200',
                    { 'bg-zinc-100': index === activeIndex }
                  )}
                >
                  {item.icon && <span className="mr-3 text-zinc-500">{item.icon}</span>}
                  <div className="flex flex-col items-start">
                    <span className="font-medium text-zinc-800">{item.label}</span>
                    {item.description && <span className="text-sm text-zinc-500">{item.description}</span>}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-4 flex justify-end">
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  )
}