import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  dropdownMotionProps,
  fadeSwapMotionProps,
  studioIconTapProps,
  studioTapProps,
} from '../utils/motion';

interface DatePickerFieldProps {
  id: string;
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  hasError?: boolean;
  defaultViewYear?: number;
  ariaLabel?: string;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function parseIsoDate(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (
    dt.getFullYear() !== y ||
    dt.getMonth() !== m - 1 ||
    dt.getDate() !== d
  ) {
    return null;
  }
  return dt;
}

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(iso: string): string {
  const dt = parseIsoDate(iso);
  if (!dt) return '';
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  const y = dt.getFullYear();
  return `${m}/${d}/${y}`;
}

function parseUserTypedDate(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) return '';
  // Accept MM/DD/YYYY or YYYY-MM-DD
  const slashMatch = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(trimmed);
  if (slashMatch) {
    const m = Number(slashMatch[1]);
    const d = Number(slashMatch[2]);
    const y = Number(slashMatch[3]);
    const dt = new Date(y, m - 1, d);
    if (
      dt.getFullYear() === y &&
      dt.getMonth() === m - 1 &&
      dt.getDate() === d
    ) {
      return formatIsoDate(dt);
    }
    return null;
  }
  if (parseIsoDate(trimmed)) return trimmed;
  return null;
}

function getIsoWeekNumber(date: Date): number {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function DatePickerField({
  id,
  value,
  onChange,
  hasError = false,
  defaultViewYear,
  ariaLabel,
}: DatePickerFieldProps) {
  const prefersReducedMotion = useReducedMotion();
  const today = useMemo(() => new Date(), []);
  const selectedDate = useMemo(() => parseIsoDate(value), [value]);

  const [open, setOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'days' | 'months' | 'years'>('days');
  const [textInput, setTextInput] = useState(() => formatDisplayDate(value));

  const initialAnchor = selectedDate ?? new Date(defaultViewYear ?? today.getFullYear(), today.getMonth(), 1);
  const [viewYear, setViewYear] = useState(initialAnchor.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialAnchor.getMonth());
  const [yearPageStart, setYearPageStart] = useState(
    Math.floor(initialAnchor.getFullYear() / 12) * 12
  );

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setTextInput(formatDisplayDate(value));
    const parsed = parseIsoDate(value);
    if (parsed) {
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
      setYearPageStart(Math.floor(parsed.getFullYear() / 12) * 12);
    }
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setViewMode('days');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setViewMode('days');
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const calendarWeeks = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDayOfMonth.getDay(); // 0=Sun..6=Sat
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const rows: { weekNo: number; cells: (number | null)[] }[] = [];
    let currentDay = 1 - startWeekday;

    while (currentDay <= daysInMonth) {
      const cells: (number | null)[] = [];
      for (let i = 0; i < 7; i += 1) {
        if (currentDay >= 1 && currentDay <= daysInMonth) {
          cells.push(currentDay);
        } else {
          cells.push(null);
        }
        currentDay += 1;
      }
      // Thursday of this row (offset +4 from Sunday) gives exact ISO week number
      const thursdayDate = new Date(viewYear, viewMonth, currentDay - 3);
      rows.push({
        weekNo: getIsoWeekNumber(thursdayDate),
        cells,
      });
    }

    return rows;
  }, [viewYear, viewMonth]);

  const handlePrev = () => {
    if (viewMode === 'days') {
      if (viewMonth === 0) {
        setViewMonth(11);
        setViewYear((y) => y - 1);
      } else {
        setViewMonth((m) => m - 1);
      }
    } else if (viewMode === 'months') {
      setViewYear((y) => y - 1);
    } else {
      setYearPageStart((s) => s - 12);
    }
  };

  const handleNext = () => {
    if (viewMode === 'days') {
      if (viewMonth === 11) {
        setViewMonth(0);
        setViewYear((y) => y + 1);
      } else {
        setViewMonth((m) => m + 1);
      }
    } else if (viewMode === 'months') {
      setViewYear((y) => y + 1);
    } else {
      setYearPageStart((s) => s + 12);
    }
  };

  const handlePickDay = (day: number) => {
    const picked = new Date(viewYear, viewMonth, day);
    const iso = formatIsoDate(picked);
    onChange(iso);
    setTextInput(formatDisplayDate(iso));
    setOpen(false);
    setViewMode('days');
  };

  const handleTextChange = (raw: string) => {
    setTextInput(raw);
    const parsed = parseUserTypedDate(raw);
    if (parsed !== null) {
      onChange(parsed);
    }
  };

  const handleTextBlur = () => {
    const parsed = parseUserTypedDate(textInput);
    if (parsed === null) {
      setTextInput(formatDisplayDate(value));
    } else if (parsed === '') {
      onChange('');
    } else {
      setTextInput(formatDisplayDate(parsed));
    }
  };

  const isToday = (day: number) =>
    today.getFullYear() === viewYear &&
    today.getMonth() === viewMonth &&
    today.getDate() === day;

  const isSelected = (day: number) =>
    Boolean(
      selectedDate &&
        selectedDate.getFullYear() === viewYear &&
        selectedDate.getMonth() === viewMonth &&
        selectedDate.getDate() === day
    );

  return (
    <div ref={containerRef} className="relative mt-1.5">
      <div
        className={`flex overflow-hidden rounded-xl border bg-slate-50/60 transition-colors focus-within:bg-white dark:bg-[#0D131F] dark:focus-within:bg-[#101829] ${
          open
            ? 'border-[#0B4DA2] bg-white ring-1 ring-[#0B4DA2]/20 dark:border-sky-400 dark:bg-[#101829] dark:ring-sky-400/20'
            : hasError
              ? 'border-rose-500 dark:border-rose-400'
              : 'border-slate-200/95 focus-within:border-[#0B4DA2] dark:border-white/12 dark:focus-within:border-sky-400'
        }`}
      >
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={textInput}
          onChange={(e) => handleTextChange(e.target.value)}
          onBlur={handleTextBlur}
          onFocus={() => setOpen(true)}
          aria-label={ariaLabel}
          placeholder="MM/DD/YYYY"
          className="w-full bg-transparent px-3.5 py-2.5 text-sm tabular-nums text-slate-900 placeholder:text-transparent focus:outline-none dark:text-slate-100"
        />
        <motion.button
          type="button"
          {...studioTapProps(prefersReducedMotion)}
          onClick={() => {
            setOpen((prev) => !prev);
            setViewMode('days');
          }}
          aria-label={`Toggle ${ariaLabel ?? 'calendar'}`}
          aria-expanded={open}
          className="flex shrink-0 items-center justify-center border-l border-slate-200/95 bg-slate-50 px-3 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08] cursor-pointer"
        >
          <Calendar className="h-4 w-4" />
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="date-picker-popover"
            role="dialog"
            aria-label={`${ariaLabel ?? 'Date'} calendar`}
            {...dropdownMotionProps(prefersReducedMotion)}
            style={{ transformOrigin: 'top left' }}
            className="absolute left-0 top-full z-40 mt-2.5 w-[min(308px,calc(100vw-2rem))] rounded-2xl border border-slate-200/95 bg-white/98 p-3.5 shadow-[0_22px_52px_-12px_rgba(15,35,85,0.22)] backdrop-blur-md dark:border-white/15 dark:bg-[#0B101A]/98 dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.88)]"
          >
            {/* Top center pointer triangle */}
            <span
              aria-hidden="true"
              className="absolute -top-[6px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-slate-200/95 bg-white dark:border-white/15 dark:bg-[#0B101A]"
            />

            {/* Rounded Month/Year Header Bar */}
            <div className="flex items-center justify-between rounded-xl bg-slate-100/90 px-1.5 py-1.5 dark:bg-white/[0.06]">
              <motion.button
                type="button"
                {...studioIconTapProps(prefersReducedMotion)}
                onClick={handlePrev}
                aria-label="Previous"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-700 transition-colors hover:bg-white hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                {...studioTapProps(prefersReducedMotion)}
                onClick={() =>
                  setViewMode((prev) =>
                    prev === 'days'
                      ? 'months'
                      : prev === 'months'
                        ? 'years'
                        : 'days'
                  )
                }
                className="rounded-lg px-3 py-1 font-display text-[15px] font-bold tracking-tight text-slate-900 transition-colors hover:bg-white dark:text-white dark:hover:bg-white/10 cursor-pointer"
              >
                {viewMode === 'days'
                  ? `${MONTH_NAMES[viewMonth]} ${viewYear}`
                  : viewMode === 'months'
                    ? `${viewYear}`
                    : `${yearPageStart} – ${yearPageStart + 11}`}
              </motion.button>

              <motion.button
                type="button"
                {...studioIconTapProps(prefersReducedMotion)}
                onClick={handleNext}
                aria-label="Next"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-700 transition-colors hover:bg-white hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>

            {viewMode === 'days' && (
              <motion.div
                key={`days-${viewYear}-${viewMonth}`}
                {...fadeSwapMotionProps(prefersReducedMotion)}
              >
                <table className="mt-2.5 w-full border-collapse text-center text-[13px] tabular-nums">
                  <thead>
                    <tr className="bg-slate-50/95 text-[12px] font-semibold text-slate-800 dark:bg-white/[0.04] dark:text-slate-200">
                      <th className="w-8 rounded-tl-md py-2 font-semibold">#</th>
                      {WEEKDAYS.map((wd, idx) => (
                        <th
                          key={wd}
                          className={`py-2 font-semibold ${
                            idx === WEEKDAYS.length - 1 ? 'rounded-tr-md' : ''
                          }`}
                        >
                          {wd}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {calendarWeeks.map((row) => (
                      <tr key={row.weekNo}>
                        <td className="bg-slate-50/80 py-1.5 text-[12px] font-bold text-slate-700 dark:bg-white/[0.03] dark:text-slate-400">
                          {row.weekNo}
                        </td>
                        {row.cells.map((day, idx) => {
                          if (day === null) {
                            return <td key={`empty-${row.weekNo}-${idx}`} className="py-1" />;
                          }
                          const selected = isSelected(day);
                          const todayMark = isToday(day);
                          return (
                            <td key={day} className="p-0.5">
                              <button
                                type="button"
                                onClick={() => handlePickDay(day)}
                                className={`relative mx-auto flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-[13px] transition-[background-color,color,transform] duration-100 active:scale-95 cursor-pointer ${
                                  selected
                                    ? 'bg-[#0B4DA2] font-semibold text-white dark:bg-sky-400 dark:text-slate-950'
                                    : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                                }`}
                              >
                                <span>{day}</span>
                                {todayMark && !selected && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute bottom-1 left-1/2 h-[2px] w-3.5 -translate-x-1/2 rounded-full bg-rose-600 dark:bg-rose-400"
                                  />
                                )}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}

            {viewMode === 'months' && (
              <motion.div
                key={`months-${viewYear}`}
                {...fadeSwapMotionProps(prefersReducedMotion)}
                className="mt-3 grid grid-cols-3 gap-1.5"
              >
                {SHORT_MONTHS.map((mName, idx) => {
                  const active = idx === viewMonth;
                  return (
                    <button
                      key={mName}
                      type="button"
                      onClick={() => {
                        setViewMonth(idx);
                        setViewMode('days');
                      }}
                      className={`rounded-lg py-2.5 text-sm font-medium transition-[background-color,color,transform] duration-100 active:scale-95 cursor-pointer ${
                        active
                          ? 'bg-[#0B4DA2] font-semibold text-white dark:bg-sky-400 dark:text-slate-950'
                          : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                      }`}
                    >
                      {mName}
                    </button>
                  );
                })}
              </motion.div>
            )}

            {viewMode === 'years' && (
              <motion.div
                key={`years-${yearPageStart}`}
                {...fadeSwapMotionProps(prefersReducedMotion)}
                className="mt-3 grid grid-cols-3 gap-1.5"
              >
                {Array.from({ length: 12 }, (_, idx) => yearPageStart + idx).map(
                  (yr) => {
                    const active = yr === viewYear;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => {
                          setViewYear(yr);
                          setViewMode('months');
                        }}
                        className={`tabular-nums rounded-lg py-2.5 text-sm font-medium transition-[background-color,color,transform] duration-100 active:scale-95 cursor-pointer ${
                          active
                            ? 'bg-[#0B4DA2] font-semibold text-white dark:bg-sky-400 dark:text-slate-950'
                            : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                        }`}
                      >
                        {yr}
                      </button>
                    );
                  }
                )}
              </motion.div>
            )}
            <span aria-hidden="true" className="studio-rim-bottom rounded-b-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
