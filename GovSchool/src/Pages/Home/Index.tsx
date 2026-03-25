import { motion, type Variants, AnimatePresence } from 'framer-motion';
import { 
  FaGraduationCap, 
  FaBook, 
  FaSchool, 
  FaArrowRight, 
  FaCheckCircle,
  FaShieldAlt,
  FaBookOpen,
  FaRunning,
  FaTimes
} from 'react-icons/fa';
import studentImg from '../../assets/student.jpg';
import buildings from '../../assets/red-buildings-households.jpg';
import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface LevelCardFeatures {
  primary: {
    title: string;
    features: string[];
  };
  lowerSecondary: {
    title: string;
    features: string[];
  };
  secondary: {
    title: string;
    features: string[];
  };
}

interface Feature {
  title: string;
  icon: string;
}

interface Event {
  title: string;
  date: string;
  badge: string;
}

interface AboutFeatures {
  features: Feature[];
}

// 1. Type-safe Animation Variants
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
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  },
};

// Popup Notice Component with i18n
const PopupNotice = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { t } = useTranslation();
  const notice = {
    title: t('home.popupNotice.title'),
    date: t('home.popupNotice.date'),
    content: t('home.popupNotice.content'),
    image: buildings,
    details: t('home.popupNotice.details', { returnObjects: true }) as string[],
    badge: t('home.popupNotice.badge'),
    detailsTitle: t('home.popupNotice.detailsTitle')
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-3xl"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden relative mx-4">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-school-blue hover:text-white transition-colors shadow-md"
              >
                <FaTimes className="text-sm" />
              </button>

              <div className="relative h-56 md:h-72">
                <img 
                  src={notice.image} 
                  alt={notice.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="bg-school-blue text-white text-xs font-semibold px-3 py-1 rounded-full inline-block mb-2">
                    {notice.badge}
                  </span>
                  <h3 className="text-white text-2xl md:text-3xl font-bold">{notice.title}</h3>
                  <p className="text-white/80 text-sm mt-1">{notice.date}</p>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <p className="text-gray-600 text-lg mb-4">{notice.content}</p>
                
                <div className="bg-blue-50 p-4 rounded-xl mb-6">
                  <h4 className="font-semibold text-school-blue mb-2">{notice.detailsTitle}</h4>
                  <ul className="space-y-2">
                    {notice.details.map((detail: string, idx: number) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                        <span className="text-school-blue font-bold">•</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4">
                  <NavLink to="/admissions" onClick={onClose}>
                    <button className="bg-school-blue text-white px-6 py-3 rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-blue-800 transition-colors">
                      {t('home.popupNotice.applyButton')} <FaArrowRight />
                    </button>
                  </NavLink>
                  <button
                    onClick={onClose}
                    className="px-6 py-3 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    {t('home.popupNotice.closeButton')}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Index = () => {
  const { t } = useTranslation();
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Get level cards data from translations with proper typing
  const levelCardsData = t('home.levelCards', { returnObjects: true }) as LevelCardFeatures;
  
  const levelCards = [
    { 
      title: levelCardsData.primary.title, 
      icon: <FaBook />, 
      color: 'border-school-blue',
      features: levelCardsData.primary.features
    },
    { 
      title: levelCardsData.lowerSecondary.title, 
      icon: <FaSchool />, 
      color: 'border-school-blue',
      features: levelCardsData.lowerSecondary.features
    },
    { 
      title: levelCardsData.secondary.title, 
      icon: <FaGraduationCap />, 
      color: 'border-school-blue',
      features: levelCardsData.secondary.features
    },
  ];

  // Get features data from translations with proper typing
  const aboutData = t('home.about', { returnObjects: true }) as AboutFeatures;
  const features = aboutData.features;

  // Get events data from translations with proper typing
  const events = t('home.news.events', { returnObjects: true }) as Event[];

  return (
    <main className="overflow-hidden bg-white">
      <PopupNotice isOpen={showPopup} onClose={() => setShowPopup(false)} />

      {/* HERO SECTION */}
      <section className="relative h-[85vh] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={studentImg}
            className="w-full h-full object-cover brightness-[0.45]"
            alt="Students in classroom"
          />
        </div>
        
        <motion.div 
          className="relative z-10 text-center px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-4xl md:text-7xl font-bold mb-6 tracking-tight leading-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {t('home.hero.title')} <br /> {t('home.hero.titleHighlight')}
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('home.hero.description')}
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <button 
              className="bg-school-blue px-10 py-4 rounded-md font-semibold text-lg shadow-lg hover:bg-blue-900 transition-all hover:scale-105 cursor-pointer flex items-center gap-2"
              onClick={() => setShowPopup(true)}
            >
              {t('home.hero.admissionButton')} <FaArrowRight />
            </button>
            <NavLink to="/academic-programmes">
              <button 
                className="bg-white text-school-blue px-10 py-4 rounded-md font-semibold text-lg shadow-lg hover:bg-gray-100 transition-all hover:scale-105 cursor-pointer"
              >
                {t('home.hero.academicButton')}
              </button>
            </NavLink>
          </motion.div>
        </motion.div>

        {/* FLOATING LEVEL CARDS */}
        <motion.div 
          className="absolute -bottom-40 left-0 right-0 hidden lg:flex justify-center gap-8 px-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {levelCards.map((level, i) => (
            <motion.div 
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.2 }}
              className={`bg-white pt-8 rounded-lg shadow-xl border-b-4 ${level.color} w-72 text-center group hover:shadow-2xl transition-shadow`}
            >
              <div className="text-school-blue text-4xl mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {level.icon}
              </div>
              <h3 className="text-gray-900 font-bold text-xl mb-3">{level.title}</h3>
              <div className='w-full bg-blue-900 p-6 text-white'>
                <ul className="text-left space-y-2 text-sm">
                  {level.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <FaCheckCircle className="text-white text-sm shrink-0" /> 
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="relative pt-56 pb-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[55%] bg-white -z-20" />
        <div className="absolute bottom-0 left-0 w-full h-[45%] bg-[#eff6ff] -z-20" />

        <div className="max-w-7xl mx-auto px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-school-blue text-4xl font-bold mb-12 uppercase tracking-tight"
          >
            {t('home.about.title')}
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <div className="relative group overflow-hidden rounded-lg shadow-2xl">
                <img 
                  src={buildings} 
                  className="w-full aspect-4/3 object-cover transition-transform duration-500 group-hover:scale-105" 
                  alt="School Campus"
                />
              </div>
              
              <NavLink to='/about'>
                <div className="mt-8 bg-school-blue text-white w-fit px-10 py-3.5 rounded-lg flex items-center gap-4 text-xs font-semibold shadow-lg hover:bg-blue-800 transition-all hover:translate-x-1 cursor-pointer uppercase tracking-wider">
                  {t('home.about.readMore')} <FaArrowRight />
                </div>
              </NavLink>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <h3 className="text-school-blue text-2xl font-bold mb-4 leading-tight uppercase tracking-tight">
                {t('home.about.subtitle')}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {t('home.about.description1')}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-10">
                {t('home.about.description2')}
              </p>

              <div className="grid grid-cols-2 gap-4">
                {features.map((feat: Feature, i: number) => {
                  const IconComponent = () => {
                    switch (feat.icon) {
                      case 'FaGraduationCap': return <FaGraduationCap />;
                      case 'FaShieldAlt': return <FaShieldAlt />;
                      case 'FaBookOpen': return <FaBookOpen />;
                      case 'FaRunning': return <FaRunning />;
                      default: return <FaGraduationCap />;
                    }
                  };
                  
                  return (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="bg-[#eff6ff] border border-blue-100 p-4 rounded-lg flex items-center gap-3 hover:shadow-md transition-shadow"
                    >
                      <div className="text-school-blue text-2xl shrink-0">
                        <IconComponent />
                      </div>
                      <span className="text-school-blue text-[10px] font-semibold leading-tight uppercase tracking-tight">
                        {feat.title}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LATEST NEWS SECTION */}
      <section className="bg-[#eff6ff]/50 py-24 px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-school-blue uppercase tracking-tighter">{t('home.news.title')}</h2>
          <div className="w-24 h-1 bg-school-blue mx-auto mt-4 rounded-full" />
        </motion.div>
        
        <motion.div 
          className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {events.map((item: Event, index: number) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div 
                style={{ 
                    backgroundImage: `url(${studentImg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center' 
                }}
                className="h-56 bg-gray-100 relative overflow-hidden"
              >
                 <div className="absolute top-4 left-4 bg-school-blue text-white text-[10px] font-semibold px-3 py-1 rounded-full uppercase">
                   {item.badge}
                 </div>
              </div>
              <div className="p-6">
                <p className="text-gray-500 text-xs font-semibold mb-2">{item.date}</p>
                <h3 className="font-bold text-lg mb-4 text-school-blue leading-tight">
                  {item.title}
                </h3>
                <button className="bg-school-blue text-white px-5 py-2 rounded-lg flex items-center gap-2 text-xs font-semibold hover:bg-blue-800 transition-colors">
                  {t('home.news.readMore')} <FaArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PRINCIPAL MESSAGE */}
      <section className="py-24 px-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="w-64 shrink-0 text-center"
        >
          <div className="relative">
            <img 
              src={studentImg}
              className="w-full aspect-square object-cover rounded-full border-4 border-gray-100 shadow-xl mb-4"
              alt="School Principal"
            />
          </div>
          <h4 className="text-lg font-bold text-school-blue uppercase tracking-tight">{t('home.principal.name')}</h4>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{t('home.principal.designation')}</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <span className="text-8xl leading-none text-gray-200 absolute -top-8 -left-6 -z-10 font-serif">“</span>
          <h2 className="text-2xl font-bold text-school-blue mb-4 uppercase tracking-tight">{t('home.principal.title')}</h2>
          <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
            <p>
              {t('home.principal.message1')}
            </p>
            <p>
              {t('home.principal.message2')}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100">
            <p className="text-sm font-semibold text-gray-900 uppercase">{t('home.principal.regards')}</p>
            <p className="text-sm font-bold text-school-blue">{t('home.principal.name')}</p>
            <p className="text-xs text-gray-500 font-semibold">{t('home.principal.designation')}</p>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default Index;