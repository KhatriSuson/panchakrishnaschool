import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { FaExpandAlt, FaCameraRetro } from 'react-icons/fa';
import buildings from '../../assets/red-buildings-households.jpg';
import studentImg from '../../assets/student.jpg';
import { useTranslation } from 'react-i18next';

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

interface ImageType {
  id: number;
  category: string;
  url: string;
  title: string;
  style: string;
}

const Gallary: React.FC = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<null | ImageType>(null);

  const categories = t('gallery.categories', { returnObjects: true }) as string[];

  // Define images with imported URLs
  const images: ImageType[] = [
    { 
      id: 1, 
      category: t('gallery.categories.4'), // Campus
      url: buildings, 
      title: t('gallery.images.mainBuilding'),
      style: 'object-top'
    },
    { 
      id: 2, 
      category: t('gallery.categories.4'), // Campus
      url: buildings, 
      title: t('gallery.images.schoolEntrance'),
      style: 'object-center'
    },
    { 
      id: 3, 
      category: t('gallery.categories.1'), // Classroom
      url: studentImg, 
      title: t('gallery.images.studentsInClassroom'),
      style: 'object-center'
    },
    { 
      id: 4, 
      category: t('gallery.categories.1'), // Classroom
      url: studentImg, 
      title: t('gallery.images.learningSession'),
      style: 'object-top'
    },
    { 
      id: 5, 
      category: t('gallery.categories.0'), // Events
      url: studentImg, 
      title: t('gallery.images.studentGathering'),
      style: 'object-center'
    },
    { 
      id: 6, 
      category: t('gallery.categories.0'), // Events
      url: studentImg, 
      title: t('gallery.images.schoolCelebration'),
      style: 'object-bottom'
    },
    { 
      id: 7, 
      category: t('gallery.categories.2'), // Sports
      url: buildings, 
      title: t('gallery.images.playgroundView'),
      style: 'object-bottom'
    },
    { 
      id: 8, 
      category: t('gallery.categories.2'), // Sports
      url: studentImg, 
      title: t('gallery.images.sportsUniform'),
      style: 'object-center'
    },
    { 
      id: 9, 
      category: t('gallery.categories.4'), // Campus
      url: buildings, 
      title: t('gallery.images.schoolGrounds'),
      style: 'object-left'
    },
  ];

  const filteredImages = filter === 'All' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <main className="min-h-screen bg-white pb-24">
      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-semibold transition"
            >
              {t('gallery.modal.close')}
            </button>
            <img 
              src={selectedImage.url} 
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent p-6 rounded-b-lg">
              <h3 className="text-2xl font-bold text-white">{selectedImage.title}</h3>
              <span className="text-sm text-white/80">{selectedImage.category}</span>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* --- HEADER --- */}
      <section className="bg-linear-to-b from-blue-50 to-white pt-32 pb-20 px-8 text-center border-b border-gray-100">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex justify-center mb-4 text-blue-600 text-4xl">
            <FaCameraRetro />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tighter">
            {t('gallery.title')}
          </h1>
          <p className="text-gray-500 font-medium">
            {t('gallery.subtitle')}
          </p>
        </motion.div>
      </section>

      {/* --- FILTER BUTTONS --- */}
      <section className="py-12 px-8">
        <div className="flex flex-wrap justify-center gap-4 max-w-7xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2 rounded-full font-semibold text-xs uppercase tracking-widest transition-all cursor-pointer ${
                filter === cat 
                ? 'bg-blue-600 text-white shadow-lg scale-105' 
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* --- MASONRY GRID --- */}
      <section className="px-8 max-w-7xl mx-auto">
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={filter}
        >
          {filteredImages.map((img) => (
            <motion.div
              key={img.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="relative group overflow-hidden rounded-xl shadow-lg aspect-square bg-gray-100 cursor-pointer"
              onClick={() => setSelectedImage(img)}
            >
              <img 
                src={img.url} 
                alt={img.title}
                className={`w-full h-full object-cover ${img.style || 'object-center'} transition-transform duration-700 group-hover:scale-110`}
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-blue-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6 text-center">
                <FaExpandAlt className="text-2xl mb-3 translate-y-4 group-hover:translate-y-0 transition-transform" />
                <h3 className="font-bold text-lg uppercase tracking-tight">{img.title}</h3>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-70">{img.category}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {filteredImages.length === 0 && (
          <div className="text-center py-20 text-gray-400 font-bold uppercase tracking-widest">
            {t('gallery.noImages')}
          </div>
        )}
      </section>

      {/* Photo Credit Note */}
      <section className="text-center text-xs text-gray-400 mt-16">
        <p>{t('gallery.credit')}</p>
      </section>
    </main>
  );
};

export default Gallary;