import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaFilePdf, FaDownload, FaArrowRight, FaExclamationTriangle, FaRegClock, FaSearch } from 'react-icons/fa';
import { GiMineralPearls } from 'react-icons/gi';
import buildings from '../../assets/red-buildings-households.jpg';
import { useTranslation } from 'react-i18next';

interface NoticeType {
  id: number;
  title: string;
  date: string;
  category: string;
  description: string;
  fileUrl: string;
  isNew: boolean;
  author: string;
}

const Notice: React.FC = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = t('notice.categories', { returnObjects: true }) as string[];

  const notices = t('notice.noticesList', { returnObjects: true }) as NoticeType[];

  const filteredNotices = notices
    .filter(notice => selectedCategory === 'All' || notice.category === selectedCategory)
    .filter(notice => 
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(t('notice.locale'), { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <main className="min-h-screen bg-white pb-24">
      {/* --- 1. HERO SECTION WITH IMAGE BACKGROUND --- */}
      <section className="relative py-24 px-8 border-b border-blue-800">
        {/* Background image with overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={buildings} 
            alt={t('notice.hero.altImage')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-blue-900/90 to-blue-800/90"></div>
        </div>

        <div className="absolute top-4 left-4 z-10">
          <div className="w-12 h-8 bg-blue-800 flex items-center justify-center text-white text-xs font-bold rounded-sm">
            {t('notice.hero.badge')}
          </div>
        </div>
        
        <motion.div 
          className="max-w-4xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
              <FaBell className="text-4xl text-white" />
            </div>
          </div>
          <span className="text-white/80 font-medium uppercase tracking-[0.3em] text-xs mb-4 block">
            {t('notice.hero.tagline')}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-none drop-shadow-lg">
            {t('notice.hero.title')}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto drop-shadow-md">
            {t('notice.hero.subtitle')}
          </p>
          <div className="w-24 h-1 bg-blue-400 mx-auto mt-8 rounded-full" />
        </motion.div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 px-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder={t('notice.search.placeholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Notices List */}
      <section className="py-16 px-8 max-w-7xl mx-auto">
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {filteredNotices.length > 0 ? (
            filteredNotices.map((notice, index) => (
              <motion.div
                key={notice.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow relative overflow-hidden"
              >
                {/* New Badge */}
                {notice.isNew && (
                  <div className="absolute top-0 right-0 bg-red-500 text-white px-4 py-1 text-xs font-bold uppercase transform rotate-45 translate-x-8 translate-y-4 shadow-lg">
                    {t('notice.newBadge')}
                  </div>
                )}

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  {/* Left Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                        {notice.category}
                      </span>
                      <span className="text-gray-400 text-sm flex items-center gap-1">
                        <FaRegClock className="text-xs" />
                        {formatDate(notice.date)}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{notice.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{notice.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{t('notice.postedBy')}: {notice.author}</span>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex lg:flex-col gap-3 items-start lg:items-stretch">
                    <button className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700 transition shadow-md whitespace-nowrap">
                      <FaFilePdf /> {t('notice.viewPdf')}
                    </button>
                    <button className="bg-white text-blue-600 px-5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 border border-blue-200 hover:bg-blue-50 transition whitespace-nowrap">
                      <FaDownload /> {t('notice.download')}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-gray-50 rounded-xl"
            >
              <FaExclamationTriangle className="text-5xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400 font-semibold text-lg">{t('notice.noNotices')}</p>
              <p className="text-gray-300">{t('notice.adjustSearch')}</p>
            </motion.div>
          )}
        </motion.div>

        {/* Load More Button (if needed) */}
        {filteredNotices.length > 0 && (
          <div className="text-center mt-12">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold flex items-center gap-2 border border-blue-200 hover:bg-blue-50 transition mx-auto">
              {t('notice.loadMore')} <FaArrowRight />
            </button>
          </div>
        )}
      </section>

      {/* Important Announcement Section */}
      <section className="py-16 px-8 bg-blue-50 border-t border-blue-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <GiMineralPearls className="text-3xl text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('notice.subscribe.title')}</h2>
          <p className="text-gray-600 mb-8">{t('notice.subscribe.description')}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder={t('notice.subscribe.emailPlaceholder')}
              className="flex-1 px-6 py-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md whitespace-nowrap">
              {t('notice.subscribe.button')}
            </button>
          </div>
          
          <p className="text-xs text-gray-400 mt-4">
            {t('notice.subscribe.footer')}
          </p>
        </div>
      </section>
    </main>
  );
};

export default Notice;