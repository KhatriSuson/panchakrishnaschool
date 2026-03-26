import { motion, type Variants } from 'framer-motion';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import studentImg from '../../assets/student.jpg';

// Optimized imports - import only needed icons
import { 
  FaFacebook, 
  FaLinkedin, 
  FaEnvelope,
  FaChalkboardTeacher,
  FaMapMarkerAlt,
  FaBookOpen,
  FaUserGraduate,
} from 'react-icons/fa';

import { FaXTwitter } from 'react-icons/fa6';

// Define teacher type
interface Teacher {
  id: number;
  name: string;
  address: string;
  subject: string;
  shortDescription: string;
  image: string;
  social: {
    facebook?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

// Static data - only images and social links (no text content)
const teachersStaticData = [
  {
    id: 1,
    image: studentImg,
    social: {
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:ram.sharma@example.com"
    }
  },
  {
    id: 2,
    image: studentImg,
    social: {
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:sita.neupane@example.com"
    }
  },
  {
    id: 3,
    image: studentImg,
    social: {
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:hari.thapa@example.com"
    }
  },
  {
    id: 4,
    image: studentImg,
    social: {
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:gita.adhikari@example.com"
    }
  },
  {
    id: 5,
    image: studentImg,
    social: {
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:krishna.bhattarai@example.com"
    }
  },
  {
    id: 6,
    image: studentImg,
    social: {
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:maya.pandey@example.com"
    }
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

const OurTeacher = () => {
  const { t } = useTranslation();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Get translated teachers data
  const translatedTeachers = t('ourTeacher.teachers', { returnObjects: true });
  
  // Merge translated text data with static data (images and social links)
  const teachers: Teacher[] = Array.isArray(translatedTeachers) && translatedTeachers.length > 0 
    ? translatedTeachers.map((teacher: any, index: number) => ({
        ...teacher,
        image: teachersStaticData[index]?.image || studentImg,
        social: teachersStaticData[index]?.social || {}
      }))
    : [];

  const handleSocialClick = (url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section with Animation */}
      <section className="relative py-24 px-8 border-b border-blue-800">
        <div className="absolute inset-0 z-0">
          <img 
            src={studentImg} 
            alt="Teachers hero background"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-linear-to-r from-blue-900/90 to-blue-800/90"></div>
        </div>

        <motion.div 
          className="max-w-4xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex justify-center mb-6"
          >
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
              <FaChalkboardTeacher className="text-5xl text-white" />
            </div>
          </motion.div>
          
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-white/80 font-medium uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            {t('ourTeacher.hero.sectionTitle')}
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-none drop-shadow-lg"
          >
            {t('ourTeacher.hero.title')}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl text-white/80 max-w-2xl mx-auto drop-shadow-md"
          >
            {t('ourTeacher.hero.description')}
          </motion.p>
          
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-24 h-1 bg-blue-400 mx-auto mt-8 rounded-full"
          />
        </motion.div>
      </section>

      {/* Teachers Grid Section */}
      <section className="py-24 px-8 bg-linear-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-4"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <FaUserGraduate className="text-3xl text-blue-600" />
              </div>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-bold text-gray-900"
            >
              {t('ourTeacher.grid.sectionTitle')}
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-500 mt-4 max-w-xl mx-auto"
            >
              {t('ourTeacher.grid.sectionDescription')}
            </motion.p>
            
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-24 h-1 bg-blue-500 mx-auto mt-6"
            />
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {teachers.map((teacher: Teacher) => (
              <motion.div
                key={teacher.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                onMouseEnter={() => setHoveredId(teacher.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                {/* Teacher Image with Lazy Loading */}
                <div className="relative overflow-hidden h-64 bg-gray-100">
                  <motion.img 
                    src={teacher.image} 
                    alt={teacher.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  
                  {/* Optimized overlay with social icons */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === teacher.id ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 bg-blue-900/80 flex items-center justify-center gap-3"
                  >
                    {teacher.social?.facebook && (
                      <motion.a
                        initial={{ scale: 0 }}
                        animate={{ scale: hoveredId === teacher.id ? 1 : 0 }}
                        transition={{ delay: 0.05, duration: 0.2 }}
                        href={teacher.social.facebook}
                        onClick={(e) => handleSocialClick(teacher.social.facebook!, e)}
                        whileHover={{ scale: 1.15 }}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200 shadow-lg"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${teacher.name}'s Facebook profile`}
                      >
                        <FaFacebook size={18} />
                      </motion.a>
                    )}
                    {teacher.social?.linkedin && (
                      <motion.a
                        initial={{ scale: 0 }}
                        animate={{ scale: hoveredId === teacher.id ? 1 : 0 }}
                        transition={{ delay: 0.1, duration: 0.2 }}
                        href={teacher.social.linkedin}
                        onClick={(e) => handleSocialClick(teacher.social.linkedin!, e)}
                        whileHover={{ scale: 1.15 }}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-700 hover:bg-blue-700 hover:text-white transition-all duration-200 shadow-lg"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${teacher.name}'s LinkedIn profile`}
                      >
                        <FaLinkedin size={18} />
                      </motion.a>
                    )}
                    {teacher.social?.twitter && (
                      <motion.a
                        initial={{ scale: 0 }}
                        animate={{ scale: hoveredId === teacher.id ? 1 : 0 }}
                        transition={{ delay: 0.15, duration: 0.2 }}
                        href={teacher.social.twitter}
                        onClick={(e) => handleSocialClick(teacher.social.twitter!, e)}
                        whileHover={{ scale: 1.15 }}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:bg-black hover:text-white transition-all duration-200 shadow-lg"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${teacher.name}'s Twitter profile`}
                      >
                        <FaXTwitter size={18} />
                      </motion.a>
                    )}
                    {teacher.social?.email && (
                      <motion.a
                        initial={{ scale: 0 }}
                        animate={{ scale: hoveredId === teacher.id ? 1 : 0 }}
                        transition={{ delay: 0.2, duration: 0.2 }}
                        href={teacher.social.email}
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.15 }}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 shadow-lg"
                        aria-label={`Send email to ${teacher.name}`}
                      >
                        <FaEnvelope size={18} />
                      </motion.a>
                    )}
                  </motion.div>
                </div>

                {/* Teacher Info */}
                <div className="p-5">
                  <motion.h3 
                    className="text-lg font-bold text-gray-900 mb-1"
                    whileHover={{ color: "#2563eb" }}
                    transition={{ duration: 0.2 }}
                  >
                    {teacher.name}
                  </motion.h3>
                  
                  <div className="flex items-center gap-2 text-blue-600 mb-2">
                    <FaBookOpen className="text-xs" />
                    <span className="font-semibold text-xs">{teacher.subject}</span>
                  </div>
                  
                  <div className="flex items-start gap-2 text-gray-500 mb-2">
                    <FaMapMarkerAlt className="text-xs mt-0.5 shrink-0" />
                    <span className="text-xs">{teacher.address}</span>
                  </div>
                  
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-3">
                    {teacher.shortDescription}
                  </p>

                  {/* Mobile social icons */}
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100 md:hidden">
                    {teacher.social?.facebook && (
                      <a 
                        href={teacher.social.facebook} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-500 hover:text-blue-600 transition"
                        aria-label={`Visit ${teacher.name}'s Facebook profile`}
                      >
                        <FaFacebook size={14} />
                      </a>
                    )}
                    {teacher.social?.linkedin && (
                      <a 
                        href={teacher.social.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-500 hover:text-blue-700 transition"
                        aria-label={`Visit ${teacher.name}'s LinkedIn profile`}
                      >
                        <FaLinkedin size={14} />
                      </a>
                    )}
                    {teacher.social?.twitter && (
                      <a 
                        href={teacher.social.twitter} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-500 hover:text-black transition"
                        aria-label={`Visit ${teacher.name}'s Twitter profile`}
                      >
                        <FaXTwitter size={14} />
                      </a>
                    )}
                    {teacher.social?.email && (
                      <a 
                        href={teacher.social.email} 
                        className="text-gray-500 hover:text-red-500 transition"
                        aria-label={`Send email to ${teacher.name}`}
                      >
                        <FaEnvelope size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default OurTeacher;