import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExchangeAlt, FaCalendarAlt } from 'react-icons/fa';
import NepaliDate from 'nepali-date-converter';

const BS_MONTHS = [
  'Baisakh','Jestha','Ashadh','Shrawan',
  'Bhadra','Ashwin','Kartik','Mangsir',
  'Poush','Magh','Falgun','Chaitra'
];

export default function BSADConverterWidget() {
  const [dir, setDir] = useState<'BS_TO_AD' | 'AD_TO_BS'>('BS_TO_AD');
  const [bsY, setBsY] = useState('');
  const [bsM, setBsM] = useState('');
  const [bsD, setBsD] = useState('');
  const [adDate, setAdDate] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const years = Array.from({ length: 91 }, (_, i) => 2000 + i);
  const days = Array.from({ length: 32 }, (_, i) => i + 1);

  const convert = () => {
    setError(''); setResult('');
    try {
      if (dir === 'BS_TO_AD') {
        if (!bsY || !bsM || !bsD) { setError('Please fill all BS fields.'); return; }
        const nd = new NepaliDate(+bsY, +bsM - 1, +bsD);
        const ad = nd.toJsDate();
        const weekday = ad.toLocaleDateString('en-US', { weekday: 'long' });
        const formatted = `${ad.getFullYear()}-${String(ad.getMonth()+1).padStart(2,'0')}-${String(ad.getDate()).padStart(2,'0')}`;
        setResult(`${formatted}  (${weekday})`);
      } else {
        if (!adDate) { setError('Please select an AD date.'); return; }
        const nd = new NepaliDate(new Date(adDate));
        setResult(`${nd.getYear()} ${BS_MONTHS[nd.getMonth()]} ${nd.getDate()}`);
      }
    } catch {
      setError('Invalid date. Please check your input.');
    }
  };

  const swap = () => {
    setDir(p => p === 'BS_TO_AD' ? 'AD_TO_BS' : 'BS_TO_AD');
    setResult(''); setError('');
  };

  return (
    <section className="py-16 px-8 bg-linear-to-br from-blue-50 to-indigo-50">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <FaCalendarAlt /> Date Converter
          </div>
          <h2 className="text-2xl font-bold text-gray-900">BS ↔ AD Converter</h2>
          <p className="text-gray-500 text-sm mt-1">Convert between Bikram Sambat and Anno Domini</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className={`text-sm font-bold px-3 py-1 rounded-full transition ${dir === 'BS_TO_AD' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'}`}>BS → AD</span>
            <button type="button" onClick={swap}
              className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center hover:bg-blue-200 transition">
              <FaExchangeAlt />
            </button>
            <span className={`text-sm font-bold px-3 py-1 rounded-full transition ${dir === 'AD_TO_BS' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'}`}>AD → BS</span>
          </div>

          <AnimatePresence mode="wait">
            {dir === 'BS_TO_AD' ? (
              <motion.div key="bs" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">Enter BS Date</p>
                <div className="grid grid-cols-3 gap-3">
                  <select value={bsY} onChange={e => { setBsY(e.target.value); setBsD(''); setResult(''); }}
                    className="px-2 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Year</option>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                  <select value={bsM} onChange={e => { setBsM(e.target.value); setBsD(''); setResult(''); }}
                    disabled={!bsY}
                    className="px-2 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
                    <option value="">Month</option>
                    {BS_MONTHS.map((n, i) => <option key={i+1} value={i+1}>{i+1} – {n}</option>)}
                  </select>
                  <select value={bsD} onChange={e => { setBsD(e.target.value); setResult(''); }}
                    disabled={!bsM}
                    className="px-2 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
                    <option value="">Day</option>
                    {days.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </motion.div>
            ) : (
              <motion.div key="ad" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-3">Enter AD Date</p>
                <input type="date" value={adDate}
                  onChange={e => { setAdDate(e.target.value); setResult(''); }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </motion.div>
            )}
          </AnimatePresence>

          <button type="button" onClick={convert}
            className="w-full mt-5 bg-blue-600 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition flex items-center justify-center gap-2">
            <FaExchangeAlt /> Convert
          </button>

          <AnimatePresence>
            {(result || error) && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`mt-4 p-4 rounded-xl text-center text-sm font-semibold ${error ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                {error ? `⚠️ ${error}` : `✅ ${dir === 'BS_TO_AD' ? 'AD: ' : 'BS: '}${result}`}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}