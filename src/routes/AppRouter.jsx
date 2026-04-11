import { Navigate, Route, Routes } from 'react-router-dom'

import { Layout } from '../components/Layout.jsx'
import { ContentDetailView } from '../views/ContentDetailView.jsx'
import { ContentLessonView } from '../views/ContentLessonView.jsx'
import { ContentsView } from '../views/ContentsView.jsx'
import { AdminContentFormView } from '../views/AdminContentFormView.jsx'
import { AdminContentsView } from '../views/AdminContentsView.jsx'
import { AdminDashboardView } from '../views/AdminDashboardView.jsx'
import { AdminServiceFormView } from '../views/AdminServiceFormView.jsx'
import { AdminServiceRequestDetailView } from '../views/AdminServiceRequestDetailView.jsx'
import { AdminServiceRequestsView } from '../views/AdminServiceRequestsView.jsx'
import { AdminServicesView } from '../views/AdminServicesView.jsx'
import { AdminUserDetailView } from '../views/AdminUserDetailView.jsx'
import { AdminUsersView } from '../views/AdminUsersView.jsx'
import { DashboardView } from '../views/DashboardView.jsx'
import { DiagnosticMaturityView } from '../views/DiagnosticMaturityView.jsx'
import { DiagnosticResultView } from '../views/DiagnosticResultView.jsx'
import { EvidenceCreateView } from '../views/EvidenceCreateView.jsx'
import { DiagnosticView } from '../views/DiagnosticView.jsx'
import { EvidenceUploadView } from '../views/EvidenceUploadView.jsx'
import { LoginView } from '../views/LoginView.jsx'
import { MainView } from '../views/MainView.jsx'
import { ProfileView } from '../views/ProfileView.jsx'
import { PublicHomeView } from '../views/PublicHomeView.jsx'
import { RegisterView } from '../views/RegisterView.jsx'
import { RoadmapView } from '../views/RoadmapView.jsx'
import { RoadmapStageDetailView } from '../views/RoadmapStageDetailView.jsx'
import { ServiceDetailView } from '../views/ServiceDetailView.jsx'
import { ServiceRequestFormView } from '../views/ServiceRequestFormView.jsx'
import { ServiceRequestDetailView } from '../views/ServiceRequestDetailView.jsx'
import { ServiceRequestsView } from '../views/ServiceRequestsView.jsx'
import { ServicesView } from '../views/ServicesView.jsx'
import { TaskDetailView } from '../views/TaskDetailView.jsx'
import { TasksView } from '../views/TasksView.jsx'
import { WelcomeRouteView } from '../views/WelcomeRouteView.jsx'
import { isAdmin, isAuthenticated } from '../utils/auth.js'

const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />
}

const AdminRoute = ({ children }) => {
  if (!isAuthenticated()) return <Navigate to="/login" replace />
  return isAdmin() ? children : <Navigate to="/panel" replace />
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
        <Route path="/roadmap/etapas/:stageId" element={<PrivateRoute><RoadmapStageDetailView /></PrivateRoute>} />
        <Route path="/contenidos" element={<PrivateRoute><ContentsView /></PrivateRoute>} />
        <Route path="/contenidos/:contentId" element={<PrivateRoute><ContentDetailView /></PrivateRoute>} />
        <Route path="/contenidos/:contentId/lecciones/:lessonId" element={<PrivateRoute><ContentLessonView /></PrivateRoute>} />
        <Route path="/servicios" element={<PrivateRoute><ServicesView /></PrivateRoute>} />
        <Route path="/servicios/:serviceId" element={<PrivateRoute><ServiceDetailView /></PrivateRoute>} />
        <Route path="/servicios/:serviceId/solicitar" element={<PrivateRoute><ServiceRequestFormView /></PrivateRoute>} />
        <Route path="/mis-servicios" element={<PrivateRoute><ServiceRequestsView /></PrivateRoute>} />
        <Route path="/mis-servicios/:requestId" element={<PrivateRoute><ServiceRequestDetailView /></PrivateRoute>} />
        <Route path="/admin/panel" element={<AdminRoute><AdminDashboardView /></AdminRoute>} />
        <Route path="/admin/contenidos" element={<AdminRoute><AdminContentsView /></AdminRoute>} />
        <Route path="/admin/contenidos/:contentId" element={<AdminRoute><AdminContentFormView /></AdminRoute>} />
        <Route path="/admin/servicios" element={<AdminRoute><AdminServicesView /></AdminRoute>} />
        <Route path="/admin/servicios/:serviceId" element={<AdminRoute><AdminServiceFormView /></AdminRoute>} />
        <Route path="/admin/solicitudes-servicio" element={<AdminRoute><AdminServiceRequestsView /></AdminRoute>} />
        <Route path="/admin/solicitudes-servicio/:requestId" element={<AdminRoute><AdminServiceRequestDetailView /></AdminRoute>} />
        <Route path="/admin/usuarios" element={<AdminRoute><AdminUsersView /></AdminRoute>} />
        <Route path="/admin/usuarios/:userId" element={<AdminRoute><AdminUserDetailView /></AdminRoute>} />
        <Route path="/panel" element={<PrivateRoute><DashboardView /></PrivateRoute>} />
        <Route path="/tareas" element={<PrivateRoute><TasksView /></PrivateRoute>} />
        <Route path="/tareas/:taskId" element={<PrivateRoute><TaskDetailView /></PrivateRoute>} />
        <Route path="/evidencia/subir" element={<PrivateRoute><EvidenceCreateView /></PrivateRoute>} />
        <Route path="/evidencia" element={<PrivateRoute><EvidenceUploadView /></PrivateRoute>} />
        <Route path="/perfil" element={<PrivateRoute><ProfileView /></PrivateRoute>} />
        <Route path="/login" element={<PublicOnlyRoute><LoginView /></PublicOnlyRoute>} />
        <Route path="/recuperar-contrasena" element={<Navigate to="/login" replace />} />
        <Route path="/registro" element={<PublicOnlyRoute><RegisterView /></PublicOnlyRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
