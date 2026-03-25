import React, { useState, type JSX } from 'react';
import { motion } from 'framer-motion';
import { 
  FaGraduationCap, 
  FaBook, 
  FaArrowRight, 
  FaCheckCircle,
  FaFileAlt,
  FaCalendarAlt,
  FaClock,
  FaRupeeSign,
  FaClipboardList,
  FaUserGraduate,
  FaSchool,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaUser,
  FaHome,
  FaCloudUploadAlt,
  FaImage,
  FaFilePdf,
  FaTrash,
  FaCopy,
  FaFlask,
  FaChartLine,
  FaUsers
} from 'react-icons/fa';
import { GiMineralPearls } from 'react-icons/gi';
import studentImg from '../../assets/student.jpg';
import NepaliDateField from '../../components/DateConversion/NepaliDateField';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTranslation } from 'react-i18next';

// Define types for form data
interface FormDataType {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  nationality: string;
  permanentAddress: string;
  permanentCity: string;
  permanentDistrict: string;
  permanentWard: string;
  temporaryAddress: string;
  temporaryCity: string;
  temporaryDistrict: string;
  temporaryWard: string;
  phone: string;
  email: string;
  previousSchool: string;
  previousGrade: string;
  percentage: string;
  applyingForGrade: string;
  selectedStream: string;
  fatherName: string;
  fatherOccupation: string;
  fatherPhone: string;
  motherName: string;
  motherOccupation: string;
  motherPhone: string;
  hasTransferCertificate: boolean;
  hasCitizenship: boolean;
}

interface UploadedFilesType {
  marksheet: File | null;
  studentImage: File | null;
  birthCertificate: File | null;
}

const Admission: React.FC = () => {
  const { t } = useTranslation();
  const [selectedLevel, setSelectedLevel] = useState('primary');
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sameAsPermanent, setSameAsPermanent] = useState(false);
  const [selectedStream, setSelectedStream] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFilesType>({
    marksheet: null,
    studentImage: null,
    birthCertificate: null
  });

  const [formData, setFormData] = useState<FormDataType>({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    nationality: t('admission.form.nationalityDefault'),
    permanentAddress: '',
    permanentCity: '',
    permanentDistrict: '',
    permanentWard: '',
    temporaryAddress: '',
    temporaryCity: '',
    temporaryDistrict: '',
    temporaryWard: '',
    phone: '',
    email: '',
    previousSchool: '',
    previousGrade: '',
    percentage: '',
    applyingForGrade: '',
    selectedStream: '',
    fatherName: '',
    fatherOccupation: '',
    fatherPhone: '',
    motherName: '',
    motherOccupation: '',
    motherPhone: '',
    hasTransferCertificate: false,
    hasCitizenship: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleDateChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSameAsPermanent = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSameAsPermanent(checked);
    if (checked) {
      setFormData(prev => ({
        ...prev,
        temporaryAddress: prev.permanentAddress,
        temporaryCity: prev.permanentCity,
        temporaryDistrict: prev.permanentDistrict,
        temporaryWard: prev.permanentWard
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fileType: 'marksheet' | 'studentImage' | 'birthCertificate') => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { 
        alert(t('admission.form.fileSizeError')); 
        return; 
      }
      const allowedTypes = fileType === 'marksheet' || fileType === 'birthCertificate'
        ? ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg']
        : ['image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        alert(fileType === 'marksheet' || fileType === 'birthCertificate'
          ? t('admission.form.fileTypeError')
          : t('admission.form.imageTypeError'));
        return;
      }
      setUploadedFiles(prev => ({ ...prev, [fileType]: file }));
    }
  };

  const handleRemoveFile = (fileType: 'marksheet' | 'studentImage' | 'birthCertificate') => {
    setUploadedFiles(prev => ({ ...prev, [fileType]: null }));
    const fileInput = document.getElementById(fileType) as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.gender) { alert(t('admission.form.selectGenderError')); return; }
    if (!uploadedFiles.studentImage) { alert(t('admission.form.studentPhotoError')); return; }
    if (!uploadedFiles.birthCertificate) { alert(t('admission.form.birthCertificateError')); return; }
    if (selectedLevel === 'secondary' && !uploadedFiles.marksheet) { alert(t('admission.form.marksheetError')); return; }
    if ((formData.applyingForGrade === '11' || formData.applyingForGrade === '12') && !selectedStream) {
      alert(t('admission.form.streamError'));
      return;
    }
    console.log('Form submitted:', { ...formData, selectedStream, files: uploadedFiles });
    setFormSubmitted(true);
    setShowForm(false);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        fullName: '', dateOfBirth: '', gender: '', bloodGroup: '', nationality: t('admission.form.nationalityDefault'),
        permanentAddress: '', permanentCity: '', permanentDistrict: '', permanentWard: '',
        temporaryAddress: '', temporaryCity: '', temporaryDistrict: '', temporaryWard: '',
        phone: '', email: '', previousSchool: '', previousGrade: '', percentage: '',
        applyingForGrade: '', selectedStream: '', fatherName: '', fatherOccupation: '',
        fatherPhone: '', motherName: '', motherOccupation: '', motherPhone: '',
        hasTransferCertificate: false, hasCitizenship: false
      });
      setSelectedStream('');
      setSameAsPermanent(false);
      setUploadedFiles({ marksheet: null, studentImage: null, birthCertificate: null });
    }, 3000);
  };

  const getGradeOptions = () => {
    switch (selectedLevel) {
      case 'primary': return t('admission.grades.primary', { returnObjects: true }) as string[];
      case 'lower-secondary': return t('admission.grades.lowerSecondary', { returnObjects: true }) as string[];
      case 'secondary': return t('admission.grades.secondary', { returnObjects: true }) as string[];
      default: return [];
    }
  };

  const streamOptions = t('admission.streams', { returnObjects: true }) as Array<{
    id: string;
    label: string;
    icon: string;
    description: string;
  }>;

  const admissionSteps = t('admission.steps', { returnObjects: true }) as Array<{
    step: number;
    title: string;
    description: string;
  }>;

  const feeStructure = t('admission.feeStructure', { returnObjects: true }) as Array<{
    grade: string;
    admissionFee: string;
    tuitionFee: string;
    examFee: string;
    total: string;
  }>;

  const importantDates = t('admission.importantDates', { returnObjects: true }) as Array<{
    event: string;
    date: string;
  }>;

  const requiredDocuments = t('admission.requiredDocuments', { returnObjects: true }) as string[];

  const scholarships = t('admission.scholarships', { returnObjects: true }) as string[];

  const quickInfo = t('admission.quickInfo', { returnObjects: true }) as Array<{
    icon: string;
    label: string;
    value: string;
  }>;

  const levelOptions = t('admission.levelOptions', { returnObjects: true }) as Array<{
    icon: any;
    id: string;
    label: string;
  }>;

  // Icon mapping
  const iconMap: { [key: string]: JSX.Element } = {
    FaBook: <FaBook />,
    FaSchool: <FaSchool />,
    FaGraduationCap: <FaGraduationCap />,
    FaCalendarAlt: <FaCalendarAlt />,
    FaClock: <FaClock />,
    FaFileAlt: <FaFileAlt />,
    FaClipboardList: <FaClipboardList />,
    FaUserGraduate: <FaUserGraduate />,
    FaRupeeSign: <FaRupeeSign />,
    FaFlask: <FaFlask />,
    FaChartLine: <FaChartLine />,
    FaUsers: <FaUsers />
  };

  // Map icons for admission steps
  const stepIcons = [
    <FaFileAlt key="file" />,
    <FaClipboardList key="clipboard" />,
    <FaBook key="book" />,
    <FaUserGraduate key="user" />,
    <FaRupeeSign key="rupee" />
  ];

  // Map icons for quick info
  const getQuickInfoIcon = (iconName: string) => {
    const icons: { [key: string]: JSX.Element } = {
      FaCalendarAlt: <FaCalendarAlt />,
      FaClock: <FaClock />,
      FaSchool: <FaSchool />
    };
    return icons[iconName] || <FaCalendarAlt />;
  };

  const isPlusTwo = formData.applyingForGrade === '11' || formData.applyingForGrade === '12';

  return (
    <main className="overflow-hidden bg-white">

      {/* Hero Section */}
      <section className="relative py-24 px-8">
        <div className="absolute inset-0 z-0">
          <img src={studentImg} alt={t('admission.hero.altImage')} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-blue-900/95 to-blue-800/95"></div>
        </div>
        <div className="absolute top-4 left-4 z-10">
          <div className="w-12 h-8 bg-blue-700 flex items-center justify-center text-white text-xs font-bold rounded-sm shadow-lg">
            {t('admission.hero.badge')}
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
            {t('admission.hero.tagline')}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-none">
            {t('admission.hero.title')}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            {t('admission.hero.subtitle')}
          </p>
          <div className="w-24 h-1 bg-blue-400 mx-auto mt-8 rounded-full" />
        </motion.div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickInfo.map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: idx * 0.1 }}
              className="bg-blue-50 p-6 rounded-xl text-center border border-blue-100"
            >
              <div className="text-3xl text-blue-600 mb-3 flex justify-center">{getQuickInfoIcon(item.icon)}</div>
              <p className="text-sm text-gray-500 mb-1">{item.label}</p>
              <p className="font-bold text-gray-800">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Level Selection and Forms */}
      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('admission.applyTitle')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('admission.applySubtitle')}
            </p>
            <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {levelOptions.map((level) => (
              <motion.button 
                key={level.id} 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                onClick={() => { setSelectedLevel(level.id); setShowForm(true); setSelectedStream(''); }}
                className={`px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition ${
                  selectedLevel === level.id && showForm ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border border-blue-200 hover:bg-blue-50'
                }`}
              >
                {iconMap[level.icon]} {level.label}
              </motion.button>
            ))}
          </div>

          {formSubmitted && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg mb-6 text-center"
            >
              <FaCheckCircle className="inline-block mr-2 text-green-600" />
              {t('admission.form.successMessage')}
            </motion.div>
          )}

          {showForm && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-xl border border-gray-200 p-8"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                {t('admission.form.title')} - {
                  selectedLevel === 'primary' ? t('admission.levelOptions.0.label') : 
                  selectedLevel === 'lower-secondary' ? t('admission.levelOptions.1.label') : 
                  t('admission.levelOptions.2.label')
                }
              </h3>

              <form onSubmit={handleSubmit} className="space-y-8">

                {/* Personal Information */}
                <div className="border-b border-gray-200 pb-6">
                  <h4 className="text-lg font-semibold text-blue-600 mb-4 flex items-center gap-2">
                    <FaUser /> {t('admission.form.personalInfo')}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.fullName')} *</label>
                      <input 
                        type="text" 
                        name="fullName" 
                        value={formData.fullName} 
                        onChange={handleInputChange} 
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>

                    <NepaliDateField
                      label={t('admission.form.dateOfBirth')}
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleDateChange}
                      required
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.gender')} *</label>
                      <Select
                        value={formData.gender}
                        onValueChange={(val: string) => setFormData(prev => ({ ...prev, gender: val }))}
                      >
                        <SelectTrigger className="w-full border-gray-300 focus:ring-blue-500">
                          <SelectValue placeholder={t('admission.form.selectGender')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">{t('admission.form.male')}</SelectItem>
                          <SelectItem value="female">{t('admission.form.female')}</SelectItem>
                          <SelectItem value="other">{t('admission.form.other')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.nationality')} *</label>
                      <input 
                        type="text" 
                        name="nationality" 
                        value={formData.nationality} 
                        onChange={handleInputChange} 
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                  </div>
                </div>

                {/* Permanent Address */}
                <div className="border-b border-gray-200 pb-6">
                  <h4 className="text-lg font-semibold text-blue-600 mb-4 flex items-center gap-2">
                    <FaHome /> {t('admission.form.permanentAddress')}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.address')} *</label>
                      <input 
                        type="text" 
                        name="permanentAddress" 
                        value={formData.permanentAddress} 
                        onChange={handleInputChange} 
                        required
                        placeholder={t('admission.form.addressPlaceholder')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.city')} *</label>
                      <input 
                        type="text" 
                        name="permanentCity" 
                        value={formData.permanentCity} 
                        onChange={handleInputChange} 
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.district')} *</label>
                      <input 
                        type="text" 
                        name="permanentDistrict" 
                        value={formData.permanentDistrict} 
                        onChange={handleInputChange} 
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.ward')}</label>
                      <input 
                        type="text" 
                        name="permanentWard" 
                        value={formData.permanentWard} 
                        onChange={handleInputChange}
                        placeholder={t('admission.form.wardPlaceholder')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                  </div>
                </div>

                {/* Temporary Address */}
                <div className="border-b border-gray-200 pb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-blue-600 flex items-center gap-2">
                      <FaMapMarkerAlt /> {t('admission.form.temporaryAddress')}
                    </h4>
                    <label className="flex items-center gap-2 text-sm text-gray-600">
                      <input 
                        type="checkbox" 
                        checked={sameAsPermanent} 
                        onChange={handleSameAsPermanent} 
                        className="w-4 h-4 text-blue-600 rounded" 
                      />
                      <FaCopy className="text-gray-500" /> {t('admission.form.sameAsPermanent')}
                    </label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.address')} *</label>
                      <input 
                        type="text" 
                        name="temporaryAddress" 
                        value={formData.temporaryAddress} 
                        onChange={handleInputChange} 
                        required
                        placeholder={t('admission.form.addressPlaceholder')} 
                        disabled={sameAsPermanent}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.city')} *</label>
                      <input 
                        type="text" 
                        name="temporaryCity" 
                        value={formData.temporaryCity} 
                        onChange={handleInputChange} 
                        required
                        disabled={sameAsPermanent}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.district')} *</label>
                      <input 
                        type="text" 
                        name="temporaryDistrict" 
                        value={formData.temporaryDistrict} 
                        onChange={handleInputChange} 
                        required
                        disabled={sameAsPermanent}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.ward')}</label>
                      <input 
                        type="text" 
                        name="temporaryWard" 
                        value={formData.temporaryWard} 
                        onChange={handleInputChange}
                        placeholder={t('admission.form.wardPlaceholder')} 
                        disabled={sameAsPermanent}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60" 
                      />
                    </div>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="border-b border-gray-200 pb-6">
                  <h4 className="text-lg font-semibold text-blue-600 mb-4 flex items-center gap-2">
                    <FaBook /> {t('admission.form.academicInfo')}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.previousSchool')}</label>
                      <input 
                        type="text" 
                        name="previousSchool" 
                        value={formData.previousSchool} 
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.previousGrade')}</label>
                      <input 
                        type="text" 
                        name="previousGrade" 
                        value={formData.previousGrade} 
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.percentage')}</label>
                      <input 
                        type="number" 
                        name="percentage" 
                        value={formData.percentage} 
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.applyingGrade')} *</label>
                      <Select
                        value={formData.applyingForGrade}
                        onValueChange={(val: string) => {
                          setFormData(prev => ({ ...prev, applyingForGrade: val }));
                          setSelectedStream('');
                        }}
                      >
                        <SelectTrigger className="w-full border-gray-300 focus:ring-blue-500">
                          <SelectValue placeholder={t('admission.form.selectGrade')} />
                        </SelectTrigger>
                        <SelectContent>
                          {getGradeOptions().map(grade => (
                            <SelectItem key={grade} value={grade}>{t('admission.form.grade')} {grade}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Stream Selection for +2 */}
                {isPlusTwo && (
                  <div className="border-b border-gray-200 pb-6">
                    <h4 className="text-lg font-semibold text-blue-600 mb-4 flex items-center gap-2">
                      <FaGraduationCap /> {t('admission.form.selectStream')}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {streamOptions.map((stream) => (
                        <motion.div 
                          key={stream.id} 
                          whileHover={{ scale: 1.02 }} 
                          onClick={() => setSelectedStream(stream.id)}
                          className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                            selectedStream === stream.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          <div className="flex flex-col items-center text-center">
                            <div className={`text-3xl mb-2 ${selectedStream === stream.id ? 'text-blue-600' : 'text-gray-600'}`}>
                              {iconMap[stream.icon]}
                            </div>
                            <h5 className="font-bold text-gray-800">{stream.label}</h5>
                            <p className="text-xs text-gray-500 mt-1">{stream.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Parent/Guardian Information */}
                <div className="border-b border-gray-200 pb-6">
                  <h4 className="text-lg font-semibold text-blue-600 mb-4 flex items-center gap-2">
                    <FaUserGraduate /> {t('admission.form.parentInfo')}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.fatherName')} *</label>
                      <input 
                        type="text" 
                        name="fatherName" 
                        value={formData.fatherName} 
                        onChange={handleInputChange} 
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.fatherOccupation')}</label>
                      <input 
                        type="text" 
                        name="fatherOccupation" 
                        value={formData.fatherOccupation} 
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.fatherPhone')}</label>
                      <input 
                        type="tel" 
                        name="fatherPhone" 
                        value={formData.fatherPhone} 
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.motherName')} *</label>
                      <input 
                        type="text" 
                        name="motherName" 
                        value={formData.motherName} 
                        onChange={handleInputChange} 
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.motherOccupation')}</label>
                      <input 
                        type="text" 
                        name="motherOccupation" 
                        value={formData.motherOccupation} 
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.form.motherPhone')}</label>
                      <input 
                        type="tel" 
                        name="motherPhone" 
                        value={formData.motherPhone} 
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                  </div>
                </div>

                {/* File Upload Section */}
                <div className="border-b border-gray-200 pb-6">
                  <h4 className="text-lg font-semibold text-blue-600 mb-4 flex items-center gap-2">
                    <FaCloudUploadAlt /> {t('admission.form.uploadDocuments')}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Student Image */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('admission.form.studentPhoto')} * <span className="text-xs text-gray-500">{t('admission.form.imageSizeLimit')}</span>
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition">
                        {uploadedFiles.studentImage ? (
                          <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2">
                              <FaImage className="text-blue-600 text-xl" />
                              <div className="text-left">
                                <p className="text-sm font-medium text-gray-700 truncate max-w-30">{uploadedFiles.studentImage.name}</p>
                                <p className="text-xs text-gray-500">{(uploadedFiles.studentImage.size / 1024).toFixed(2)} KB</p>
                              </div>
                            </div>
                            <button type="button" onClick={() => handleRemoveFile('studentImage')} className="text-red-600 hover:text-red-700">
                              <FaTrash />
                            </button>
                          </div>
                        ) : (
                          <label className="cursor-pointer block">
                            <input 
                              id="studentImage" 
                              type="file" 
                              accept="image/jpeg,image/png,image/jpg" 
                              onChange={(e) => handleFileChange(e, 'studentImage')} 
                              className="hidden" 
                            />
                            <FaCloudUploadAlt className="text-4xl text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">{t('admission.form.clickToUpload')}</p>
                            <p className="text-xs text-gray-400 mt-1">{t('admission.form.imageFormat')}</p>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Birth Certificate */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('admission.form.birthCertificate')} * <span className="text-xs text-gray-500">{t('admission.form.pdfSizeLimit')}</span>
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition">
                        {uploadedFiles.birthCertificate ? (
                          <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2">
                              {uploadedFiles.birthCertificate.type === 'application/pdf' ? 
                                <FaFilePdf className="text-red-600 text-xl" /> : 
                                <FaImage className="text-blue-600 text-xl" />
                              }
                              <div className="text-left">
                                <p className="text-sm font-medium text-gray-700 truncate max-w-30">{uploadedFiles.birthCertificate.name}</p>
                                <p className="text-xs text-gray-500">{(uploadedFiles.birthCertificate.size / 1024).toFixed(2)} KB</p>
                              </div>
                            </div>
                            <button type="button" onClick={() => handleRemoveFile('birthCertificate')} className="text-red-600 hover:text-red-700">
                              <FaTrash />
                            </button>
                          </div>
                        ) : (
                          <label className="cursor-pointer block">
                            <input 
                              id="birthCertificate" 
                              type="file" 
                              accept=".pdf,image/jpeg,image/png,image/jpg" 
                              onChange={(e) => handleFileChange(e, 'birthCertificate')} 
                              className="hidden" 
                            />
                            <FaCloudUploadAlt className="text-4xl text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">{t('admission.form.clickToUpload')}</p>
                            <p className="text-xs text-gray-400 mt-1">{t('admission.form.pdfFormat')}</p>
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Marksheet */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('admission.form.marksheet')} {selectedLevel === 'secondary' ? '*' : `(${t('admission.form.optional')})`}
                        <span className="text-xs text-gray-500 ml-1">{t('admission.form.pdfSizeLimit')}</span>
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition">
                        {uploadedFiles.marksheet ? (
                          <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2">
                              {uploadedFiles.marksheet.type === 'application/pdf' ? 
                                <FaFilePdf className="text-red-600 text-xl" /> : 
                                <FaImage className="text-blue-600 text-xl" />
                              }
                              <div className="text-left">
                                <p className="text-sm font-medium text-gray-700 truncate max-w-30">{uploadedFiles.marksheet.name}</p>
                                <p className="text-xs text-gray-500">{(uploadedFiles.marksheet.size / 1024).toFixed(2)} KB</p>
                              </div>
                            </div>
                            <button type="button" onClick={() => handleRemoveFile('marksheet')} className="text-red-600 hover:text-red-700">
                              <FaTrash />
                            </button>
                          </div>
                        ) : (
                          <label className="cursor-pointer block">
                            <input 
                              id="marksheet" 
                              type="file" 
                              accept=".pdf,image/jpeg,image/png,image/jpg" 
                              onChange={(e) => handleFileChange(e, 'marksheet')} 
                              className="hidden" 
                            />
                            <FaCloudUploadAlt className="text-4xl text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">{t('admission.form.clickToUpload')}</p>
                            <p className="text-xs text-gray-400 mt-1">{t('admission.form.pdfFormat')}</p>
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex gap-4">
                  <button 
                    type="submit" 
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-700 transition"
                  >
                    {t('admission.form.submitButton')} <FaArrowRight />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setShowForm(false)} 
                    className="border border-gray-300 text-gray-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-50 transition"
                  >
                    {t('admission.form.cancelButton')}
                  </button>
                </div>

              </form>
            </motion.div>
          )}
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('admission.processTitle')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('admission.processSubtitle')}</p>
            <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
          </motion.div>
          <div className="grid md:grid-cols-5 gap-4">
            {admissionSteps.map((step, index) => (
              <motion.div 
                key={step.step} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: step.step * 0.1 }}
                className="relative bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center"
              >
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {step.step}
                </div>
                <div className="text-3xl text-blue-600 mb-3 flex justify-center">{stepIcons[index]}</div>
                <h3 className="font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-xs text-gray-500">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('admission.feeTitle')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('admission.feeSubtitle')}</p>
            <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
          </motion.div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="p-3 text-left">{t('admission.feeTable.grade')}</th>
                  <th className="p-3 text-left">{t('admission.feeTable.admissionFee')}</th>
                  <th className="p-3 text-left">{t('admission.feeTable.tuitionFee')}</th>
                  <th className="p-3 text-left">{t('admission.feeTable.examFee')}</th>
                  <th className="p-3 text-left">{t('admission.feeTable.total')}</th>
                </tr>
              </thead>
              <tbody>
                {feeStructure.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-3 font-semibold">{item.grade}</td>
                    <td className="p-3">{item.admissionFee}</td>
                    <td className="p-3">{item.tuitionFee}</td>
                    <td className="p-3">{item.examFee}</td>
                    <td className="p-3 font-bold text-blue-600">{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4">{t('admission.feeNote')}</p>
        </div>
      </section>

      {/* Important Dates and Documents */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl">
                <FaCalendarAlt />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{t('admission.importantDatesTitle')}</h2>
            </div>
            <div className="space-y-4">
              {importantDates.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">{item.event}</span>
                  <span className="text-blue-600 font-semibold text-sm">{item.date}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl">
                <FaClipboardList />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{t('admission.documentsTitle')}</h2>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <ul className="space-y-3">
                {requiredDocuments.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <FaCheckCircle className="text-green-500 mt-1 shrink-0" />
                    <span className="text-gray-600 text-sm">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('admission.scholarshipTitle')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('admission.scholarshipSubtitle')}</p>
            <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {scholarships.map((scholarship, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
              >
                <FaGraduationCap className="text-3xl text-blue-600 mb-3" />
                <p className="text-gray-800 font-medium">{scholarship}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('admission.contactTitle')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('admission.contactSubtitle')}</p>
            <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              className="bg-blue-50 p-6 rounded-xl text-center"
            >
              <FaPhone className="text-3xl text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 mb-2">{t('admission.contact.call')}</h3>
              <p className="text-gray-600">01-4XXXXXX</p>
              <p className="text-gray-600">01-4XXXXXX</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.1 }} 
              className="bg-blue-50 p-6 rounded-xl text-center"
            >
              <FaEnvelope className="text-3xl text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 mb-2">{t('admission.contact.email')}</h3>
              <p className="text-gray-600">admission@school.edu.np</p>
              <p className="text-gray-600">info@school.edu.np</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.2 }} 
              className="bg-blue-50 p-6 rounded-xl text-center"
            >
              <FaMapMarkerAlt className="text-3xl text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-800 mb-2">{t('admission.contact.visit')}</h3>
              <p className="text-gray-600">Kathmandu, Nepal</p>
              <p className="text-gray-600">{t('admission.contact.hours')}</p>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Admission;