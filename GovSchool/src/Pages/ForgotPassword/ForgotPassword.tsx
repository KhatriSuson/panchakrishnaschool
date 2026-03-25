import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { 
  FaEnvelope, 
  FaArrowLeft, 
  FaPaperPlane, 
  FaCheckCircle,
  FaExclamationCircle,
  FaLock,
  FaShieldAlt
} from 'react-icons/fa';
import buildings from '../../assets/red-buildings-households.jpg';
import { useTranslation } from 'react-i18next';

const ForgotPassword: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!email) {
      setError(t('forgotPassword.validation.emailRequired'));
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(t('forgotPassword.validation.validEmail'));
      return;
    }
    
    setError('');
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
        duration: 0.6
      }
    }
  };

  const formVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: 0.2
      }
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section with Image Background */}
      <section className="relative py-20 px-8 border-b border-blue-800">
        {/* Background image with overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={buildings} 
            alt={t('forgotPassword.hero.altImage')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-blue-900/95 to-blue-800/95"></div>
        </div>

        <div className="absolute top-4 left-4 z-10">
          <div className="w-12 h-8 bg-blue-800 flex items-center justify-center text-white text-xs font-bold rounded-sm">
            {t('forgotPassword.hero.badge')}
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
              <FaLock className="text-4xl text-white" />
            </div>
          </div>
          <span className="text-white/80 font-medium uppercase tracking-[0.3em] text-xs mb-4 block">
            {t('forgotPassword.hero.tagline')}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-none drop-shadow-lg">
            {t('forgotPassword.hero.title')}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto drop-shadow-md">
            {t('forgotPassword.hero.subtitle')}
          </p>
          <div className="w-24 h-1 bg-blue-400 mx-auto mt-8 rounded-full" />
        </motion.div>
      </section>

      {/* Forgot Password Form Section */}
      <section className="py-20 px-8 bg-linear-to-b from-gray-50 to-white">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-md mx-auto"
        >
          {/* Success Message */}
          {isSubmitted ? (
            <motion.div
              variants={formVariants}
              className="bg-white rounded-2xl shadow-xl p-8 text-center border border-green-100"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" as const, stiffness: 200, damping: 15 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <FaCheckCircle className="text-4xl text-green-600" />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{t('forgotPassword.success.title')}</h2>
              <p className="text-gray-600 mb-6">
                {t('forgotPassword.success.message')}
                <br />
                <span className="font-semibold text-blue-600">{email}</span>
              </p>
              
              <div className="space-y-3">
                <NavLink to='/student-login'>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md"
                  >
                    {t('forgotPassword.success.backToLogin')}
                  </motion.button>
                </NavLink>
                
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setEmail('');
                  }}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  {t('forgotPassword.success.tryAgain')}
                </button>
              </div>
            </motion.div>
          ) : (
            /* Forgot Password Form */
            <motion.div
              variants={formVariants}
              className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
            >
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div 
                  variants={itemVariants}
                  className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <FaShieldAlt className="text-2xl text-blue-600" />
                </motion.div>
                <motion.h2 variants={itemVariants} className="text-2xl font-bold text-gray-900 mb-2">
                  {t('forgotPassword.form.title')}
                </motion.h2>
                <motion.p variants={itemVariants} className="text-gray-500 text-sm">
                  {t('forgotPassword.form.subtitle')}
                </motion.p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Input */}
                <motion.div variants={itemVariants}>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    {t('forgotPassword.form.emailLabel')}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaEnvelope className="text-gray-400 text-sm" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 border ${
                        error ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
                      } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                      placeholder={t('forgotPassword.form.emailPlaceholder')}
                      disabled={isLoading}
                    />
                  </div>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-sm text-red-600 flex items-center gap-1"
                    >
                      <FaExclamationCircle className="text-xs" />
                      {error}
                    </motion.p>
                  )}
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants}>
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
                      isLoading ? 'opacity-75 cursor-not-allowed' : 'hover:bg-blue-700'
                    } shadow-md`}
                  >
                    {isLoading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        {t('forgotPassword.form.sending')}
                      </>
                    ) : (
                      <>
                        <FaPaperPlane />
                        {t('forgotPassword.form.sendButton')}
                      </>
                    )}
                  </motion.button>
                </motion.div>

                {/* Back to Login NavLink */}
                <motion.div variants={itemVariants} className="text-center">
                  <NavLink 
                    to="/student-login" 
                    className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <FaArrowLeft className="text-xs" />
                    {t('forgotPassword.form.backToLogin')}
                  </NavLink>
                </motion.div>

                {/* Help Text */}
                <motion.div 
                  variants={itemVariants}
                  className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100"
                >
                  <p className="text-xs text-blue-800 text-center">
                    <span className="font-semibold">{t('forgotPassword.help.note')}</span>{' '}
                    {t('forgotPassword.help.message')}
                  </p>
                </motion.div>
              </form>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Additional Help Section */}
      <section className="py-16 px-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('forgotPassword.help.title')}</h3>
            <p className="text-gray-600 mb-8">{t('forgotPassword.help.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NavLink to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition shadow-md"
                >
                  {t('forgotPassword.help.contactSupport')}
                </motion.button>
              </NavLink>
              <NavLink to="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
                >
                  {t('forgotPassword.help.returnHome')}
                </motion.button>
              </NavLink>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default ForgotPassword;