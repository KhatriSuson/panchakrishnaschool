import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Index from './Pages/Home/Index.tsx'
import About from './Pages/About/About.tsx'
import AcademicProgrammes from './Pages/AcademicProgrammes/AcademicProgrammes.tsx'
import Gallary from './Pages/Gallary/Gallary.tsx'
import Notice from './Pages/Notice/Notice.tsx'
import StudentLogin from './Pages/Student/Login/StudentLogin.tsx'
import TeacherLogin from './Pages/Teacher/Login/TeacherLogin.tsx'
import StudentDashboard from './Pages/Student/Dashboard/StudentDashboard.tsx'
import TeacherDashboard from './Pages/Teacher/Dashboard/TeacherDashboard.tsx'
import Admission from './Pages/Admission/Admission.tsx'
import ForgotPassword from './Pages/ForgotPassword/ForgotPassword.tsx'
import './i18n'; 
import OurTeacher from './Pages/OurTeachers/OurTeacher.tsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route index element={<Index />} />
      <Route path='about' element={<About />} />
      <Route path='academic-programmes' element={<AcademicProgrammes />} />
      <Route path='admissions' element={<Admission />} />
      <Route path='gallery' element={<Gallary />} />
      <Route path='notice' element={<Notice />} />
      <Route path='our-teacher' element={<OurTeacher />} />
      <Route path='/student-login' element={<StudentLogin />} />
      <Route path='/teacher-login' element={<TeacherLogin />} />
      <Route path='/student-dashboard' element={<StudentDashboard />} />
      <Route path='/teacher-dashboard' element={<TeacherDashboard />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />
    </Route>
  )
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);