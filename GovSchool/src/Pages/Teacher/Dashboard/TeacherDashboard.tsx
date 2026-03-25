import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  FaTasks, FaBell, FaEnvelope, FaUserCircle, FaSignOutAlt,
  FaPlus, FaEdit, FaTrash, FaGraduationCap, FaClipboardList,
  FaFilePdf, FaDownload,
} from 'react-icons/fa';
import { GiMineralPearls, GiTeacher, GiNotebook } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Interfaces
interface Notice {
  id: string;
  title: string;
  content: string;
  targetClasses: string[];
  targetSections: string[];
  date: string;
  author: string;
}

interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  targetClasses: string[];
  targetSections: string[];
  dueDate: string;
  totalMarks: number;
  attachments: string[];
  datePosted: string;
}

interface Note {
  id: string;
  title: string;
  content: string;
  subject: string;
  targetClasses: string[];
  targetSections: string[];
  fileUrl?: string;
  datePosted: string;
}

interface StudentMark {
  studentId: string;
  studentName: string;
  rollNumber: number;
  marks: number;
  totalMarks: number;
  percentage: number;
  grade: string;
  remarks?: string;
}

interface ExamResult {
  id: string;
  examName: string;
  subject: string;
  class: string;
  section: string;
  date: string;
  totalMarks: number;
  passMarks: number;
  students: StudentMark[];
}

const TeacherDashboard = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('notices');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [selectedFilterClass, setSelectedFilterClass] = useState('10');
  const [selectedFilterSection, setSelectedFilterSection] = useState('all');

  // Modal states
  const [showNoticeModal, setShowNoticeModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  
  // Multi-select states
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);

  // Available options
  const availableClasses = ['9', '10', '11', '12'];
  const availableSections = ['A', 'B', 'C'];

  // Sample data
  const teacherInfo = {
    name: t('teacherDashboard.teacher.name', 'Krishna Prasad Sharma'),
    subject: t('teacherDashboard.teacher.subject', 'Mathematics'),
    classes: ["10 A", "10 B", "9 A", "9 B"],
    email: "krishna.sharma@school.edu.np",
    employeeId: "TCH-2024-0123"
  };

  // Sample students data
  const [students] = useState([
    { id: "S001", name: "Ram Thapa", class: "10", section: "A", rollNumber: 1 },
    { id: "S002", name: "Sita Sharma", class: "10", section: "A", rollNumber: 2 },
    { id: "S003", name: "Hari Adhikari", class: "10", section: "A", rollNumber: 3 },
    { id: "S004", name: "Gita Poudel", class: "10", section: "B", rollNumber: 1 },
    { id: "S005", name: "Krishna KC", class: "9", section: "A", rollNumber: 1 },
  ]);

  // Notices state
  const [notices, setNotices] = useState<Notice[]>([
    {
      id: "1",
      title: t('teacherDashboard.notices.examples.parentMeeting.title', 'Parent-Teacher Meeting'),
      content: t('teacherDashboard.notices.examples.parentMeeting.content', 'Parent-Teacher meeting for class 10 will be held on Saturday.'),
      targetClasses: ["10"],
      targetSections: ["A"],
      date: "2081/01/15",
      author: teacherInfo.name
    },
    {
      id: "2",
      title: t('teacherDashboard.notices.examples.examSchedule.title', 'Exam Schedule'),
      content: t('teacherDashboard.notices.examples.examSchedule.content', 'First term exam schedule for class 10 has been published.'),
      targetClasses: ["10"],
      targetSections: ["B"],
      date: "2081/01/10",
      author: teacherInfo.name
    }
  ]);

  // Assignments state
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: "A1",
      title: t('teacherDashboard.assignments.examples.quadratic.title', 'Quadratic Equations Exercise'),
      description: t('teacherDashboard.assignments.examples.quadratic.description', 'Solve problems 1-20 from Chapter 4'),
      subject: teacherInfo.subject,
      targetClasses: ["10"],
      targetSections: ["A"],
      dueDate: "2081/01/25",
      totalMarks: 20,
      attachments: [],
      datePosted: "2081/01/15"
    }
  ]);

  // Notes state
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "N1",
      title: t('teacherDashboard.notes.examples.quadratic.title', 'Quadratic Equations Summary'),
      content: t('teacherDashboard.notes.examples.quadratic.content', 'Complete notes on quadratic equations with examples'),
      subject: teacherInfo.subject,
      targetClasses: ["10"],
      targetSections: ["A"],
      datePosted: "2081/01/14"
    },
    {
      id: "N2",
      title: t('teacherDashboard.notes.examples.trigonometry.title', 'Trigonometry Formulas'),
      content: t('teacherDashboard.notes.examples.trigonometry.content', 'All important trigonometric formulas for class 10'),
      subject: teacherInfo.subject,
      targetClasses: ["10"],
      targetSections: ["B"],
      datePosted: "2081/01/12"
    }
  ]);

  // Results state
  const [results, setResults] = useState<ExamResult[]>([
    {
      id: "R1",
      examName: "First Term Exam",
      subject: "Mathematics",
      class: "10",
      section: "A",
      date: "2081/01/15",
      totalMarks: 100,
      passMarks: 35,
      students: [
        { studentId: "S001", studentName: "Ram Thapa", rollNumber: 1, marks: 85, totalMarks: 100, percentage: 85, grade: "A" },
        { studentId: "S002", studentName: "Sita Sharma", rollNumber: 2, marks: 92, totalMarks: 100, percentage: 92, grade: "A+" },
        { studentId: "S003", studentName: "Hari Adhikari", rollNumber: 3, marks: 78, totalMarks: 100, percentage: 78, grade: "B+" }
      ]
    },
    {
      id: "R2",
      examName: "First Term Exam",
      subject: "Mathematics",
      class: "10",
      section: "B",
      date: "2081/01/15",
      totalMarks: 100,
      passMarks: 35,
      students: [
        { studentId: "S004", studentName: "Gita Poudel", rollNumber: 1, marks: 88, totalMarks: 100, percentage: 88, grade: "A" }
      ]
    }
  ]);

  const notifications = [
    { id: 1, message: t('teacherDashboard.notifications.meeting', 'Staff meeting at 3 PM today'), time: t('teacherDashboard.notifications.time.1hour', '1 hour ago') },
    { id: 2, message: t('teacherDashboard.notifications.circular', 'New circular from principal\'s office'), time: t('teacherDashboard.notifications.time.3hours', '3 hours ago') },
    { id: 3, message: t('teacherDashboard.notifications.examSchedule', 'Exam schedule published'), time: t('teacherDashboard.notifications.time.1day', '1 day ago') }
  ];

  // Filter functions
  const getFilteredNotices = () => {
    return notices.filter(n => 
      n.targetClasses.includes(selectedFilterClass) && 
      (selectedFilterSection === 'all' || n.targetSections.includes(selectedFilterSection))
    );
  };

  const getFilteredAssignments = () => {
    return assignments.filter(a => 
      a.targetClasses.includes(selectedFilterClass) && 
      (selectedFilterSection === 'all' || a.targetSections.includes(selectedFilterSection))
    );
  };

  const getFilteredNotes = () => {
    return notes.filter(n => 
      n.targetClasses.includes(selectedFilterClass) && 
      (selectedFilterSection === 'all' || n.targetSections.includes(selectedFilterSection))
    );
  };

  const getFilteredResults = () => {
    return results.filter(r => 
      r.class === selectedFilterClass && 
      (selectedFilterSection === 'all' || r.section === selectedFilterSection)
    );
  };

  const getFilteredStudents = () => {
    return students.filter(s => 
      s.class === selectedFilterClass && 
      (selectedFilterSection === 'all' || s.section === selectedFilterSection)
    );
  };

  // Helper function to toggle selection
  const toggleClass = (className: string) => {
    setSelectedClasses(prev => 
      prev.includes(className) 
        ? prev.filter(c => c !== className)
        : [...prev, className]
    );
  };

  const toggleSection = (section: string) => {
    setSelectedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const selectAllClasses = () => {
    setSelectedClasses(availableClasses);
  };

  const selectAllSections = () => {
    setSelectedSections(availableSections);
  };

  const clearAllClasses = () => {
    setSelectedClasses([]);
  };

  const clearAllSections = () => {
    setSelectedSections([]);
  };

  // CRUD Handlers
  const handleCreateNotice = (notice: Partial<Notice>) => {
    if (selectedClasses.length === 0 || selectedSections.length === 0) {
      alert(t('teacherDashboard.alerts.selectClassSection', 'Please select at least one class and section'));
      return;
    }
    const newNotice: Notice = {
      id: Date.now().toString(),
      title: notice.title || '',
      content: notice.content || '',
      targetClasses: selectedClasses,
      targetSections: selectedSections,
      date: new Date().toLocaleDateString('en-CA'),
      author: teacherInfo.name,
      ...notice
    };
    setNotices([...notices, newNotice]);
    setShowNoticeModal(false);
    setSelectedClasses([]);
    setSelectedSections([]);
  };

  const handleUpdateNotice = (id: string, updatedNotice: Partial<Notice>) => {
    setNotices(notices.map(n => n.id === id ? { ...n, ...updatedNotice } : n));
    setEditingItem(null);
    setShowNoticeModal(false);
    setSelectedClasses([]);
    setSelectedSections([]);
  };

  const handleDeleteNotice = (id: string) => {
    setNotices(notices.filter(n => n.id !== id));
    setDeleteConfirm(null);
  };

  const handleCreateAssignment = (assignment: Partial<Assignment>) => {
    if (selectedClasses.length === 0 || selectedSections.length === 0) {
      alert(t('teacherDashboard.alerts.selectClassSection', 'Please select at least one class and section'));
      return;
    }
    const newAssignment: Assignment = {
      id: Date.now().toString(),
      title: assignment.title || '',
      description: assignment.description || '',
      subject: assignment.subject || teacherInfo.subject,
      targetClasses: selectedClasses,
      targetSections: selectedSections,
      dueDate: assignment.dueDate || '',
      totalMarks: assignment.totalMarks || 0,
      attachments: [],
      datePosted: new Date().toLocaleDateString('en-CA'),
      ...assignment
    };
    setAssignments([...assignments, newAssignment]);
    setShowAssignmentModal(false);
    setSelectedClasses([]);
    setSelectedSections([]);
  };

  const handleCreateNote = (note: Partial<Note>) => {
    if (selectedClasses.length === 0 || selectedSections.length === 0) {
      alert(t('teacherDashboard.alerts.selectClassSection', 'Please select at least one class and section'));
      return;
    }
    const newNote: Note = {
      id: Date.now().toString(),
      title: note.title || '',
      content: note.content || '',
      subject: note.subject || teacherInfo.subject,
      targetClasses: selectedClasses,
      targetSections: selectedSections,
      datePosted: new Date().toLocaleDateString('en-CA'),
      ...note
    };
    setNotes([...notes, newNote]);
    setShowNoteModal(false);
    setSelectedClasses([]);
    setSelectedSections([]);
  };

  const handleCreateResult = (resultData: Partial<ExamResult>) => {
    const newResult: ExamResult = {
      id: Date.now().toString(),
      examName: resultData.examName || '',
      subject: resultData.subject || teacherInfo.subject,
      class: selectedFilterClass,
      section: selectedFilterSection === 'all' ? 'A' : selectedFilterSection,
      date: new Date().toLocaleDateString('en-CA'),
      totalMarks: resultData.totalMarks || 0,
      passMarks: resultData.passMarks || 0,
      students: resultData.students || []
    };
    setResults([...results, newResult]);
    setShowResultModal(false);
  };

  // Helper function to get grade label
  const getGradeLabel = (grade: string) => {
    return t(`teacherDashboard.grades.${grade}`, grade);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <GiMineralPearls className="text-2xl text-blue-600" />
            <span className="font-bold text-gray-800">{t('teacherDashboard.header.title', 'Teacher Portal')}</span>
          </Link>

          <div className="hidden md:block flex-1 max-w-md mx-4">
            <div className="relative">
              <input
                type="text"
                placeholder={t('teacherDashboard.search.placeholder', 'Search...')}
                className="w-full px-4 py-2 pl-10 bg-gray-100 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <FaTasks className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition"
              >
                <FaBell className="text-xl" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-40"
                >
                  <div className="p-3 bg-gray-50 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-800">{t('teacherDashboard.notifications.title', 'Notifications')}</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-3 hover:bg-gray-50 border-b border-gray-100">
                        <p className="text-sm text-gray-800">{notif.message}</p>
                        <span className="text-xs text-gray-500">{notif.time}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Messages */}
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition">
              <FaEnvelope className="text-xl" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
            </button>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-lg transition"
              >
                <div className="w-8 h-8 bg-linear-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                  <FaUserCircle className="text-xl" />
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">{teacherInfo.name}</span>
              </button>

              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-40"
                >
                  <div className="p-4 bg-linear-to-r from-blue-500 to-purple-500 text-white">
                    <p className="font-semibold">{teacherInfo.name}</p>
                    <p className="text-xs opacity-90">{teacherInfo.email}</p>
                  </div>
                  <div className="p-2">
                    <button className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg text-sm text-red-600 w-full text-left">
                      <FaSignOutAlt /> {t('teacherDashboard.profile.logout', 'Logout')}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg min-h-screen border-r border-gray-200">
          <nav className="p-4">
            <ul className="space-y-1">
              {[
                { id: 'notices', icon: <FaClipboardList />, label: t('teacherDashboard.tabs.notices', 'Notices') },
                { id: 'assignments', icon: <FaTasks />, label: t('teacherDashboard.tabs.assignments', 'Assignments') },
                { id: 'notes', icon: <GiNotebook />, label: t('teacherDashboard.tabs.notes', 'Notes') },
                { id: 'results', icon: <FaGraduationCap />, label: t('teacherDashboard.tabs.results', 'Results') }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <GiTeacher className="text-2xl text-blue-600" />
              <div>
                <p className="text-sm font-semibold text-gray-800">{teacherInfo.name}</p>
                <p className="text-xs text-gray-500">{t('teacherDashboard.profile.id', 'ID')}: {teacherInfo.employeeId}</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Dashboard Area */}
        <div className="flex-1 p-6">
          {/* Class and Section Filter */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6">
            <div className="flex items-center gap-4">
              <select
                value={selectedFilterClass}
                onChange={(e) => setSelectedFilterClass(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="9">{t('teacherDashboard.filter.class', 'Class')} 9</option>
                <option value="10">{t('teacherDashboard.filter.class', 'Class')} 10</option>
                <option value="11">{t('teacherDashboard.filter.class', 'Class')} 11</option>
                <option value="12">{t('teacherDashboard.filter.class', 'Class')} 12</option>
              </select>
              <select
                value={selectedFilterSection}
                onChange={(e) => setSelectedFilterSection(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">{t('teacherDashboard.filter.allSections', 'All Sections')}</option>
                <option value="A">{t('teacherDashboard.filter.section', 'Section')} A</option>
                <option value="B">{t('teacherDashboard.filter.section', 'Section')} B</option>
                <option value="C">{t('teacherDashboard.filter.section', 'Section')} C</option>
              </select>
            </div>
          </div>

          {/* Notices Tab */}
          {activeTab === 'notices' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="font-semibold text-gray-800">
                  {t('teacherDashboard.notices.title', 'Notices')} {t('teacherDashboard.filter.for', 'for')} {t('teacherDashboard.filter.class', 'Class')} {selectedFilterClass} {selectedFilterSection !== 'all' ? `- ${t('teacherDashboard.filter.section', 'Section')} ${selectedFilterSection}` : ''}
                </h2>
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setSelectedClasses([]);
                    setSelectedSections([]);
                    setShowNoticeModal(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700"
                >
                  <FaPlus /> {t('teacherDashboard.notices.create', 'Create Notice')}
                </button>
              </div>
              <div className="p-4">
                {getFilteredNotices().length === 0 ? (
                  <p className="text-center text-gray-500 py-8">{t('teacherDashboard.notices.noNotices', 'No notices found')}</p>
                ) : (
                  <div className="space-y-4">
                    {getFilteredNotices().map((notice) => (
                      <div key={notice.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-gray-800">{notice.title}</h3>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setEditingItem(notice);
                                setShowNoticeModal(true);
                              }}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(notice.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{notice.content}</p>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{t('teacherDashboard.notices.target', 'Target')}: {notice.targetClasses.join(', ')} - {t('teacherDashboard.notices.sections', 'Sections')} {notice.targetSections.join(', ')}</span>
                          <span>{t('teacherDashboard.notices.posted', 'Posted')}: {notice.date}</span>
                          <span>{t('teacherDashboard.notices.by', 'By')}: {notice.author}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Assignments Tab */}
          {activeTab === 'assignments' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="font-semibold text-gray-800">
                  {t('teacherDashboard.assignments.title', 'Assignments')} {t('teacherDashboard.filter.for', 'for')} {t('teacherDashboard.filter.class', 'Class')} {selectedFilterClass} {selectedFilterSection !== 'all' ? `- ${t('teacherDashboard.filter.section', 'Section')} ${selectedFilterSection}` : ''}
                </h2>
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setSelectedClasses([]);
                    setSelectedSections([]);
                    setShowAssignmentModal(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700"
                >
                  <FaPlus /> {t('teacherDashboard.assignments.create', 'Create Assignment')}
                </button>
              </div>
              <div className="p-4">
                {getFilteredAssignments().length === 0 ? (
                  <p className="text-center text-gray-500 py-8">{t('teacherDashboard.assignments.noAssignments', 'No assignments found')}</p>
                ) : (
                  <div className="space-y-4">
                    {getFilteredAssignments().map((assignment) => (
                      <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-800">{assignment.title}</h3>
                            <p className="text-sm text-gray-600">{assignment.subject}</p>
                          </div>
                          <div className="flex gap-2">
                            <button className="text-blue-600 hover:text-blue-700">
                              <FaEdit />
                            </button>
                            <button className="text-red-600 hover:text-red-700">
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{assignment.description}</p>
                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-2">
                          <span>{t('teacherDashboard.assignments.due', 'Due')}: {assignment.dueDate}</span>
                          <span>{t('teacherDashboard.assignments.marks', 'Marks')}: {assignment.totalMarks}</span>
                          <span>{t('teacherDashboard.assignments.posted', 'Posted')}: {assignment.datePosted}</span>
                          <span>{t('teacherDashboard.assignments.target', 'Target')}: {t('teacherDashboard.filter.class', 'Class')} {assignment.targetClasses.join(', ')} - {t('teacherDashboard.filter.section', 'Sec')} {assignment.targetSections.join(', ')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Notes Tab */}
          {activeTab === 'notes' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="font-semibold text-gray-800">
                  {t('teacherDashboard.notes.title', 'Notes')} {t('teacherDashboard.filter.for', 'for')} {t('teacherDashboard.filter.class', 'Class')} {selectedFilterClass} {selectedFilterSection !== 'all' ? `- ${t('teacherDashboard.filter.section', 'Section')} ${selectedFilterSection}` : ''}
                </h2>
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setSelectedClasses([]);
                    setSelectedSections([]);
                    setShowNoteModal(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700"
                >
                  <FaPlus /> {t('teacherDashboard.notes.create', 'Create Note')}
                </button>
              </div>
              <div className="p-4">
                {getFilteredNotes().length === 0 ? (
                  <p className="text-center text-gray-500 py-8">{t('teacherDashboard.notes.noNotes', 'No notes found')}</p>
                ) : (
                  <div className="space-y-4">
                    {getFilteredNotes().map((note) => (
                      <div key={note.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-800">{note.title}</h3>
                            <p className="text-sm text-gray-600">{note.subject}</p>
                          </div>
                          <div className="flex gap-2">
                            <button className="text-blue-600 hover:text-blue-700">
                              <FaEdit />
                            </button>
                            <button className="text-red-600 hover:text-red-700">
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{note.content}</p>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{t('teacherDashboard.notes.target', 'Target')}: {t('teacherDashboard.filter.class', 'Class')} {note.targetClasses.join(', ')} - {t('teacherDashboard.filter.section', 'Sec')} {note.targetSections.join(', ')}</span>
                          <span>{t('teacherDashboard.notes.posted', 'Posted')}: {note.datePosted}</span>
                          <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                            <FaFilePdf /> PDF
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Results Tab */}
          {activeTab === 'results' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="font-semibold text-gray-800">
                  {t('teacherDashboard.results.title', 'Results')} {t('teacherDashboard.filter.for', 'for')} {t('teacherDashboard.filter.class', 'Class')} {selectedFilterClass} {selectedFilterSection !== 'all' ? `- ${t('teacherDashboard.filter.section', 'Section')} ${selectedFilterSection}` : ''}
                </h2>
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setShowResultModal(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700"
                >
                  <FaPlus /> {t('teacherDashboard.results.add', 'Add Result')}
                </button>
              </div>
              <div className="p-4">
                {getFilteredResults().length === 0 ? (
                  <p className="text-center text-gray-500 py-8">{t('teacherDashboard.results.noResults', 'No results found')}</p>
                ) : (
                  <div className="space-y-6">
                    {getFilteredResults().map((result) => (
                      <div key={result.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-800">{result.examName} - {result.subject}</h3>
                            <p className="text-xs text-gray-500">
                              {t('teacherDashboard.results.date', 'Date')}: {result.date} | {t('teacherDashboard.results.total', 'Total')}: {result.totalMarks} | {t('teacherDashboard.results.pass', 'Pass')}: {result.passMarks}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button className="text-blue-600 hover:text-blue-700">
                              <FaEdit />
                            </button>
                            <button className="text-red-600 hover:text-red-700">
                              <FaTrash />
                            </button>
                            <button className="text-green-600 hover:text-green-700">
                              <FaDownload />
                            </button>
                          </div>
                        </div>
                        
                        {/* Student Results Table */}
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t('teacherDashboard.results.roll', 'Roll')}</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t('teacherDashboard.results.student', 'Student')}</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t('teacherDashboard.results.marks', 'Marks')}</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">%</th>
                                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">{t('teacherDashboard.results.grade', 'Grade')}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                              {result.students.map((student) => (
                                <tr key={student.studentId}>
                                  <td className="px-3 py-2 text-sm">{student.rollNumber}</td>
                                  <td className="px-3 py-2 text-sm">{student.studentName}</td>
                                  <td className="px-3 py-2">
                                    <span className={`text-sm font-medium ${
                                      student.marks >= result.passMarks ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                      {student.marks}/{result.totalMarks}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2 text-sm">{student.percentage}%</td>
                                  <td className="px-3 py-2">
                                    <span className={`text-sm font-bold ${
                                      student.grade.startsWith('A') ? 'text-green-600' :
                                      student.grade.startsWith('B') ? 'text-blue-600' :
                                      'text-yellow-600'
                                    }`}>
                                      {getGradeLabel(student.grade)}
                                    </span>
                                   </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Notice Modal */}
      {showNoticeModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {editingItem ? t('teacherDashboard.modals.notice.edit', 'Edit Notice') : t('teacherDashboard.modals.notice.create', 'Create Notice')}
            </h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const noticeData = {
                title: formData.get('title') as string,
                content: formData.get('content') as string
              };
              if (editingItem) {
                handleUpdateNotice(editingItem.id, noticeData);
              } else {
                handleCreateNotice(noticeData);
              }
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.notice.title', 'Title')}</label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={editingItem?.title}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.notice.content', 'Content')}</label>
                  <textarea
                    name="content"
                    defaultValue={editingItem?.content}
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Multi-select Classes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('teacherDashboard.modals.targetClasses', 'Target Classes')} *</label>
                  <div className="flex gap-2 mb-2">
                    <button
                      type="button"
                      onClick={selectAllClasses}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100"
                    >
                      {t('teacherDashboard.modals.selectAll', 'Select All')}
                    </button>
                    <button
                      type="button"
                      onClick={clearAllClasses}
                      className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded hover:bg-gray-100"
                    >
                      {t('teacherDashboard.modals.clearAll', 'Clear All')}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableClasses.map((className) => (
                      <button
                        key={className}
                        type="button"
                        onClick={() => toggleClass(className)}
                        className={`px-3 py-2 rounded-lg border text-sm font-medium transition ${
                          selectedClasses.includes(className)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                        }`}
                      >
                        {t('teacherDashboard.filter.class', 'Class')} {className}
                      </button>
                    ))}
                  </div>
                  {selectedClasses.length > 0 && (
                    <p className="text-xs text-gray-500 mt-2">{t('teacherDashboard.modals.selected', 'Selected')}: {selectedClasses.join(', ')}</p>
                  )}
                </div>

                {/* Multi-select Sections */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('teacherDashboard.modals.targetSections', 'Target Sections')} *</label>
                  <div className="flex gap-2 mb-2">
                    <button
                      type="button"
                      onClick={selectAllSections}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100"
                    >
                      {t('teacherDashboard.modals.selectAll', 'Select All')}
                    </button>
                    <button
                      type="button"
                      onClick={clearAllSections}
                      className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded hover:bg-gray-100"
                    >
                      {t('teacherDashboard.modals.clearAll', 'Clear All')}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableSections.map((section) => (
                      <button
                        key={section}
                        type="button"
                        onClick={() => toggleSection(section)}
                        className={`px-3 py-2 rounded-lg border text-sm font-medium transition ${
                          selectedSections.includes(section)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                        }`}
                      >
                        {t('teacherDashboard.filter.section', 'Section')} {section}
                      </button>
                    ))}
                  </div>
                  {selectedSections.length > 0 && (
                    <p className="text-xs text-gray-500 mt-2">{t('teacherDashboard.modals.selected', 'Selected')}: {selectedSections.join(', ')}</p>
                  )}
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowNoticeModal(false);
                      setSelectedClasses([]);
                      setSelectedSections([]);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
                  >
                    {t('teacherDashboard.modals.cancel', 'Cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    {editingItem ? t('teacherDashboard.modals.update', 'Update') : t('teacherDashboard.modals.create', 'Create')}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Assignment Modal */}
      {showAssignmentModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">{t('teacherDashboard.modals.assignment.create', 'Create Assignment')}</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const assignmentData = {
                title: formData.get('title') as string,
                description: formData.get('description') as string,
                subject: formData.get('subject') as string,
                dueDate: formData.get('dueDate') as string,
                totalMarks: parseInt(formData.get('totalMarks') as string)
              };
              handleCreateAssignment(assignmentData);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.assignment.title', 'Title')}</label>
                  <input
                    type="text"
                    name="title"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.assignment.subject', 'Subject')}</label>
                  <input
                    type="text"
                    name="subject"
                    defaultValue={teacherInfo.subject}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.assignment.description', 'Description')}</label>
                  <textarea
                    name="description"
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.assignment.dueDate', 'Due Date')}</label>
                    <input
                      type="date"
                      name="dueDate"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.assignment.totalMarks', 'Total Marks')}</label>
                    <input
                      type="number"
                      name="totalMarks"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Multi-select Classes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('teacherDashboard.modals.targetClasses', 'Target Classes')} *</label>
                  <div className="flex gap-2 mb-2">
                    <button
                      type="button"
                      onClick={selectAllClasses}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100"
                    >
                      {t('teacherDashboard.modals.selectAll', 'Select All')}
                    </button>
                    <button
                      type="button"
                      onClick={clearAllClasses}
                      className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded hover:bg-gray-100"
                    >
                      {t('teacherDashboard.modals.clearAll', 'Clear All')}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableClasses.map((className) => (
                      <button
                        key={className}
                        type="button"
                        onClick={() => toggleClass(className)}
                        className={`px-3 py-2 rounded-lg border text-sm font-medium transition ${
                          selectedClasses.includes(className)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                        }`}
                      >
                        {t('teacherDashboard.filter.class', 'Class')} {className}
                      </button>
                    ))}
                  </div>
                  {selectedClasses.length > 0 && (
                    <p className="text-xs text-gray-500 mt-2">{t('teacherDashboard.modals.selected', 'Selected')}: {selectedClasses.join(', ')}</p>
                  )}
                </div>

                {/* Multi-select Sections */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('teacherDashboard.modals.targetSections', 'Target Sections')} *</label>
                  <div className="flex gap-2 mb-2">
                    <button
                      type="button"
                      onClick={selectAllSections}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100"
                    >
                      {t('teacherDashboard.modals.selectAll', 'Select All')}
                    </button>
                    <button
                      type="button"
                      onClick={clearAllSections}
                      className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded hover:bg-gray-100"
                    >
                      {t('teacherDashboard.modals.clearAll', 'Clear All')}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableSections.map((section) => (
                      <button
                        key={section}
                        type="button"
                        onClick={() => toggleSection(section)}
                        className={`px-3 py-2 rounded-lg border text-sm font-medium transition ${
                          selectedSections.includes(section)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                        }`}
                      >
                        {t('teacherDashboard.filter.section', 'Section')} {section}
                      </button>
                    ))}
                  </div>
                  {selectedSections.length > 0 && (
                    <p className="text-xs text-gray-500 mt-2">{t('teacherDashboard.modals.selected', 'Selected')}: {selectedSections.join(', ')}</p>
                  )}
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAssignmentModal(false);
                      setSelectedClasses([]);
                      setSelectedSections([]);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
                  >
                    {t('teacherDashboard.modals.cancel', 'Cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    {t('teacherDashboard.modals.create', 'Create')}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">{t('teacherDashboard.modals.note.create', 'Create Note')}</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const noteData = {
                title: formData.get('title') as string,
                content: formData.get('content') as string,
                subject: formData.get('subject') as string
              };
              handleCreateNote(noteData);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.note.title', 'Title')}</label>
                  <input
                    type="text"
                    name="title"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.note.subject', 'Subject')}</label>
                  <input
                    type="text"
                    name="subject"
                    defaultValue={teacherInfo.subject}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.note.content', 'Content')}</label>
                  <textarea
                    name="content"
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Multi-select Classes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('teacherDashboard.modals.targetClasses', 'Target Classes')} *</label>
                  <div className="flex gap-2 mb-2">
                    <button
                      type="button"
                      onClick={selectAllClasses}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100"
                    >
                      {t('teacherDashboard.modals.selectAll', 'Select All')}
                    </button>
                    <button
                      type="button"
                      onClick={clearAllClasses}
                      className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded hover:bg-gray-100"
                    >
                      {t('teacherDashboard.modals.clearAll', 'Clear All')}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableClasses.map((className) => (
                      <button
                        key={className}
                        type="button"
                        onClick={() => toggleClass(className)}
                        className={`px-3 py-2 rounded-lg border text-sm font-medium transition ${
                          selectedClasses.includes(className)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                        }`}
                      >
                        {t('teacherDashboard.filter.class', 'Class')} {className}
                      </button>
                    ))}
                  </div>
                  {selectedClasses.length > 0 && (
                    <p className="text-xs text-gray-500 mt-2">{t('teacherDashboard.modals.selected', 'Selected')}: {selectedClasses.join(', ')}</p>
                  )}
                </div>

                {/* Multi-select Sections */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('teacherDashboard.modals.targetSections', 'Target Sections')} *</label>
                  <div className="flex gap-2 mb-2">
                    <button
                      type="button"
                      onClick={selectAllSections}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100"
                    >
                      {t('teacherDashboard.modals.selectAll', 'Select All')}
                    </button>
                    <button
                      type="button"
                      onClick={clearAllSections}
                      className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded hover:bg-gray-100"
                    >
                      {t('teacherDashboard.modals.clearAll', 'Clear All')}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableSections.map((section) => (
                      <button
                        key={section}
                        type="button"
                        onClick={() => toggleSection(section)}
                        className={`px-3 py-2 rounded-lg border text-sm font-medium transition ${
                          selectedSections.includes(section)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                        }`}
                      >
                        {t('teacherDashboard.filter.section', 'Section')} {section}
                      </button>
                    ))}
                  </div>
                  {selectedSections.length > 0 && (
                    <p className="text-xs text-gray-500 mt-2">{t('teacherDashboard.modals.selected', 'Selected')}: {selectedSections.join(', ')}</p>
                  )}
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowNoteModal(false);
                      setSelectedClasses([]);
                      setSelectedSections([]);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
                  >
                    {t('teacherDashboard.modals.cancel', 'Cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    {t('teacherDashboard.modals.create', 'Create')}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Result Modal */}
      {showResultModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">{t('teacherDashboard.modals.result.add', 'Add Result')}</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const studentsMarks = getFilteredStudents().map((student) => ({
                studentId: student.id,
                studentName: student.name,
                rollNumber: student.rollNumber,
                marks: parseInt(formData.get(`marks_${student.id}`) as string) || 0,
                totalMarks: parseInt(formData.get('totalMarks') as string),
                percentage: 0,
                grade: ''
              }));
              
              const totalMarks = parseInt(formData.get('totalMarks') as string);
              
              studentsMarks.forEach(s => {
                s.percentage = (s.marks / totalMarks) * 100;
                if (s.percentage >= 90) s.grade = 'A+';
                else if (s.percentage >= 80) s.grade = 'A';
                else if (s.percentage >= 70) s.grade = 'B+';
                else if (s.percentage >= 60) s.grade = 'B';
                else if (s.percentage >= 50) s.grade = 'C+';
                else if (s.percentage >= 40) s.grade = 'C';
                else s.grade = 'D';
              });

              const resultData: Partial<ExamResult> = {
                examName: formData.get('examName') as string,
                subject: formData.get('subject') as string,
                totalMarks: totalMarks,
                passMarks: parseInt(formData.get('passMarks') as string),
                students: studentsMarks
              };
              handleCreateResult(resultData);
            }}>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.result.examName', 'Exam Name')}</label>
                    <input
                      type="text"
                      name="examName"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.result.subject', 'Subject')}</label>
                    <input
                      type="text"
                      name="subject"
                      defaultValue={teacherInfo.subject}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.result.totalMarks', 'Total Marks')}</label>
                    <input
                      type="number"
                      name="totalMarks"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('teacherDashboard.modals.result.passMarks', 'Pass Marks')}</label>
                    <input
                      type="number"
                      name="passMarks"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="font-medium text-gray-700 mb-3">{t('teacherDashboard.modals.result.enterMarks', 'Enter Student Marks')}</h4>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {getFilteredStudents().map((student) => (
                      <div key={student.id} className="flex items-center gap-4">
                        <span className="text-sm text-gray-600 w-32">{student.name} ({t('teacherDashboard.results.roll', 'Roll')}: {student.rollNumber})</span>
                        <input
                          type="number"
                          name={`marks_${student.id}`}
                          placeholder={t('teacherDashboard.modals.result.marksPlaceholder', 'Marks')}
                          required
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowResultModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
                  >
                    {t('teacherDashboard.modals.cancel', 'Cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    {t('teacherDashboard.modals.result.save', 'Save Result')}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl max-w-md w-full p-6"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">{t('teacherDashboard.modals.deleteConfirm.title', 'Confirm Delete')}</h3>
            <p className="text-gray-600 mb-6">{t('teacherDashboard.modals.deleteConfirm.message', 'Are you sure you want to delete this?')}</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
              >
                {t('teacherDashboard.modals.cancel', 'Cancel')}
              </button>
              <button
                onClick={() => handleDeleteNotice(deleteConfirm)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
              >
                {t('teacherDashboard.modals.delete', 'Delete')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
};

export default TeacherDashboard;