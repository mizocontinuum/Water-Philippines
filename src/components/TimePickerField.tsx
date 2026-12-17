import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Clock, X } from 'lucide-react';
import {
  dropdownMotionProps,
  studioIconTapProps,
} from '../utils/motion';

interface TimePickerFieldProps {
  id: string;
  value: string; // 24h "HH:MM" or ""
  onChange: (value: string) => void;
  ariaLabel?: string;
}

const HOURS_12 = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, '0')
);
const MINUTES_60 = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, '0')
);
const PERIODS: ('AM' | 'PM')[] = ['AM', 'PM'];

function parse24h(val: string): {
  hour12: string;
  minute: string;
  period: 'AM' | 'PM';
} | null {
  const m = /^(\d{2}):(\d{2})$/.exec(val.trim());
  if (!m) return null;
  const h24 = Number(m[1]);
  const min = Number(m[2]);
  if (h24 < 0 || h24 > 23 || min < 0 || min > 59) return null;
  const period: 'AM' | 'PM' = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return {
    hour12: String(h12).padStart(2, '0'),
    minute: String(min).padStart(2, '0'),
    period,
  };
}

function to24h(hour12: string, minute: string, period: 'AM' | 'PM'): string {
  let h = Number.parseInt(hour12, 10);
  if (period === 'AM') {
    if (h === 12) h = 0;
  } else if (h !== 12) {
    h += 12;
  }
  return `${String(h).padStart(2, '0')}:${minute}`;
}

export function TimePickerField({
  id,
  value,
  onChange,
  ariaLabel = 'Best Time to Call',
}: TimePickerFieldProps) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hourListRef = useRef<HTMLDivElement | null>(null);
  const minuteListRef = useRef<HTMLDivElement | null>(null);

  const parsed = useMemo(() => parse24h(value), [value]);

  const activeHour = parsed?.hour12 ?? '09';
  const activeMinute = parsed?.minute ?? '00';
  const activePeriod = parsed?.period ?? 'AM';

  const displayText = parsed
    ? `${parsed.hour12}:${parsed.minute} ${parsed.period}`
    : '';

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      const hEl = hourListRef.current?.querySelector<HTMLElement>(
        `[data-hour="${activeHour}"]`
      );
      const mEl = minuteListRef.current?.querySelector<HTMLElement>(
        `[data-minute="${activeMinute}"]`
      );
      hEl?.scrollIntoView({ block: 'center' });
      mEl?.scrollIntoView({ block: 'center' });
    }, 10);

    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const commitParts = (
    nextHour: string,
    nextMinute: string,
    nextPeriod: 'AM' | 'PM'
  ) => {
    onChange(to24h(nextHour, nextMinute, nextPeriod));
  };

  return (
    <div ref={containerRef} className="relative mt-1.5">
      <div
        className={`relative flex items-center rounded-xl border bg-slate-50/60 transition-colors focus-within:bg-white dark:bg-[#0D131F] dark:focus-within:bg-[#101829] ${
          open
            ? 'border-[#0B4DA2] bg-white ring-1 ring-[#0B4DA2]/20 dark:border-sky-400 dark:bg-[#101829] dark:ring-sky-400/20'
            : 'border-slate-200/95 focus-within:border-[#0B4DA2] dark:border-white/12 dark:focus-within:border-sky-400'
        }`}
      >
        <input
          id={id}
          type="text"
          readOnly
          value={displayText}
          placeholder="--:-- --"
          aria-label={ariaLabel}
          onClick={() => setOpen((prev) => !prev)}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' || e.key === 'Delete') {
              e.preventDefault();
              onChange('');
            } else if (e.key === ' ' || e.key === 'ArrowDown') {
              e.preventDefault();
              setOpen(true);
            }
          }}
          className="w-full cursor-pointer bg-transparent px-3.5 py-2.5 pr-16 text-sm tabular-nums text-slate-900 placeholder:text-slate-700 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-300"
        />

        {value && (
          <span className="absolute right-9 top-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              {...studioIconTapProps(prefersReducedMotion)}
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
              }}
              aria-label="Clear time"
              className="flex rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </motion.button>
          </span>
        )}

        <span className="absolute right-2 top-1/2 -translate-y-1/2">
          <motion.button
            type="button"
            {...studioIconTapProps(prefersReducedMotion)}
            onClick={() => setOpen((prev) => !prev)}
            aria-label={`Toggle ${ariaLabel} picker`}
            aria-expanded={open}
            className="flex rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
          >
            <Clock className="h-4 w-4" />
          </motion.button>
        </span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="time-picker-popover"
            role="dialog"
            aria-label={`${ariaLabel} selector`}
            {...dropdownMotionProps(prefersReducedMotion)}
            style={{ transformOrigin: 'top left' }}
            className="absolute left-0 top-full z-40 mt-1.5 grid w-[min(224px,calc(100vw-2rem))] grid-cols-3 divide-x divide-slate-100 overflow-hidden rounded-xl border border-slate-200/95 bg-white/98 p-1.5 shadow-[0_22px_52px_-12px_rgba(15,35,85,0.22)] backdrop-blur-md dark:divide-white/10 dark:border-white/15 dark:bg-[#0B101A]/98 dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.88)]"
          >
            <span aria-hidden="true" className="studio-rim-top" />
            {/* Hours column */}
            <div
              ref={hourListRef}
              data-lenis-prevent
              className="no-scrollbar h-[238px] overflow-y-auto px-0.5 py-0.5"
            >
              {HOURS_12.map((h) => {
                const selected = parsed ? activeHour === h : false;
                return (
                  <button
                    key={h}
                    type="button"
                    data-hour={h}
                    onClick={() => commitParts(h, activeMinute, activePeriod)}
                    className={`flex h-[40px] sm:h-[34px] w-full items-center justify-center rounded-lg text-[13px] tabular-nums transition-[background-color,color,transform] duration-100 active:scale-95 cursor-pointer ${
                      selected
                        ? 'bg-[#0B4DA2] font-semibold text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                    }`}
                  >
                    {h}
                  </button>
                );
              })}
            </div>

            {/* Minutes column */}
            <div
              ref={minuteListRef}
              data-lenis-prevent
              className="no-scrollbar h-[238px] overflow-y-auto px-0.5 py-0.5"
            >
              {MINUTES_60.map((m) => {
                const selected = parsed ? activeMinute === m : false;
                return (
                  <button
                    key={m}
                    type="button"
                    data-minute={m}
                    onClick={() => commitParts(activeHour, m, activePeriod)}
                    className={`flex h-[40px] sm:h-[34px] w-full items-center justify-center rounded-lg text-[13px] tabular-nums transition-[background-color,color,transform] duration-100 active:scale-95 cursor-pointer ${
                      selected
                        ? 'bg-[#0B4DA2] font-semibold text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>

            {/* AM / PM column */}
            <div className="h-[238px] px-0.5 py-0.5">
              {PERIODS.map((p) => {
                const selected = parsed ? activePeriod === p : false;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => commitParts(activeHour, activeMinute, p)}
                    className={`flex h-[40px] sm:h-[34px] w-full items-center justify-center rounded-lg text-[13px] font-medium transition-[background-color,color,transform] duration-100 active:scale-95 cursor-pointer ${
                      selected
                        ? 'bg-[#0B4DA2] font-semibold text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
