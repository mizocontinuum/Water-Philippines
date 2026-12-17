import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown, X } from 'lucide-react';
import {
  STUDIO_EASE,
  dropdownMotionProps,
  studioIconTapProps,
} from '../utils/motion';

export interface SearchableSelectOption {
  value: string;
  label: string;
  group?: string;
}

interface SearchableSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SearchableSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  hasError?: boolean;
  muted?: boolean;
  ariaLabel?: string;
  minSearchLength?: number;
  minSearchMessage?: string;
  allowCustomValue?: boolean;
  searchable?: boolean;
  allowClear?: boolean;
}

export function SearchableSelect({
  id,
  value,
  onChange,
  options,
  placeholder = '-Select-',
  searchPlaceholder = '',
  hasError = false,
  muted = false,
  ariaLabel,
  minSearchLength = 0,
  minSearchMessage = 'Please enter 2 or more characters',
  allowCustomValue = false,
  searchable = true,
  allowClear = false,
}: SearchableSelectProps) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const trimmedQuery = searchable ? query.trim() : '';
  const needsMoreChars =
    searchable && minSearchLength > 0 && trimmedQuery.length < minSearchLength;

  const filteredOptions = useMemo(() => {
    if (needsMoreChars) return [];
    const q = trimmedQuery.toLowerCase();
    const matches = !q
      ? options
      : options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(q) ||
            (opt.group ? opt.group.toLowerCase().includes(q) : false)
        );
    if (
      searchable &&
      allowCustomValue &&
      trimmedQuery.length > 0 &&
      !matches.some((m) => m.label.toLowerCase() === q)
    ) {
      return [...matches, { value: trimmedQuery, label: trimmedQuery }];
    }
    return matches;
  }, [options, trimmedQuery, needsMoreChars, allowCustomValue, searchable]);

  // Group filtered options while preserving order
  const groupedSections = useMemo(() => {
    const sections: { group: string | null; items: { opt: SearchableSelectOption; flatIndex: number }[] }[] = [];
    let flatIndex = 0;

    for (const opt of filteredOptions) {
      const groupName = opt.group ?? null;
      const last = sections[sections.length - 1];
      if (!last || last.group !== groupName) {
        sections.push({ group: groupName, items: [{ opt, flatIndex }] });
      } else {
        last.items.push({ opt, flatIndex });
      }
      flatIndex += 1;
    }
    return sections;
  }, [filteredOptions]);

  useEffect(() => {
    if (!open) return;

    const selectedIdx = filteredOptions.findIndex((o) => o.value === value);
    setHighlightIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setHasNavigated(false);

    const focusTimer = searchable
      ? window.setTimeout(() => {
          searchInputRef.current?.focus();
        }, 10)
      : null;

    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    const onGlobalKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
    };

    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onGlobalKey);
    return () => {
      if (focusTimer !== null) window.clearTimeout(focusTimer);
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onGlobalKey);
    };
  }, [open, searchable]);

  // Keep highlighted option scrolled into view when navigating via keyboard
  useEffect(() => {
    if (!open || !listRef.current) return;
    const el = listRef.current.querySelector<HTMLElement>(
      `[data-option-index="${highlightIndex}"]`
    );
    el?.scrollIntoView({ block: 'nearest' });
  }, [highlightIndex, open]);

  // Track overflow downward for non-searchable menu scroll chevron
  useEffect(() => {
    if (!open || searchable) {
      setCanScrollDown(false);
      return;
    }
    const updateScrollIndicator = () => {
      const el = listRef.current;
      if (!el) return;
      setCanScrollDown(el.scrollTop + el.clientHeight < el.scrollHeight - 4);
    };
    const raf = window.requestAnimationFrame(updateScrollIndicator);
    return () => window.cancelAnimationFrame(raf);
  }, [open, searchable, filteredOptions]);

  const handleSelect = (nextVal: string) => {
    onChange(nextVal);
    setOpen(false);
    setQuery('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHasNavigated(true);
      setHighlightIndex((prev) =>
        filteredOptions.length === 0 ? 0 : (prev + 1) % filteredOptions.length
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHasNavigated(true);
      setHighlightIndex((prev) =>
        filteredOptions.length === 0
          ? 0
          : (prev - 1 + filteredOptions.length) % filteredOptions.length
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filteredOptions[highlightIndex];
      if (chosen) handleSelect(chosen.value);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      setQuery('');
    }
  };

  const displayLabel = selectedOption
    ? selectedOption.label
    : value
      ? value
      : placeholder;
  const isPlaceholder = !value;

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      className="relative mt-1.5"
    >
      <div className="relative">
        <motion.button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-label={ariaLabel}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.1, ease: STUDIO_EASE }}
          onClick={() => {
            setOpen((prev) => {
              if (prev) setQuery('');
              return !prev;
            });
          }}
          className={`flex min-h-[42px] w-full items-center justify-between gap-2 border py-2.5 pl-3.5 ${
            allowClear && value ? 'pr-12' : 'pr-3.5'
          } text-left text-sm transition-colors cursor-pointer ${
            open
              ? searchable
                ? 'rounded-t-xl rounded-b-none border-[#0B4DA2] bg-white ring-1 ring-[#0B4DA2]/20 dark:border-sky-400 dark:bg-[#0D131F] dark:ring-sky-400/20'
                : 'rounded-xl border-[#0B4DA2] bg-white ring-1 ring-[#0B4DA2]/20 dark:border-sky-400 dark:bg-[#0D131F] dark:ring-sky-400/20'
              : hasError
                ? 'rounded-xl border-rose-500 bg-slate-50/60 dark:border-rose-400 dark:bg-[#0D131F]'
                : muted
                  ? 'rounded-xl border-slate-200/95 bg-slate-100/90 hover:border-slate-300 dark:border-white/12 dark:bg-white/[0.06] dark:hover:border-white/25'
                  : 'rounded-xl border-slate-200/95 bg-slate-50/60 hover:border-slate-300 dark:border-white/12 dark:bg-[#0D131F] dark:hover:border-white/25'
          }`}
        >
          <span
            className={`min-w-0 flex-1 truncate ${
              isPlaceholder
                ? 'text-slate-500 dark:text-slate-400'
                : muted
                  ? 'font-medium text-slate-700 dark:text-slate-200'
                  : 'text-slate-900 dark:text-slate-100'
            }`}
          >
            {displayLabel}
          </span>

          {searchable ? (
            /* Solid triangle caret matching Select2 design */
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 10 6"
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.13, ease: STUDIO_EASE }}
              className={`h-2 w-2.5 shrink-0 transition-colors ${
                open
                  ? 'text-[#0B4DA2] dark:text-sky-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
              fill="currentColor"
            >
              <path d="M0 0l5 6 5-6H0z" />
            </motion.svg>
          ) : (
            <motion.span
              aria-hidden="true"
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.13, ease: STUDIO_EASE }}
              className="shrink-0"
            >
              <ChevronDown
                className={`h-4 w-4 transition-colors ${
                  open
                    ? 'text-slate-700 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              />
            </motion.span>
          )}
        </motion.button>

        {allowClear && value && (
          <span className="absolute right-7 top-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              {...studioIconTapProps(prefersReducedMotion)}
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
                setQuery('');
              }}
              aria-label={`Clear ${ariaLabel ?? 'selection'}`}
              className="flex rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </motion.button>
          </span>
        )}
      </div>

      <AnimatePresence>
        {open &&
          (searchable ? (
            <motion.div
              key="searchable-listbox"
              id={listboxId}
              role="listbox"
              {...dropdownMotionProps(prefersReducedMotion)}
              style={{ transformOrigin: 'top center' }}
              className="absolute left-0 right-0 top-full z-40 overflow-hidden rounded-b-xl border border-t-0 border-slate-200/95 bg-white/97 shadow-[0_18px_42px_-10px_rgba(15,35,85,0.2)] backdrop-blur-2xl dark:border-white/15 dark:bg-[#0B101A]/97 dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.88)]"
            >
            {/* Pinned top search box matching studio frosted design */}
            <div className="border-b border-slate-200/80 bg-slate-50/70 p-2 dark:border-white/10 dark:bg-[#090E17]/90">
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightIndex(0);
                }}
                placeholder={searchPlaceholder}
                aria-label="Filter options"
                className="w-full rounded-lg border border-slate-200/95 bg-white px-2.5 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B4DA2] focus:outline-none dark:border-white/15 dark:bg-[#0D131F] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
              />
            </div>

            <div
              ref={listRef}
              data-lenis-prevent
              className="max-h-[42dvh] sm:max-h-60 overflow-y-auto py-0.5"
            >
              {needsMoreChars ? (
                <div className="px-3 py-2 text-sm text-slate-800 dark:text-slate-300">
                  {minSearchMessage}
                </div>
              ) : groupedSections.length === 0 ? (
                <div className="px-3 py-2.5 text-sm text-slate-500 dark:text-slate-400">
                  No results found
                </div>
              ) : (
                groupedSections.map((section) => (
                  <div key={section.group ?? '__default'}>
                    {section.group && (
                      <div className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {section.group}
                      </div>
                    )}
                    {section.items.map(({ opt, flatIndex }) => {
                      const isSelected = opt.value === value;
                      const isHighlighted = flatIndex === highlightIndex;
                      const active = isHighlighted || (isSelected && highlightIndex === flatIndex);

                      return (
                        <button
                          key={`${section.group ?? ''}-${opt.value}-${flatIndex}`}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          data-option-index={flatIndex}
                          onMouseEnter={() => setHighlightIndex(flatIndex)}
                          onClick={() => handleSelect(opt.value)}
                          className={`block w-full px-3 py-2.5 sm:py-2 text-left text-sm transition-[background-color,color,transform] duration-100 active:scale-[0.985] cursor-pointer ${
                            active
                              ? 'bg-[#0B4DA2] font-medium text-white dark:bg-sky-400 dark:text-slate-950'
                              : isSelected
                                ? 'bg-sky-50 font-medium text-[#0B4DA2] dark:bg-sky-400/15 dark:text-sky-300'
                                : 'text-slate-800 hover:bg-sky-50 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.08] dark:hover:text-white'
                          }`}
                        >
                          <span className="block truncate">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
            <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          ) : (
            <motion.div
              key="default-listbox"
              id={listboxId}
              role="listbox"
              {...dropdownMotionProps(prefersReducedMotion)}
              style={{ transformOrigin: 'top center' }}
              className="absolute left-0 right-0 top-[4px] z-40 overflow-hidden rounded-xl border border-slate-200/95 bg-white/97 text-slate-900 shadow-[0_20px_48px_-12px_rgba(15,35,85,0.2)] backdrop-blur-md dark:border-white/15 dark:bg-[#0B101A]/97 dark:text-slate-100 dark:shadow-[0_22px_52px_-12px_rgba(0,0,0,0.88)]"
            >
              <span aria-hidden="true" className="studio-rim-top" />
              <div
                ref={listRef}
                data-lenis-prevent
                onScroll={() => {
                  const el = listRef.current;
                  if (el) {
                    setCanScrollDown(el.scrollTop + el.clientHeight < el.scrollHeight - 4);
                  }
                }}
                className="max-h-[48dvh] sm:max-h-80 overflow-y-auto py-1.5"
              >
                {groupedSections.map((section) => (
                  <div key={section.group ?? '__default'}>
                    {section.group && (
                      <div className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {section.group}
                      </div>
                    )}
                    {section.items.map(({ opt, flatIndex }) => {
                      const isSelected = opt.value === value;
                      const isHighlighted = hasNavigated && flatIndex === highlightIndex;

                      return (
                        <button
                          key={`${section.group ?? ''}-${opt.value}-${flatIndex}`}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          data-option-index={flatIndex}
                          onMouseEnter={() => {
                            setHasNavigated(true);
                            setHighlightIndex(flatIndex);
                          }}
                          onClick={() => handleSelect(opt.value)}
                          className={`mx-1.5 flex w-[calc(100%-0.75rem)] items-center gap-2 rounded-lg px-2.5 py-2 sm:py-1.5 text-left text-sm transition-[background-color,color,transform] duration-100 active:scale-[0.985] cursor-pointer ${
                            isHighlighted
                              ? 'bg-sky-50 text-[#0B4DA2] dark:bg-sky-400/15 dark:text-sky-300'
                              : isSelected
                                ? 'bg-slate-100/80 font-medium text-slate-950 dark:bg-white/[0.06] dark:text-white'
                                : 'text-slate-700 hover:bg-sky-50/80 hover:text-[#0B4DA2] dark:text-slate-200 dark:hover:bg-white/[0.08] dark:hover:text-white'
                          }`}
                        >
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center text-[#0B4DA2] dark:text-sky-400">
                            {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.6]" />}
                          </span>
                          <span className="min-w-0 flex-1 truncate">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              {canScrollDown && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center border-t border-slate-200/80 bg-white/95 py-0.5 text-slate-500 dark:border-white/10 dark:bg-[#0B101A]/95 dark:text-slate-400"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </div>
              )}
              <span aria-hidden="true" className="studio-rim-bottom" />
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}
