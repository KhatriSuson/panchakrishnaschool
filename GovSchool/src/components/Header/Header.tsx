import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { FaUserGraduate, FaChalkboardTeacher, FaArrowRight, FaLock, FaBars, FaTimes } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { name: t('header.home'), path: '/' },
    { name: t('header.about'), path: '/about' },
    { name: t('header.academicProgrammes'), path: '/academic-programmes' },
    { name: t('header.notice'), path: '/notice' },
    { name: t('header.gallery'), path: '/gallery' },
    { name: t('header.admission'), path: '/admissions' },
    { name: t('header.ourTeacher'), path: '/our-teacher' },
  ];

  // Change language function
  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLoginOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node) && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Animation variants
  const headerVariants: Variants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
        duration: 0.6
      }
    }
  };

  const logoVariants: Variants = {
    hidden: { x: -50, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { 
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: 0.2
      }
    }
  };

  const navContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const navItemVariants: Variants = {
    hidden: { y: -20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: "spring" as const,
        stiffness: 200,
        damping: 20
      }
    }
  };

  const actionsVariants: Variants = {
    hidden: { x: 50, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { 
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: 0.4
      }
    }
  };

  const buttonVariants: Variants = {
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
      transition: { 
        type: "spring" as const, 
        stiffness: 400, 
        damping: 10 
      }
    },
    tap: { scale: 0.95 }
  };

  const mobileMenuVariants: Variants = {
    hidden: { x: '100%' },
    visible: { 
      x: 0,
      transition: { 
        type: "spring" as const,
        stiffness: 300,
        damping: 30
      }
    },
    exit: { 
      x: '100%',
      transition: { 
        type: "spring" as const,
        stiffness: 300,
        damping: 30
      }
    }
  };

  const mobileNavItemVariants: Variants = {
    hidden: { x: -50, opacity: 0 },
    visible: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        type: "spring" as const,
        stiffness: 200,
        damping: 20
      }
    })
  };

  return (
    <>
      <motion.header 
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-8 py-4 shadow-sm font-sans"
      >
        {/* Logo Section */}
        <motion.div 
          variants={logoVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col cursor-pointer"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring" as const, stiffness: 400, damping: 10 }}
        >
          <h1 className="text-school-blue text-xl sm:text-2xl font-bold leading-tight tracking-tight">
            {t('header.logo')}
          </h1>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.nav 
          variants={navContainerVariants}
          initial="hidden"
          animate="visible"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {navItems.map((item) => (
            <motion.div
              key={item.name}
              variants={navItemVariants}
              whileHover={{ y: -2 }}
              transition={{ type: "spring" as const, stiffness: 400, damping: 10 }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `relative pb-1 text-sm font-bold transition-colors duration-200 ${
                    isActive ? 'text-school-blue' : 'text-gray-600 hover:text-school-blue'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="underline"
                        className="absolute right-0 bottom-0 left-0 h-0.75 bg-school-blue"
                        transition={{ type: 'spring' as const, stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </motion.nav>

        {/* Right Side Actions */}
        <motion.div 
          variants={actionsVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3 sm:gap-5"
        >
          {/* Login Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              onClick={() => setIsLoginOpen(!isLoginOpen)}
              className="bg-school-blue rounded px-4 sm:px-6 py-2 text-xs sm:text-sm font-bold text-white shadow-sm cursor-pointer flex items-center gap-2"
            >
              <motion.div
                animate={{ rotate: isLoginOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <FaLock className="text-xs" />
              </motion.div>
              <span className="hidden sm:inline">{t('header.login')}</span>
              <span className="sm:hidden">{t('header.login')}</span>
            </motion.button>

            <AnimatePresence>
              {isLoginOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2, type: "spring" as const, stiffness: 300, damping: 25 }}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
                >
                  {/* Student Login Option */}
                  <NavLink to="/student-login">
                    <motion.div
                      whileHover={{ 
                        backgroundColor: '#f0f9ff',
                        x: 5,
                        transition: { duration: 0.2 }
                      }}
                      className="flex items-center gap-4 p-4 cursor-pointer border-b border-gray-100 group"
                      onClick={() => setIsLoginOpen(false)}
                    >
                      <motion.div 
                        className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-school-blue group-hover:bg-school-blue group-hover:text-white transition-all"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring" as const, stiffness: 400 }}
                      >
                        <FaUserGraduate />
                      </motion.div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{t('header.studentLogin')}</h4>
                        <p className="text-xs text-gray-500">{t('header.studentLoginDesc')}</p>
                      </div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring" as const, stiffness: 400 }}
                      >
                        <FaArrowRight className="text-gray-400 group-hover:text-school-blue" />
                      </motion.div>
                    </motion.div>
                  </NavLink>

                  {/* Teacher Login Option */}
                  <NavLink to="/teacher-login">
                    <motion.div
                      whileHover={{ 
                        backgroundColor: '#f0f9ff',
                        x: 5,
                        transition: { duration: 0.2 }
                      }}
                      className="flex items-center gap-4 p-4 cursor-pointer group"
                      onClick={() => setIsLoginOpen(false)}
                    >
                      <motion.div 
                        className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 group-hover:bg-school-blue group-hover:text-white transition-all"
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        transition={{ type: "spring" as const, stiffness: 400 }}
                      >
                        <FaChalkboardTeacher />
                      </motion.div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{t('header.teacherLogin')}</h4>
                        <p className="text-xs text-gray-500">{t('header.teacherLoginDesc')}</p>
                      </div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring" as const, stiffness: 400 }}
                      >
                        <FaArrowRight className="text-gray-400 group-hover:text-school-blue" />
                      </motion.div>
                    </motion.div>
                  </NavLink>

                  {/* Footer */}
                  <motion.div 
                    className="bg-gray-50 px-4 py-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <p className="text-xs text-gray-500 text-center">
                      {t('header.secureLogin')}
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Language Switcher - Desktop */}
          <div className="hidden lg:block">
            <motion.div 
              className="flex overflow-hidden rounded border border-gray-200 text-[10px] font-black tracking-tighter shadow-sm"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring" as const, stiffness: 400 }}
            >
              <motion.button
                onClick={() => changeLanguage('en')}
                className={`flex min-w-7.5 items-center justify-center px-2.5 py-1.5 cursor-pointer transition-all ${
                  i18n.language === 'en' 
                    ? 'bg-school-blue text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-school-blue hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                EN
              </motion.button>
              <motion.button
                onClick={() => changeLanguage('np')}
                className={`flex min-w-7.5 items-center justify-center px-2.5 py-1.5 cursor-pointer transition-all ${
                  i18n.language === 'np' 
                    ? 'bg-school-red text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-school-red hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                NP
              </motion.button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <FaBars className="text-xl" />
          </motion.button>
        </motion.div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              ref={mobileMenuRef}
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl z-50 lg:hidden overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-school-blue">{t('menu.title')}</h2>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  <FaTimes className="text-xl" />
                </motion.button>
              </div>

              {/* Navigation Links */}
              <div className="p-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    custom={index}
                    variants={mobileNavItemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                          isActive 
                            ? 'bg-school-blue text-white' 
                            : 'text-gray-700 hover:bg-gray-100 hover:pl-6'
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </motion.div>
                ))}

                {/* Language Switcher in Mobile */}
                <motion.div
                  custom={navItems.length}
                  variants={mobileNavItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="pt-4 mt-4 border-t border-gray-200"
                >
                  <p className="text-xs text-gray-500 mb-2 px-4">{t('header.language')}</p>
                  <div className="flex gap-2 px-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        changeLanguage('en');
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${
                        i18n.language === 'en'
                          ? 'bg-school-blue text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-school-blue hover:text-white'
                      }`}
                    >
                      {t('header.english')}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        changeLanguage('np');
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${
                        i18n.language === 'np'
                          ? 'bg-school-red text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-school-red hover:text-white'
                      }`}
                    >
                      {t('header.nepali')}
                    </motion.button>
                  </div>
                </motion.div>

                {/* Additional Info */}
                <motion.div
                  custom={navItems.length + 1}
                  variants={mobileNavItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="pt-4 mt-4"
                >
                  <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 text-center">
                      {t('menu.needHelp')} <br />
                      <a href="mailto:info@school.com" className="text-school-blue font-semibold">
                        {t('menu.contactEmail')}
                      </a>
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;