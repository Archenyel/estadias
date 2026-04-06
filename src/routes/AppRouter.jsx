import { Navigate, Route, Routes } from 'react-router-dom'

import { Layout } from '../components/Layout.jsx'
import { ContentDetailView } from '../views/ContentDetailView.jsx'
import { ContentLessonView } from '../views/ContentLessonView.jsx'
import { ContentsView } from '../views/ContentsView.jsx'
import { DashboardView } from '../views/DashboardView.jsx'
import { DiagnosticMaturityView } from '../views/DiagnosticMaturityView.jsx'
import { DiagnosticResultView } from '../views/DiagnosticResultView.jsx'
import { DiagnosticView } from '../views/DiagnosticView.jsx'
import { EvidenceUploadView } from '../views/EvidenceUploadView.jsx'
import { LoginView } from '../views/LoginView.jsx'
import { MainView } from '../views/MainView.jsx'
import { ProfileView } from '../views/ProfileView.jsx'
import { PublicHomeView } from '../views/PublicHomeView.jsx'
import { RecoverPasswordView } from '../views/RecoverPasswordView.jsx'
import { RegisterView } from '../views/RegisterView.jsx'
import { RoadmapView } from '../views/RoadmapView.jsx'
import { ServiceDetailView } from '../views/ServiceDetailView.jsx'
import { ServiceRequestFormView } from '../views/ServiceRequestFormView.jsx'
import { ServiceRequestDetailView } from '../views/ServiceRequestDetailView.jsx'
import { ServiceRequestsView } from '../views/ServiceRequestsView.jsx'
import { ServicesView } from '../views/ServicesView.jsx'
import { TaskDetailView } from '../views/TaskDetailView.jsx'
import { TasksView } from '../views/TasksView.jsx'
import { WelcomeRouteView } from '../views/WelcomeRouteView.jsx'

const isAuthenticated = () => {
  return localStorage.getItem('isLoggedIn') === 'true'
}

const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />
}

const PublicOnlyRoute = ({ children }) => {
  return isAuthenticated() ? <Navigate to="/app" replace /> : children
}

export const AppRouter = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<PublicHomeView />} />
        <Route path="/app" element={<PrivateRoute><MainView /></PrivateRoute>} />
        <Route path="/bienvenida-ruta" element={<PrivateRoute><WelcomeRouteView /></PrivateRoute>} />
        <Route path="/diagnostico" element={<PrivateRoute><DiagnosticView /></PrivateRoute>} />
        <Route path="/diagnostico/madurez-necesidades" element={<PrivateRoute><DiagnosticMaturityView /></PrivateRoute>} />
        <Route path="/diagnostico/resultado" element={<PrivateRoute><DiagnosticResultView /></PrivateRoute>} />
        <Route path="/roadmap" element={<PrivateRoute><RoadmapView /></PrivateRoute>} />
        <Route path="/contenidos" element={<PrivateRoute><ContentsView /></PrivateRoute>} />
        <Route path="/contenidos/:contentId" element={<PrivateRoute><ContentDetailView /></PrivateRoute>} />
        <Route path="/contenidos/:contentId/lecciones/:lessonId" element={<PrivateRoute><ContentLessonView /></PrivateRoute>} />
        <Route path="/servicios" element={<PrivateRoute><ServicesView /></PrivateRoute>} />
        <Route path="/servicios/:serviceId" element={<PrivateRoute><ServiceDetailView /></PrivateRoute>} />
        <Route path="/servicios/:serviceId/solicitar" element={<PrivateRoute><ServiceRequestFormView /></PrivateRoute>} />
        <Route path="/mis-servicios" element={<PrivateRoute><ServiceRequestsView /></PrivateRoute>} />
        <Route path="/mis-servicios/:requestId" element={<PrivateRoute><ServiceRequestDetailView /></PrivateRoute>} />
        <Route path="/panel" element={<PrivateRoute><DashboardView /></PrivateRoute>} />
        <Route path="/tareas" element={<PrivateRoute><TasksView /></PrivateRoute>} />
        <Route path="/tareas/:taskId" element={<PrivateRoute><TaskDetailView /></PrivateRoute>} />
        <Route path="/evidencia" element={<PrivateRoute><EvidenceUploadView /></PrivateRoute>} />
        <Route path="/perfil" element={<PrivateRoute><ProfileView /></PrivateRoute>} />
        <Route path="/login" element={<PublicOnlyRoute><LoginView /></PublicOnlyRoute>} />
        <Route path="/recuperar-contrasena" element={<PublicOnlyRoute><RecoverPasswordView /></PublicOnlyRoute>} />
        <Route path="/registro" element={<PublicOnlyRoute><RegisterView /></PublicOnlyRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
