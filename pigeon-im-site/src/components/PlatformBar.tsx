import type { PlatformId, PlatformInfo } from '../data/platforms'
import { PlatformIcon } from './PlatformIcons'

interface PlatformBarProps {
  platforms: PlatformInfo[]
  activeId: PlatformId
  onSelect: (id: PlatformId) => void
}

export function PlatformBar({ platforms, activeId, onSelect }: PlatformBarProps) {
  return (
    <div className="relative z-10 flex shrink-0 justify-center px-3 pb-2 pt-0 sm:px-4">
      <div
        className="grid w-full max-w-lg gap-1.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center sm:gap-3"
        style={{ gridTemplateColumns: `repeat(${platforms.length}, minmax(0, 1fr))` }}
        role="tablist"
        aria-label="Choose download platform"
      >
        {platforms.map((p) => {
          const active = p.id === activeId
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`glass-btn flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1.5 sm:min-w-[5.25rem] sm:px-3 ${
                active ? 'glass-btn-active' : 'text-white/80'
              }`}
              onClick={() => onSelect(p.id)}
            >
              <span className="flex h-6 w-6 items-center justify-center sm:h-7 sm:w-7">
                <PlatformIcon id={p.id} />
              </span>
              <span className="max-w-full truncate text-[10px] font-medium leading-tight sm:text-xs">
                {p.shortLabel}
                {p.beta && <span className="ml-0.5 text-[10px] text-white/80">β</span>}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
