import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Chatbot from './components/Chatbot';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  // Shared position state — lifted up so Navbar can show live coords
  // without creating a second polling hook
  const [sharedPosition, setSharedPosition] = useState(null);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar isDark={isDark} onToggle={toggleTheme} position={sharedPosition} />
      <Dashboard onPositionChange={setSharedPosition} />
      <Chatbot />
      <ToastContainer
        position="bottom-left"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme={isDark ? 'dark' : 'light'}
      />
    </div>
  );
}
