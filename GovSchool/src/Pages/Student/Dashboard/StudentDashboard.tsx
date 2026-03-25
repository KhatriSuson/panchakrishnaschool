import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  FaTasks, FaBell, FaUserCircle, FaSignOutAlt, FaDownload, FaEye, FaGraduationCap, FaClipboardList, FaFilePdf
} from 'react-icons/fa';
import { GiMineralPearls, GiBookshelf, GiNotebook } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
}

interface Assignment {
  id: string;
  subject: string;
  title: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
  submitted: boolean;
  grade?: string;
  description?: string;
}

interface Note {
  id: string;
  subject: string;
  title: string;
  content: string;
  date: string;
  fileUrl?: string;
}

interface Result {
  id: string;
  examName: string;
  subject: string;
  date: string;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade: string;
}

const StudentDashboard = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('assignments');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Sample student data
  const studentInfo = {
    name: t('studentDashboard.student.name', 'Ram Thapa'),
    grade: t('studentDashboard.student.grade', '10 A'),
    rollNumber: "1025",
    email: "ram.thapa@student.edu.np"
  };

  // Sample data for different tabs
  const assignments: Assignment[] = [
    { 
      id: "A1", 
      subject: t('studentDashboard.subjects.mathematics', 'Mathematics'), 
      title: t('studentDashboard.assignments.examples.quadratic.title', 'Quadratic Equations Exercise'), 
      dueDate: "2081/01/25", 
      status: "pending", 
      submitted: false, 
      description: t('studentDashboard.assignments.examples.quadratic.description', 'Solve problems 1-20 from Chapter 4') 
    },
    { 
      id: "A2", 
      subject: t('studentDashboard.subjects.science', 'Science'), 
      title: t('studentDashboard.assignments.examples.chemicalReaction.title', 'Chemical Reactions Lab Report'), 
      dueDate: "2081/01/23", 
      status: "submitted", 
      submitted: true, 
      description: t('studentDashboard.assignments.examples.chemicalReaction.description', 'Write a detailed report on chemical reactions') 
    },
    { 
      id: "A3", 
      subject: t('studentDashboard.subjects.english', 'English'), 
      title: t('studentDashboard.assignments.examples.environmentalEssay.title', 'Essay on Environmental Issues'), 
      dueDate: "2081/01/26", 
      status: "pending", 
      submitted: false, 
      description: t('studentDashboard.assignments.examples.environmentalEssay.description', 'Write a 500-word essay') 
    },
    { 
      id: "A4", 
      subject: t('studentDashboard.subjects.nepali', 'Nepali'), 
      title: t('studentDashboard.assignments.examples.poemAnalysis.title', 'Poem Analysis'), 
      dueDate: "2081/01/22", 
      status: "graded", 
      submitted: true, 
      grade: "A-", 
      description: t('studentDashboard.assignments.examples.poemAnalysis.description', "Analyze the poem 'Mero Desh'") 
    }
  ];

  const notices: Notice[] = [
    { 
      id: "N1", 
      title: t('studentDashboard.notices.examples.parentMeeting.title', 'Parent-Teacher Meeting'), 
      content: t('studentDashboard.notices.examples.parentMeeting.content', 'Parent-Teacher meeting for class 10 will be held on Saturday at 10 AM.'), 
      date: "2081/01/15", 
      author: t('studentDashboard.notices.author.principal', 'Principal') 
    },
    { 
      id: "N2", 
      title: t('studentDashboard.notices.examples.examSchedule.title', 'Exam Schedule'), 
      content: t('studentDashboard.notices.examples.examSchedule.content', 'First term exam schedule for class 10 has been published. Check the notice board.'), 
      date: "2081/01/10", 
      author: t('studentDashboard.notices.author.examDept', 'Exam Department') 
    },
    { 
      id: "N3", 
      title: t('studentDashboard.notices.examples.holiday.title', 'School Holiday'), 
      content: t('studentDashboard.notices.examples.holiday.content', 'School will remain closed on Monday due to local festival.'), 
      date: "2081/01/18", 
      author: t('studentDashboard.notices.author.administration', 'Administration') 
    }
  ];

  const notes: Note[] = [
    { 
      id: "NT1", 
      subject: t('studentDashboard.subjects.mathematics', 'Mathematics'), 
      title: t('studentDashboard.notes.examples.quadratic.title', 'Quadratic Equations Summary'), 
      content: t('studentDashboard.notes.examples.quadratic.content', 'Complete notes on quadratic equations with solved examples and practice problems.'), 
      date: "2081/01/14" 
    },
    { 
      id: "NT2", 
      subject: t('studentDashboard.subjects.science', 'Science'), 
      title: t('studentDashboard.notes.examples.chemicalReactions.title', 'Chemical Reactions'), 
      content: t('studentDashboard.notes.examples.chemicalReactions.content', 'Important chemical reactions with equations and explanations.'), 
      date: "2081/01/12" 
    },
    { 
      id: "NT3", 
      subject: t('studentDashboard.subjects.english', 'English'), 
      title: t('studentDashboard.notes.examples.essayTips.title', 'Essay Writing Tips'), 
      content: t('studentDashboard.notes.examples.essayTips.content', 'Tips and structure for writing effective essays.'), 
      date: "2081/01/10" 
    }
  ];

  const results: Result[] = [
    { 
      id: "R1", 
      examName: t('studentDashboard.results.exams.firstTerm', 'First Term Exam'), 
      subject: t('studentDashboard.subjects.mathematics', 'Mathematics'), 
      date: "2080/10/15", 
      totalMarks: 100, 
      obtainedMarks: 92, 
      percentage: 92, 
      grade: "A+" 
    },
    { 
      id: "R2", 
      examName: t('studentDashboard.results.exams.firstTerm', 'First Term Exam'), 
      subject: t('studentDashboard.subjects.science', 'Science'), 
      date: "2080/10/18", 
      totalMarks: 100, 
      obtainedMarks: 88, 
      percentage: 88, 
      grade: "A" 
    },
    { 
      id: "R3", 
      examName: t('studentDashboard.results.exams.firstTerm', 'First Term Exam'), 
      subject: t('studentDashboard.subjects.english', 'English'), 
      date: "2080/10/21", 
      totalMarks: 100, 
      obtainedMarks: 82, 
      percentage: 82, 
      grade: "B+" 
    },
    { 
      id: "R4", 
      examName: t('studentDashboard.results.exams.firstTerm', 'First Term Exam'), 
      subject: t('studentDashboard.subjects.nepali', 'Nepali'), 
      date: "2080/10/24", 
      totalMarks: 100, 
      obtainedMarks: 90, 
      percentage: 90, 
      grade: "A" 
    }
  ];

  const notifications = [
    { 
      id: 1, 
      message: t('studentDashboard.notifications.mathsDue', 'Mathematics assignment due tomorrow'), 
      time: t('studentDashboard.notifications.time.1hour', '1 hour ago') 
    },
    { 
      id: 2, 
      message: t('studentDashboard.notifications.notesUploaded', 'New notes uploaded for Science'), 
      time: t('studentDashboard.notifications.time.3hours', '3 hours ago') 
    },
    { 
      id: 3, 
      message: t('studentDashboard.notifications.resultsPublished', 'Exam results published'), 
      time: t('studentDashboard.notifications.time.1day', '1 day ago') 
    }
  ];

  // Helper function to get status text
  const getStatusText = (status: string, grade?: string) => {
    if (status === 'pending') return t('studentDashboard.assignments.status.pending', 'Pending');
    if (status === 'submitted') return t('studentDashboard.assignments.status.submitted', 'Submitted');
    if (status === 'graded') return t('studentDashboard.assignments.status.graded', 'Graded') + (grade ? `: ${grade}` : '');
    return status;
  };

  // Helper function to get grade color class
  const getGradeColorClass = (grade: string) => {
    if (grade.startsWith('A')) return 'text-green-600';
    if (grade.startsWith('B')) return 'text-blue-600';
    return 'text-yellow-600';
  };

  // Helper function to get status color class
  const getStatusColorClass = (status: string) => {
    if (status === 'pending') return 'bg-yellow-100 text-yellow-600';
    if (status === 'submitted') return 'bg-blue-100 text-blue-600';
    if (status === 'graded') return 'bg-green-100 text-green-600';
    return '';
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <GiMineralPearls className="text-2xl text-blue-600" />
            <span className="font-bold text-gray-800">{t('studentDashboard.header.title', 'Student Portal')}</span>
          </Link>

          <div className="hidden md:block flex-1 max-w-md mx-4">
            <div className="relative">
              <input
                type="text"
                placeholder={t('studentDashboard.search.placeholder', 'Search...')}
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
                    <h3 className="font-semibold text-gray-800">{t('studentDashboard.notifications.title', 'Notifications')}</h3>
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

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-lg transition"
              >
                <div className="w-8 h-8 bg-linear-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white">
                  <FaUserCircle className="text-xl" />
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">{studentInfo.name}</span>
              </button>

              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-40"
                >
                  <div className="p-4 bg-linear-to-r from-green-500 to-blue-500 text-white">
                    <p className="font-semibold">{studentInfo.name}</p>
                    <p className="text-xs opacity-90">{studentInfo.email}</p>
                  </div>
                  <div className="p-2">
                    <button className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg text-sm text-red-600 w-full text-left">
                      <FaSignOutAlt /> {t('studentDashboard.profile.logout', 'Logout')}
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
                { id: 'assignments', icon: <FaTasks />, label: t('studentDashboard.tabs.assignments', 'Assignments') },
                { id: 'notes', icon: <GiNotebook />, label: t('studentDashboard.tabs.notes', 'Notes') },
                { id: 'notices', icon: <FaClipboardList />, label: t('studentDashboard.tabs.notices', 'Notices') },
                { id: 'results', icon: <FaGraduationCap />, label: t('studentDashboard.tabs.results', 'Results') }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                      activeTab === item.id
                        ? 'bg-green-50 text-green-600'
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

          <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white">
                <GiBookshelf />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{studentInfo.grade}</p>
                <p className="text-xs text-gray-500">{t('studentDashboard.profile.roll', 'Roll')}: {studentInfo.rollNumber}</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 p-6">
          {/* Welcome Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              {t('studentDashboard.welcome.message', 'Welcome back')}, {studentInfo.name}! 👋
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              {new Date().toLocaleDateString(t('studentDashboard.locale', 'en-US'), { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {/* Assignments Tab */}
          {activeTab === 'assignments' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-800">{t('studentDashboard.assignments.title', 'My Assignments')}</h2>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-800">{assignment.title}</h3>
                          <p className="text-sm text-gray-600">{assignment.subject}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColorClass(assignment.status)}`}>
                          {getStatusText(assignment.status, assignment.grade)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{assignment.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          {t('studentDashboard.assignments.due', 'Due')}: {assignment.dueDate}
                        </span>
                        <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm">
                          <FaEye /> {t('studentDashboard.assignments.viewDetails', 'View Details')}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Notes Tab */}
          {activeTab === 'notes' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-800">{t('studentDashboard.notes.title', 'Study Notes')}</h2>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {notes.map((note) => (
                    <div key={note.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-800">{note.title}</h3>
                          <p className="text-sm text-gray-600">{note.subject}</p>
                        </div>
                        <span className="text-xs text-gray-500">{note.date}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{note.content}</p>
                      <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm">
                        <FaFilePdf /> {t('studentDashboard.notes.downloadPdf', 'Download PDF')}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Notices Tab */}
          {activeTab === 'notices' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-800">{t('studentDashboard.notices.title', 'Notices')}</h2>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {notices.map((notice) => (
                    <div key={notice.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-800">{notice.title}</h3>
                        <span className="text-xs text-gray-500">{notice.date}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{notice.content}</p>
                      <p className="text-xs text-gray-500">
                        {t('studentDashboard.notices.postedBy', 'Posted by')}: {notice.author}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Results Tab */}
          {activeTab === 'results' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-800">{t('studentDashboard.results.title', 'My Results')}</h2>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {results.map((result) => (
                    <div key={result.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-800">{result.examName} - {result.subject}</h3>
                          <p className="text-xs text-gray-500">{result.date}</p>
                        </div>
                        <span className={`text-lg font-bold ${getGradeColorClass(result.grade)}`}>
                          {result.grade}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="bg-gray-50 p-2 rounded text-center">
                          <p className="text-xs text-gray-500">{t('studentDashboard.results.obtained', 'Obtained')}</p>
                          <p className="font-semibold text-gray-800">{result.obtainedMarks}</p>
                        </div>
                        <div className="bg-gray-50 p-2 rounded text-center">
                          <p className="text-xs text-gray-500">{t('studentDashboard.results.total', 'Total')}</p>
                          <p className="font-semibold text-gray-800">{result.totalMarks}</p>
                        </div>
                        <div className="bg-gray-50 p-2 rounded text-center">
                          <p className="text-xs text-gray-500">{t('studentDashboard.results.percentage', 'Percentage')}</p>
                          <p className="font-semibold text-gray-800">{result.percentage}%</p>
                        </div>
                      </div>
                      <button className="mt-3 text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm">
                        <FaDownload /> {t('studentDashboard.results.download', 'Download Result')}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default StudentDashboard;