import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { 
  FaFacebook, 
  FaInstagram, 
  FaTiktok, 
  FaYoutube, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaArrowRight
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  
  const siteMap = [
    { name: t('footer.siteMap.home', 'Home'), path: '/' },
    { name: t('footer.siteMap.about', 'About'), path: '/about' },
    { name: t('footer.siteMap.academics', 'Academics'), path: '/academics' },
    { name: t('footer.siteMap.admissions', 'Admissions'), path: '/admissions' },
    { name: t('footer.siteMap.notice', 'Notice'), path: '/notice' },
    { name: t('footer.siteMap.gallery', 'Gallery'), path: '/gallery' },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, color: 'bg-blue-600', hoverColor: 'hover:bg-blue-700', link: '#' },
    { icon: <FaInstagram />, color: 'bg-pink-600', hoverColor: 'hover:bg-pink-700', link: '#' },
    { icon: <FaTiktok />, color: 'bg-black', hoverColor: 'hover:bg-gray-800', link: '#' },
    { icon: <FaYoutube />, color: 'bg-red-600', hoverColor: 'hover:bg-red-700', link: '#' },
    { icon: <FaXTwitter />, color: 'bg-gray-900', hoverColor: 'hover:bg-gray-800', link: '#' },
  ];

  // Animation variants
  const footerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring" as const,
        stiffness: 100,
        damping: 20
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        type: "spring" as const,
        stiffness: 150,
        damping: 15
      }
    }
  };

  const contactItemVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        type: "spring" as const,
        stiffness: 150,
        damping: 15
      }
    }
  };

  const socialIconVariants: Variants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        type: "spring" as const,
        stiffness: 200,
        damping: 15
      }
    }
  };

  return (
    <motion.footer 
      variants={footerVariants}
      initial="hidden"
      animate="visible"
      className="relative bg-linear-to-br from-blue-200 via-blue-300 to-blue-200 pt-16 overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-600 rounded-full blur-3xl" />
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Branding & Socials */}
          <motion.div 
            variants={containerVariants}
            className="flex flex-col space-y-4"
          >
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring" as const, stiffness: 400 }}
            >
              <h2 className="text-4xl font-bold text-black drop-shadow-lg">
                {t('footer.branding.schoolName', 'School')}
              </h2>
              <p className="text-black font-semibold mt-1">
                {t('footer.branding.grades', 'Grade 1-12')}
              </p>
            </motion.div>
            
            <motion.p 
              variants={itemVariants}
              className="text-black text-sm leading-relaxed max-w-xs"
            >
              {t('footer.branding.description', 'Quality education from Grade 1 to Grade 12 in a safe and supportive learning environment.')}
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex items-center gap-3 pt-2"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  variants={socialIconVariants}
                  whileHover={{ 
                    y: -5,
                    scale: 1.15,
                    transition: { type: "spring" as const, stiffness: 400 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`${social.color} ${social.hoverColor} w-9 h-9 rounded-full flex items-center justify-center text-white text-base transition-all shadow-lg cursor-pointer`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Column 2: Site Map */}
          <motion.div 
            variants={containerVariants}
            className="flex flex-col items-start md:items-center"
          >
            <div className="w-fit">
              <motion.h3 
                className="text-black text-xl font-bold mb-4 relative inline-block"
                whileHover={{ x: 5 }}
              >
                {t('footer.siteMap.title', 'Site Map')}
                <motion.div 
                  className="absolute bottom-0 left-0 w-12 h-0.5 bg-black"
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                />
              </motion.h3>
              <motion.ul className="space-y-2">
                {siteMap.map((item, index) => (
                  <motion.li 
                    key={item.name}
                    variants={itemVariants}
                    custom={index}
                  >
                    <motion.div
                      whileHover={{ x: 8 }}
                      transition={{ type: "spring" as const, stiffness: 300 }}
                    >
                      <Link 
                        to={item.path} 
                        className="text-black hover:text-black transition-colors text-sm flex items-center gap-2 group"
                      >
                        <FaArrowRight className="text-xs opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                        {item.name}
                      </Link>
                    </motion.div>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>

          {/* Column 3: Contact Info */}
          <motion.div 
            variants={containerVariants}
            className="flex flex-col"
          >
            <motion.h3 
              className="text-black text-xl font-bold mb-4 relative inline-block"
              whileHover={{ x: 5 }}
            >
              {t('footer.contact.title', 'Contact')}
              <motion.div 
                className="absolute bottom-0 left-0 w-12 h-0.5 bg-black"
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              />
            </motion.h3>
            <motion.ul className="space-y-4 text-sm font-medium">
              <motion.li variants={contactItemVariants} className="flex items-center gap-3 group">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5, type: "spring" as const, stiffness: 200 }}
                  className="text-blue-300"
                >
                  <FaMapMarkerAlt className="text-lg text-black" />
                </motion.div>
                <span className="text-black group-hover:text-black transition-colors">
                  {t('footer.contact.address', 'Location, Kathmandu, Nepal')}
                </span>
              </motion.li>
              
              <motion.li variants={contactItemVariants} className="flex items-center gap-3 group">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-blue-300"
                >
                  <FaPhoneAlt className="text-lg text-black" />
                </motion.div>
                <span className="text-black group-hover:text-black transition-colors">
                  {t('footer.contact.phone', '01-1234566, 1234566')}
                </span>
              </motion.li>
              
              <motion.li variants={contactItemVariants} className="flex items-center gap-3 group">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-blue-300"
                >
                  <FaEnvelope className="text-lg text-black" />
                </motion.div>
                <a 
                  href={`mailto:${t('footer.contact.email', 'schoolexample@gmail.com')}`} 
                  className="text-black group-hover:text-black transition-colors"
                >
                  {t('footer.contact.email', 'schoolexample@gmail.com')}
                </a>
              </motion.li>
              
              <motion.li variants={contactItemVariants} className="flex items-center gap-3 group">
                <motion.div
                  whileHover={{ rotate: 90, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="text-blue-300"
                >
                  <FaClock className="text-lg text-black" />
                </motion.div>
                <span className="text-black group-hover:text-black transition-colors">
                  {t('footer.contact.hours', 'Sun-Fri: 10:00 AM - 04:00 PM')}
                </span>
              </motion.li>
            </motion.ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          variants={containerVariants}
          className="border-t border-black pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p 
              className="text-black text-xs text-center md:text-left"
              whileHover={{ scale: 1.02 }}
            >
              {t('footer.copyright', '© {{year}} School. All rights reserved.', { year: currentYear })}
            </motion.p>
            
            <motion.div 
              className="flex gap-6 text-xs text-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <a href="#" className="hover:text-black transition-colors">
                {t('footer.links.privacyPolicy', 'Privacy Policy')}
              </a>
              <a href="#" className="hover:text-black transition-colors">
                {t('footer.links.termsOfUse', 'Terms of Use')}
              </a>
              <a href="#" className="hover:text-black transition-colors">
                {t('footer.links.support', 'Support')}
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;