import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Index from './Pages/Index.tsx'
import About from './Pages/About.tsx'
import AcademicProgrammes from './Pages/AcademicProgrammes.tsx'
import Gallary from './Pages/Gallary.tsx'
import Notice from './Pages/Notice.tsx'
import StudentLogin from './Pages/StudentLogin.tsx'
import TeacherLogin from './Pages/TeacherLogin.tsx'
import StudentDashboard from './Pages/StudentDashboard.tsx'
import TeacherDashboard from './Pages/TeacherDashboard.tsx'
import Admission from './Pages/Admission.tsx'
import ForgotPassword from './Pages/ForgotPassword.tsx'
import './i18n'; 

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route index element={<Index />} />
      <Route path='about' element={<About />} />
      <Route path='academic-programmes' element={<AcademicProgrammes />} />
      <Route path='admissions' element={<Admission />} />
      <Route path='gallery' element={<Gallary />} />
      <Route path='notice' element={<Notice />} />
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