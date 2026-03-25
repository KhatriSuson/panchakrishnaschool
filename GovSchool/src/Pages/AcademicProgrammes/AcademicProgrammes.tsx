import React, { type JSX } from 'react';
import { motion } from 'framer-motion';
import { 
  FaBook, 
  FaFlask, 
  FaCalculator, 
  FaLanguage, 
  FaLaptop, 
  FaMusic, 
  FaPaintBrush, 
  FaRunning, 
  FaLeaf, 
  FaArrowRight, 
  FaGraduationCap, 
  FaClipboardList, 
  FaCalendarAlt, 
  FaGavel 
} from 'react-icons/fa';
import { GiBookshelf, GiMineralPearls, GiTeacher, GiDiploma } from 'react-icons/gi';
import { HiOutlineAcademicCap } from 'react-icons/hi';
import studentImg from '../../assets/student.jpg';
import { useTranslation } from 'react-i18next';

// Define types for translation objects
interface ProgrammeType {
  level: string;
  description: string;
  subjects?: string[];
  streams?: string[];
  commonSubjects?: string[];
  icon: string;
}

interface AdmissionStepType {
  step: string;
  title: string;
  description: string;
}

interface RuleType {
  category: string;
  rules: string[];
}

interface CalendarMonthType {
  month: string;
  events: string[];
}

interface FacilityType {
  title: string;
  desc: string;
}

const AcademicProgrammes: React.FC = () => {
  const { t } = useTranslation();

  // Get programmes from translations with proper typing
  const programmes = t('academic.programmes', { returnObjects: true }) as ProgrammeType[];

  // Get admission steps from translations
  const admissionSteps = t('academic.admission.steps', { returnObjects: true }) as AdmissionStepType[];

  // Get rules from translations
  const rules = t('academic.rules.rules', { returnObjects: true }) as RuleType[];

  // Get academic calendar from translations
  const academicCalendar = t('academic.calendar.calendar', { returnObjects: true }) as CalendarMonthType[];

  // Get facilities from translations
  const facilities = t('academic.facilities.facilities', { returnObjects: true }) as FacilityType[];

  // Get extracurricular activities from translations
  const extracurricularActivities = t('academic.extracurricular.activities', { returnObjects: true }) as string[];

  // Get scholarship benefits from translations
  const scholarshipBenefits = t('academic.scholarship.benefits', { returnObjects: true }) as string[];

  // Icon mapping
  const iconMap: { [key: string]: JSX.Element } = {
    FaBook: <FaBook className="text-3xl" />,
    GiBookshelf: <GiBookshelf className="text-3xl" />,
    FaLaptop: <FaLaptop className="text-3xl" />,
    FaGraduationCap: <FaGraduationCap className="text-3xl" />,
    FaClipboardList: <FaClipboardList className="text-3xl" />,
    FaCalculator: <FaCalculator className="text-3xl" />,
    FaLanguage: <FaLanguage className="text-3xl" />
  };

  // Map icons for admission steps
  const admissionIcons = [
    <FaBook key="book" className="text-3xl" />,
    <FaClipboardList key="clipboard" className="text-3xl" />,
    <FaCalculator key="calculator" className="text-3xl" />,
    <FaLanguage key="language" className="text-3xl" />,
    <FaGraduationCap key="graduation" className="text-3xl" />
  ];

  // Map icons for facilities
  const facilityIcons = [
    <GiTeacher key="teacher" />,
    <FaLaptop key="laptop" />,
    <FaFlask key="flask" />,
    <FaBook key="book" />,
    <FaRunning key="running" />,
    <FaLeaf key="leaf" />
  ];

  // Map icons for extracurricular
  const extracurricularIcons = [
    <FaLanguage key="language" />,
    <FaFlask key="flask" />,
    <FaMusic key="music" />,
    <FaPaintBrush key="paint" />,
    <FaRunning key="running" />
  ];

  return (
    <main className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative py-24 px-8">
        <div className="absolute inset-0 z-0">
          <img 
            src={studentImg} 
            alt={t('academic.hero.altImage')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-blue-900/90 to-blue-800/90"></div>
        </div>
        
        <div className="absolute top-4 left-4 z-10">
          <div className="w-12 h-8 bg-blue-700 flex items-center justify-center text-white text-xs font-bold rounded-sm shadow-lg">
            {t('academic.hero.badge')}
          </div>
        </div>
        
        <motion.div 
          className="max-w-4xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
              <GiMineralPearls className="text-5xl text-white" />
            </div>
          </div>
          <span className="text-white/90 font-medium uppercase tracking-[0.3em] text-sm mb-4 block">
            {t('academic.hero.tagline')}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-none">
            {t('academic.hero.title')}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            {t('academic.hero.subtitle')}
          </p>
          <div className="w-24 h-1 bg-blue-400 mx-auto mt-8 rounded-full" />
        </motion.div>
      </section>

      {/* Quick Navigation */}
      <section className="py-8 px-8 bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          <a href="#programmes" className="text-blue-600 hover:text-blue-800 font-semibold px-4 py-2">
            {t('academic.nav.programmes')}
          </a>
          <a href="#admission" className="text-blue-600 hover:text-blue-800 font-semibold px-4 py-2">
            {t('academic.nav.admission')}
          </a>
          <a href="#rules" className="text-blue-600 hover:text-blue-800 font-semibold px-4 py-2">
            {t('academic.nav.rules')}
          </a>
          <a href="#calendar" className="text-blue-600 hover:text-blue-800 font-semibold px-4 py-2">
            {t('academic.nav.calendar')}
          </a>
          <a href="#facilities" className="text-blue-600 hover:text-blue-800 font-semibold px-4 py-2">
            {t('academic.nav.facilities')}
          </a>
        </div>
      </section>

      {/* Programmes Grid */}
      <section id="programmes" className="py-24 px-8 max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
              <HiOutlineAcademicCap className="text-3xl text-blue-600" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            {t('academic.programmesTitle')}
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-lg">
            {t('academic.programmesSubtitle')}
          </p>
          <div className="w-24 h-0.5 bg-blue-500 mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programmes && programmes.map((programme, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="bg-blue-600 p-6 text-white flex items-center gap-4">
                <div className="p-2 bg-white/10 rounded-lg">
                  {iconMap[programme.icon]}
                </div>
                <h3 className="text-xl font-bold">{programme.level}</h3>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4 text-sm">{programme.description}</p>
                
                {programme.subjects && programme.subjects.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2 text-sm">
                      {t('academic.coreSubjects')}:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {programme.subjects.map((subject, idx) => (
                        <span 
                          key={idx} 
                          className="bg-gray-50 text-gray-600 px-3 py-1 rounded-md text-xs border border-gray-200"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {programme.streams && programme.streams.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2 text-sm">
                      {t('academic.availableStreams')}:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {programme.streams.map((stream, idx) => (
                        <span 
                          key={idx} 
                          className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-xs border border-blue-100"
                        >
                          {stream}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {programme.commonSubjects && programme.commonSubjects.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2 text-sm">
                      {t('academic.commonSubjects')}:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {programme.commonSubjects.map((subject, idx) => (
                        <span 
                          key={idx} 
                          className="bg-gray-50 text-gray-600 px-3 py-1 rounded-md text-xs border border-gray-200"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Admission Procedures Section */}
      <section id="admission" className="py-24 px-8 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
                <FaGraduationCap className="text-3xl text-blue-600" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              {t('academic.admission.title')}
            </h2>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto">
              {t('academic.admission.subtitle')}
            </p>
            <div className="w-24 h-0.5 bg-blue-500 mx-auto mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {admissionSteps && admissionSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center relative"
              >
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                <div className="text-4xl text-blue-600 mb-4 flex justify-center">
                  {admissionIcons[index]}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center gap-2 hover:bg-blue-700 transition shadow-md">
              {t('academic.admission.downloadButton')} <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* Rules and Regulations Section */}
      <section id="rules" className="py-24 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <FaGavel className="text-3xl text-blue-600" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              {t('academic.rules.title')}
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              {t('academic.rules.subtitle')}
            </p>
            <div className="w-24 h-0.5 bg-blue-500 mx-auto mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {rules && rules.map((rule, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b border-blue-200">
                  {rule.category}
                </h3>
                <ul className="space-y-3">
                  {rule.rules && rule.rules.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold text-lg">•</span>
                      <span className="text-gray-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar Section */}
      <section id="calendar" className="py-24 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
                <FaCalendarAlt className="text-3xl text-blue-600" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              {t('academic.calendar.title')}
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              {t('academic.calendar.subtitle')}
            </p>
            <div className="w-24 h-0.5 bg-blue-500 mx-auto mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {academicCalendar && academicCalendar.map((month, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
              >
                <h3 className="text-lg font-bold text-blue-600 mb-3">{month.month}</h3>
                <ul className="space-y-2">
                  {month.events && month.events.map((event, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">{event}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="bg-blue-100 py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                <GiDiploma className="text-3xl text-blue-600" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              {t('academic.facilities.title')}
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              {t('academic.facilities.subtitle')}
            </p>
            <div className="w-24 h-0.5 bg-blue-500 mx-auto mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities && facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-all"
              >
                <div className="text-2xl text-blue-600 bg-blue-50 p-3 rounded-lg">
                  {facilityIcons[index]}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{facility.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{facility.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extracurricular Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl shadow-sm">
                <FaMusic />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                {t('academic.extracurricular.title')}
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              {t('academic.extracurricular.description')}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {extracurricularActivities && extracurricularActivities.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-gray-600 bg-gray-50 p-3 rounded-lg">
                  <span className="text-blue-500 text-lg">{extracurricularIcons[idx]}</span>
                  <span className="font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-blue-600 p-8 rounded-xl shadow-lg text-white"
          >
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <GiDiploma className="text-3xl" />
              {t('academic.scholarship.title')}
            </h3>
            <p className="text-blue-100 mb-6">
              {t('academic.scholarship.description')}
            </p>
            <ul className="space-y-3 mb-8">
              {scholarshipBenefits && scholarshipBenefits.map((benefit: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-white font-bold text-lg">•</span>
                  <span className="text-blue-50">{benefit}</span>
                </li>
              ))}
            </ul>
            <button className="w-full bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-50 transition shadow-md">
              {t('academic.scholarship.button')} <FaArrowRight />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default AcademicProgrammes;