import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import ResourceList from './pages/ResourceList.jsx';
import ResourceDetails from './pages/ResourceDetails.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ResourceForm from './pages/ResourceForm.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<ResourceList />} />
          <Route path="/resources/:id" element={<ResourceDetails />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/resources/new" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
          <Route path="/admin/resources/:id/edit" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
          <Route path="*" element={<div className="container section"><h1 className="page-title">Page not found</h1></div>} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container">Information is shared for awareness. Please confirm details with the official source before acting.</div>
      </footer>
    </>
  );
}
