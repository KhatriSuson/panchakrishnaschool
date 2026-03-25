import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaLock, FaEnvelope, FaEye, FaEyeSlash } from 'react-icons/fa';
import { GiMineralPearls } from 'react-icons/gi';
import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import buildings from '../../../assets/red-buildings-households.jpg';

const TeacherLogin = () => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Teacher login attempted with:', { email, password });
  };

  return (
    <main className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={buildings} 
          alt={t('teacherLogin.hero.altImage', 'School Building')} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-blue-900/95 to-blue-900/95"></div>
      </div>

      {/* Back to Home */}
      <Link to="/">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-8 left-8 z-20 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
        >
          <span>←</span>
          <span className="font-medium">{t('teacherLogin.backToHome', 'Back to Home')}</span>
        </motion.button>
      </Link>

      {/* Nepal Flag Indicator */}
      <div className="absolute top-8 right-8 z-20">
        <div className="w-12 h-8 bg-blue-700 flex items-center justify-center text-white text-xs font-bold rounded-sm shadow-lg">
          {t('teacherLogin.hero.badge', 'NEPAL')}
        </div>
      </div>

      {/* Login Container */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30 mx-auto">
                <GiMineralPearls className="text-4xl text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {t('teacherLogin.title', 'Teacher Login')}
            </h1>
            <p className="text-white/80">
              {t('teacherLogin.subtitle', 'Access your teaching portal')}
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label className="block text-white/90 text-sm font-medium mb-2">
                  {t('teacherLogin.form.emailLabel', 'Email Address')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="text-white/60 text-sm" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    placeholder={t('teacherLogin.form.emailPlaceholder', 'teacher@school.edu.np')}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-white/90 text-sm font-medium mb-2">
                  {t('teacherLogin.form.passwordLabel', 'Password')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="text-white/60 text-sm" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-10 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
                    placeholder={t('teacherLogin.form.passwordPlaceholder', '••••••••')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? (
                      <FaEyeSlash className="text-white/60 hover:text-white/90 text-sm" />
                    ) : (
                      <FaEye className="text-white/60 hover:text-white/90 text-sm" />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="flex items-center justify-between">
                <NavLink to='/forgot-password' className="text-sm text-white/80 hover:text-white underline">
                  {t('teacherLogin.forgotPassword', 'Forgot Password?')}
                </NavLink>
              </div>

              {/* Login Button */}
              <NavLink
                to='/teacher-dashboard'
                className="w-full bg-linear-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                {t('teacherLogin.form.signInButton', 'Sign In')}
              </NavLink>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-transparent text-white/60">
                    {t('teacherLogin.or', 'or')}
                  </span>
                </div>
              </div>

              {/* Student Login Link */}
              <p className="text-center text-white/80 text-sm">
                {t('teacherLogin.studentPrompt', 'Are you a student?')}{' '}
                <NavLink to="/student-login" className="hover:text-white hover:underline font-semibold">
                  {t('teacherLogin.studentLogin', 'Student Login')}
                </NavLink>
              </p>
            </form>
          </div>

          {/* School Info */}
          <div className="text-center mt-6">
            <p className="text-white/60 text-xs">
              {t('teacherLogin.schoolInfo', 'School • Government of Nepal')}
            </p>
            <p className="text-white/40 text-xs mt-1">
              {t('teacherLogin.authorizedOnly', 'Authorized personnel only')}
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default TeacherLogin;