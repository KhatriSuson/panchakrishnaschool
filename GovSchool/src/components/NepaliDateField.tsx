import { useState, useEffect, useRef } from 'react';
import { FaCalendarAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import NepaliDate from 'nepali-date-converter';

interface Props {
  label: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  required?: boolean;
}

const BS_MONTHS_NP = [
  'बैशाख', 'जेठ', 'असार', 'साउन',
  'भदौ', 'असोज', 'कार्तिक', 'मंसिर',
  'पुष', 'माघ', 'फागुन', 'चैत'
];

// Sun=आ, Mon=सो, Tue=मं, Wed=बु, Thu=बि, Fri=शु, Sat=श
const DAYS_NP = ['आ', 'सो', 'मं', 'बु', 'बि', 'शु', 'श'];

const toNepaliNum = (n: number | string): string => {
  const nepaliDigits = ['०','१','२','३','४','५','६','७','८','९'];
  return String(n).split('').map(c => /[0-9]/.test(c) ? nepaliDigits[+c] : c).join('');
};

const getDaysInBSMonth = (year: number, month: number): number => {
  for (let d = 32; d >= 28; d--) {
    try { new NepaliDate(year, month - 1, d); return d; } catch {}
  }
  return 30;
};

const getBSMonthStartDay = (year: number, month: number): number => {
  try {
    const nd = new NepaliDate(year, month - 1, 1);
    return nd.toJsDate().getDay();
  } catch { return 0; }
};

export default function NepaliDateField({ label, name, value, onChange, required }: Props) {
  const [bsY, setBsY] = useState(2081);
  const [bsM, setBsM] = useState(1);
  const [bsD, setBsD] = useState<number | null>(null);
  const [lastChanged, setLastChanged] = useState<'AD' | 'BS'>('AD');
  const [showBSCal, setShowBSCal] = useState(false);
  const calRef = useRef<HTMLDivElement>(null);

  // Close calendar on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (calRef.current && !calRef.current.contains(e.target as Node)) {
        setShowBSCal(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // AD → BS sync
  useEffect(() => {
    if (lastChanged !== 'AD' || !value) return;
    try {
      const nd = new NepaliDate(new Date(value));
      setBsY(nd.getYear());
      setBsM(nd.getMonth() + 1);
      setBsD(nd.getDate());
    } catch {
      setBsD(null);
    }
  }, [value, lastChanged]);

  // BS → AD sync
  useEffect(() => {
    if (lastChanged !== 'BS' || !bsD) return;
    try {
      const nd = new NepaliDate(bsY, bsM - 1, bsD);
      const ad = nd.toJsDate();
      const formatted = `${ad.getFullYear()}-${String(ad.getMonth() + 1).padStart(2, '0')}-${String(ad.getDate()).padStart(2, '0')}`;
      onChange(name, formatted);
    } catch {}
  }, [bsY, bsM, bsD, lastChanged]);

  const handleADChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLastChanged('AD');
    onChange(name, e.target.value);
  };

  const handleDayClick = (day: number) => {
    setLastChanged('BS');
    setBsD(day);
    setShowBSCal(false);
  };

  const prevMonth = () => {
    if (bsM === 1) { setBsY(y => y - 1); setBsM(12); }
    else setBsM(m => m - 1);
    setBsD(null);
  };

  const nextMonth = () => {
    if (bsM === 12) { setBsY(y => y + 1); setBsM(1); }
    else setBsM(m => m + 1);
    setBsD(null);
  };

  const totalDays = getDaysInBSMonth(bsY, bsM);
  const startDay = getBSMonthStartDay(bsY, bsM);
  const today = new NepaliDate(new Date());

  const bsDisplayValue = bsD
    ? `${toNepaliNum(bsY)} ${BS_MONTHS_NP[bsM - 1]} ${toNepaliNum(bsD)}`
    : '';

  return (
    <div className="md:col-span-2">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="grid grid-cols-2 gap-4">

        {/* AD Input */}
        <div className="border border-gray-300 rounded-lg p-3 bg-white">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2 flex items-center gap-1">
            <FaCalendarAlt className="text-[10px]" /> AD (Anno Domini)
          </p>
          <input
            type="date"
            name={name}
            value={value}
            onChange={handleADChange}
            required={required}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        {/* BS Calendar Input */}
        <div className="border border-green-300 rounded-lg p-3 bg-green-50 relative" ref={calRef}>
          <p className="text-xs font-semibold text-green-700 mb-2 flex items-center gap-1">
            <FaCalendarAlt className="text-[10px]" /> बि.सं. (विक्रम सम्वत)
          </p>

          {/* Trigger button */}
          <button
            type="button"
            onClick={() => setShowBSCal(v => !v)}
            className="w-full flex items-center justify-between px-3 py-2 bg-white border border-green-200 rounded-lg text-sm hover:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          >
            <span className={bsDisplayValue ? 'text-gray-800' : 'text-gray-400'}>
              {bsDisplayValue || 'मिति छान्नुहोस्'}
            </span>
            <FaCalendarAlt className="text-green-500 text-xs" />
          </button>

          {/* Calendar Popup */}
          {showBSCal && (
            <div className="absolute left-0 top-full mt-1 z-50 bg-white border border-green-200 rounded-xl shadow-xl w-72 p-3">

              {/* Header: prev / month+year / next */}
              <div className="flex items-center justify-between mb-3">
                <button
                  type="button"
                  onClick={prevMonth}
                  className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-green-100 text-green-700 transition"
                >
                  <FaChevronLeft className="text-xs" />
                </button>

                <div className="flex items-center gap-2">
                  {/* Month select */}
                  <select
                    value={bsM}
                    onChange={e => { setBsM(+e.target.value); setBsD(null); }}
                    className="text-sm font-bold text-green-800 bg-green-50 border border-green-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-green-400 cursor-pointer"
                  >
                    {BS_MONTHS_NP.map((m, i) => (
                      <option key={i + 1} value={i + 1}>{m}</option>
                    ))}
                  </select>

                  {/* Year select */}
                  <select
                    value={bsY}
                    onChange={e => { setBsY(+e.target.value); setBsD(null); }}
                    className="text-sm font-bold text-green-800 bg-green-50 border border-green-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-green-400 cursor-pointer"
                  >
                    {Array.from({ length: 91 }, (_, i) => 2000 + i).map(y => (
                      <option key={y} value={y}>{toNepaliNum(y)}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={nextMonth}
                  className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-green-100 text-green-700 transition"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </div>

              {/* Day headers — Saturday (index 6) is red */}
              <div className="grid grid-cols-7 mb-1">
                {DAYS_NP.map((d, i) => (
                  <div
                    key={i}
                    className={`text-center text-xs font-bold py-1 ${
                      i === 6 ? 'text-red-500' : 'text-gray-500'
                    }`}
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Day grid */}
              <div className="grid grid-cols-7 gap-y-1">
                {/* Empty cells for offset */}
                {Array.from({ length: startDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}

                {/* Day cells */}
                {Array.from({ length: totalDays }, (_, i) => i + 1).map(day => {
                  const isSelected = bsD === day;
                  const isToday =
                    today.getYear() === bsY &&
                    today.getMonth() + 1 === bsM &&
                    today.getDate() === day;

                  // 0=Sun, 6=Sat — Saturday is red in Nepal
                  const dayOfWeek = (startDay + day - 1) % 7;
                  const isSaturday = dayOfWeek === 6;

                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleDayClick(day)}
                      className={`
                        relative h-8 w-full flex items-center justify-center rounded-full text-xs font-medium transition
                        ${isSelected
                          ? 'bg-green-600 text-white font-bold shadow'
                          : isToday
                          ? 'border-2 border-green-500 text-green-700 font-bold'
                          : isSaturday
                          ? 'text-red-500 hover:bg-red-50'
                          : 'text-gray-700 hover:bg-green-100'
                        }
                      `}
                    >
                      {toNepaliNum(day)}
                      {isToday && !isSelected && (
                        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-green-500 rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}