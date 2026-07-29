import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/user/signup" element={<AuthPage role="user" mode="signup" />} />
      <Route path="/user/login" element={<AuthPage role="user" mode="login" />} />
      <Route path="/captain/signup" element={<AuthPage role="captain" mode="signup" />} />
      <Route path="/captain/login" element={<AuthPage role="captain" mode="login" />} />
      <Route path="/dashboard/:role" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
