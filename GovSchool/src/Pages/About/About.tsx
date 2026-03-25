import { motion, type Variants } from 'framer-motion';
import { 
  FaHistory, 
  FaFlag, 
  FaArrowRight, 
  FaBook, 
  FaUsers, 
  FaLeaf, 
  FaGraduationCap, 
  FaTimes, 
  FaUserTie, 
  FaChalkboardTeacher, 
  FaHandsHelping 
} from 'react-icons/fa';
import buildings from '../../assets/red-buildings-households.jpg';
import studentImg from '../../assets/student.jpg'; 
import { GiMineralPearls } from 'react-icons/gi';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.7, ease: "easeOut" } 
  },
};

// Define value cards with icons directly in component
const getValueCards = (t: any) => [
  { icon: <GiMineralPearls />, title: t('about.values.cards.nationalPride.title'), desc: t('about.values.cards.nationalPride.desc') },
  { icon: <FaBook />, title: t('about.values.cards.qualityEducation.title'), desc: t('about.values.cards.qualityEducation.desc') },
  { icon: <FaLeaf />, title: t('about.values.cards.greenCampus.title'), desc: t('about.values.cards.greenCampus.desc') },
  { icon: <FaUsers />, title: t('about.values.cards.communityPartnership.title'), desc: t('about.values.cards.communityPartnership.desc') },
];

const About = () => {
  const { t } = useTranslation();
  const [showCommitment, setShowCommitment] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedMember, setSelectedMember] = useState<null | any>(null);
  const [selectedCommunityMember, setSelectedCommunityMember] = useState<null | any>(null);

  // Get team members from translations
  const teamMembers = t('about.team.members', { returnObjects: true }) as Array<{
    name: string;
    role: string;
    qualification: string;
    experience: string;
    image: string;
    description: string;
  }>;

  // Get community members from translations
  const communityMembers = t('about.community.members', { returnObjects: true }) as Array<{
    name: string;
    role: string;
    contribution: string;
    image: string;
  }>;

  // Map icons for community members
  const getCommunityIcon = (role: string) => {
    if (role.includes('Chairperson') || role.includes('अध्यक्ष')) return <FaUserTie />;
    if (role.includes('President') || role.includes('अध्यक्ष')) return <FaUsers />;
    if (role.includes('Ward Member') || role.includes('वार्ड सदस्य')) return <FaHandsHelping />;
    if (role.includes('Committee') || role.includes('समिति')) return <FaLeaf />;
    if (role.includes('Alumni') || role.includes('पूर्व विद्यार्थी')) return <FaGraduationCap />;
    if (role.includes('Volunteer') || role.includes('स्वयंसेवक')) return <FaHandsHelping />;
    return <FaHandsHelping />;
  };

  const commitmentDetails = {
    title: t('about.commitment.title'),
    points: t('about.commitment.points', { returnObjects: true }) as string[]
  };

  const historyDetails = {
    title: t('about.history.detailedTitle'),
    milestones: t('about.history.milestones', { returnObjects: true }) as Array<{ year: string; event: string }>
  };

  const stats = t('about.stats', { returnObjects: true }) as Array<{ value: string; label: string }>;
  const valueCards = getValueCards(t);

  return (
    <main className="overflow-hidden bg-white">
      {/* Detail Modals */}
      {showCommitment && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowCommitment(false)}
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowCommitment(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition"
            >
              <FaTimes className="text-gray-600" />
            </button>
            
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FaFlag className="text-3xl text-blue-600" />
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-6">{commitmentDetails.title}</h3>
            
            <ul className="space-y-4">
              {commitmentDetails.points.map((point, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg"
                >
                  <span className="text-blue-600 font-bold text-lg">•</span>
                  <span className="text-gray-700">{point}</span>
                </motion.li>
              ))}
            </ul>
            
            <button 
              onClick={() => setShowCommitment(false)}
              className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold w-full hover:bg-blue-700 transition"
            >
              {t('about.modal.close')}
            </button>
          </motion.div>
        </motion.div>
      )}

      {showHistory && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowHistory(false)}
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowHistory(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition"
            >
              <FaTimes className="text-gray-600" />
            </button>
            
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FaHistory className="text-3xl text-blue-600" />
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-6">{historyDetails.title}</h3>
            
            <div className="relative pl-8 border-l-4 border-blue-200 space-y-6">
              {historyDetails.milestones.map((milestone, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="absolute -left-12 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <span className="font-bold text-blue-600 block mb-1">{milestone.year}</span>
                    <span className="text-gray-700">{milestone.event}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <button 
              onClick={() => setShowHistory(false)}
              className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold w-full hover:bg-blue-700 transition"
            >
              {t('about.modal.close')}
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Member Detail Modal */}
      {selectedMember && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedMember(null)}
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white rounded-2xl max-w-2xl w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition"
            >
              <FaTimes className="text-gray-600" />
            </button>
            
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-200">
                <img src={selectedMember.image} alt={selectedMember.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{selectedMember.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{selectedMember.role}</p>
                <p className="text-gray-600 mb-1"><span className="font-medium">{t('about.modal.qualification')}:</span> {selectedMember.qualification}</p>
                <p className="text-gray-600"><span className="font-medium">{t('about.modal.experience')}:</span> {selectedMember.experience}</p>
                <p className="text-gray-500 mt-3">{selectedMember.description}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Community Member Modal */}
      {selectedCommunityMember && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCommunityMember(null)}
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white rounded-2xl max-w-2xl w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedCommunityMember(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition"
            >
              <FaTimes className="text-gray-600" />
            </button>
            
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-green-200">
                <img src={selectedCommunityMember.image} alt={selectedCommunityMember.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{selectedCommunityMember.name}</h3>
                <p className="text-green-600 font-semibold mb-2">{selectedCommunityMember.role}</p>
                <p className="text-gray-600 mb-1"><span className="font-medium">{t('about.modal.contribution')}:</span> {selectedCommunityMember.contribution}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* 1. HERO SECTION WITH IMAGE BACKGROUND */}
      <section className="relative py-24 px-8 border-b border-blue-800">
        {/* Background image with overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={buildings} 
            alt={t('about.hero.altImage')}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-blue-900/90 to-blue-800/90"></div>
        </div>

        <div className="absolute top-4 left-4 z-10">
          <div className="w-12 h-8 bg-blue-800 flex items-center justify-center text-white text-xs font-bold rounded-sm">
            {t('about.hero.badge')}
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
              <GiMineralPearls className="text-5xl text-white" />
            </div>
          </div>
          <span className="text-white/80 font-medium uppercase tracking-[0.3em] text-xs mb-4 block">{t('about.hero.tagline')}</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-none drop-shadow-lg">
            {t('about.hero.title')}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto drop-shadow-md">
            {t('about.hero.subtitle')}
          </p>
          <div className="w-24 h-1 bg-blue-400 mx-auto mt-8 rounded-full" />
        </motion.div>
      </section>

      {/* 2. VISION & HISTORY */}
      <section className="py-24 px-8 max-w-7xl mx-auto space-y-24">
        
        {/* Row 1: Vision - Text Left, Image Right */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl shadow-md">
                <FaFlag />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{t('about.vision.title')}</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              <span className="font-bold text-blue-600">{t('about.vision.visionLabel')}:</span> {t('about.vision.visionText')}
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              <span className="font-bold text-blue-600">{t('about.vision.missionLabel')}:</span> {t('about.vision.missionText')}
            </p>
            <button 
              onClick={() => setShowCommitment(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition shadow-md"
            >
              {t('about.vision.commitmentButton')} <FaArrowRight className="text-xs" />
            </button>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-50 rounded-full -z-10" />
            <img 
              src={studentImg} 
              className="rounded-2xl shadow-xl border-8 border-white object-cover aspect-video" 
              alt={t('about.vision.altImage')}
            />
            <div className="absolute -bottom-4 -left-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md">
              {t('about.vision.badge')}
            </div>
          </motion.div>
        </div>

        {/* Row 2: History - Image Left, Text Right */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="relative md:order-last" 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl shadow-md">
                <FaHistory />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{t('about.history.title')}</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              {t('about.history.description1')}
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {t('about.history.description2')}
            </p>
            <button 
              onClick={() => setShowHistory(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition shadow-md"
            >
              {t('about.history.exploreButton')} <FaArrowRight className="text-xs" />
            </button>
          </motion.div>
          
          <motion.div 
            className="relative md:order-first"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src={buildings}
              className="rounded-2xl shadow-xl border-8 border-white object-cover aspect-video" 
              alt={t('about.history.altImage')}
            />
            <div className="absolute -top-4 -right-4 flex gap-1">
              <div className="w-8 h-8 bg-blue-600"></div>
              <div className="w-8 h-8 bg-blue-400"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. OUR TEAM SECTION */}
      <section className="py-24 px-8 bg-linear-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <FaChalkboardTeacher className="text-3xl text-blue-600" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">{t('about.team.title')}</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">{t('about.team.subtitle')}</p>
            <div className="w-24 h-1 bg-blue-500 mx-auto mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedMember(member)}
                className="bg-white rounded-xl shadow-md border border-gray-200 p-6 cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-200">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{member.name}</h3>
                    <p className="text-blue-600 font-medium text-sm">{member.role}</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-3">{member.qualification}</p>
                <p className="text-gray-400 text-xs flex items-center gap-1">
                  <span className="font-medium text-gray-600">{t('about.team.experienceLabel')}:</span> {member.experience}
                </p>
                <button className="mt-4 text-blue-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  {t('about.team.viewProfile')} <FaArrowRight className="text-xs" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMMUNITY MEMBERS SECTION */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <FaHandsHelping className="text-3xl text-green-600" />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">{t('about.community.title')}</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">{t('about.community.subtitle')}</p>
            <div className="w-24 h-1 bg-green-500 mx-auto mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {communityMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedCommunityMember(member)}
                className="bg-linear-to-br from-green-50 to-white rounded-xl shadow-md border border-green-100 p-6 cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-green-300 bg-white">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{member.name}</h3>
                    <p className="text-green-600 font-medium text-sm">{member.role}</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-3">{member.contribution}</p>
                <div className="flex items-center gap-2 text-green-600 text-sm">
                  <span className="text-xl">{getCommunityIcon(member.role)}</span>
                  <span className="font-medium">{t('about.community.leaderLabel')}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE VALUES GRID */}
      <section className="bg-linear-to-b from-blue-50 to-white py-24 px-8">
        <motion.div 
          className="max-w-7xl mx-auto text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <FaGraduationCap className="text-3xl text-blue-600" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-gray-900">{t('about.values.title')}</h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">{t('about.values.subtitle')}</p>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-6" />
        </motion.div>
        
        <motion.div 
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {valueCards.map((card, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl border border-gray-200 text-center flex flex-col items-center shadow-sm hover:shadow-md transition-all"
            >
              <div className="text-4xl text-blue-600 mb-4 p-3 bg-blue-50 rounded-full">
                {card.icon}
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">{card.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 6. SCHOOL STATS SECTION */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-4xl font-bold text-blue-600">{stat.value}</div>
              <div className="text-sm font-medium text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default About;