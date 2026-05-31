import type { ButtonHTMLAttributes } from 'react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export type DropdownItem = {
  id: string;
  label: string;
  disabled?: boolean;
};

type DropdownProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect' | 'value'> & {
  items: DropdownItem[];
  label: string;
  onSelect: (id: string) => void;
  placeholder?: string;
  selectedId: string;
};

export function Dropdown({
  className,
  disabled = false,
  items,
  label,
  onSelect,
  placeholder = 'Chọn',
  selectedId,
  ...props
}: DropdownProps) {
  const dropdownId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const selectedItem = useMemo(() => items.find((item) => item.id === selectedId), [items, selectedId]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (id: string) => {
    onSelect(id);
    setIsOpen(false);
  };

  return (
    <div className={['relative block', className ?? ''].join(' ')} ref={rootRef}>
      <span className="mb-2 block text-sm font-medium text-stone-800" id={`${dropdownId}-label`}>
        {label}
      </span>
      <button
        aria-controls={`${dropdownId}-menu`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-labelledby={`${dropdownId}-label`}
        className={[
          'flex h-11 w-full items-center justify-between gap-3 rounded-lg border border-stone-200 bg-white px-3 text-left text-sm text-stone-950 outline-none',
          'cursor-pointer transition duration-200 focus:border-stone-900 focus:bg-stone-50/60 focus:ring-4 focus:ring-stone-200/70',
          'disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400',
        ].join(' ')}
        disabled={disabled}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
        {...props}
      >
        <span className={selectedItem ? 'truncate' : 'truncate text-stone-400'}>
          {selectedItem?.label ?? placeholder}
        </span>
        <ChevronDown
          className={`shrink-0 text-stone-400 transition duration-200 ${isOpen ? 'rotate-180' : ''}`}
          size={17}
        />
      </button>

      {isOpen ? (
        <div
          className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-lg border border-stone-200 bg-white shadow-[0_18px_70px_rgba(28,25,23,0.12)]"
          id={`${dropdownId}-menu`}
          role="listbox"
          tabIndex={-1}
        >
          <div className="max-h-72 overflow-y-auto p-1">
            {items.map((item) => {
              const isSelected = item.id === selectedId;

              return (
                <button
                  aria-selected={isSelected}
                  className={[
                    'flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-sm transition',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-200',
                    item.disabled
                      ? 'cursor-not-allowed text-stone-400'
                      : isSelected
                        ? 'bg-stone-950 text-white'
                        : 'cursor-pointer text-stone-700 hover:bg-stone-100 hover:text-stone-950',
                  ].join(' ')}
                  disabled={item.disabled}
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  role="option"
                  type="button"
                >
                  <span className="min-w-0 truncate">{item.label}</span>
                  {isSelected ? <Check className="shrink-0" size={16} /> : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
