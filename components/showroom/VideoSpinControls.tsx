'use client'

import { memo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface VideoSpinControlsProps {
  currentIndex: number
  totalPositions: number
  isPlaying: boolean
  onSpinForward: () => void
  onSpinBackward: () => void
  onDotClick: (index: number) => void
}

export default memo(function VideoSpinControls({
  currentIndex,
  totalPositions,
  isPlaying,
  onSpinForward,
  onSpinBackward,
  onDotClick,
}: VideoSpinControlsProps) {
  return (
    <>
      <button
        onClick={onSpinBackward}
        disabled={isPlaying}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-stone-900 text-white shadow-lg transition-all hover:bg-stone-800 disabled:opacity-50"
        aria-label="Previous view"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        onClick={onSpinForward}
        disabled={isPlaying}
        className="absolute right-20 top-1/2 -translate-y-1/2 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-stone-900 text-white shadow-lg transition-all hover:bg-stone-800 disabled:opacity-50"
        aria-label="Next view"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2">
        {Array.from({ length: totalPositions }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => onDotClick(idx)}
            disabled={isPlaying}
            className={cn(
              'h-2 rounded-full transition-all duration-300',
              idx === currentIndex ? 'w-8 bg-brand' : 'w-2 bg-white/40 hover:bg-white/60',
              'disabled:opacity-50',
            )}
            aria-label={`Go to view ${idx + 1}`}
          />
        ))}
      </div>
    </>
  )
})

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}
