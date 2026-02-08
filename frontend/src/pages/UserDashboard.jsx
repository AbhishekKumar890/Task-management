import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TaskBoard from '../components/TaskBoard';
import Notifications from '../components/Notifications';
import { stagesAPI, tasksAPI } from '../services/api';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [stages, setStages] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [stagesRes, tasksRes] = await Promise.all([
        stagesAPI.getAll(),
        tasksAPI.getAll()
      ]);
      setStages(stagesRes.data);
      setTasks(tasksRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>My Tasks</h1>
        <div className="header-actions">
          <Notifications />
          <span className="user-info">👤 {user?.email}</span>
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <main className="dashboard-content">
        {tasks.length === 0 ? (
          <div className="no-tasks">
            <p>No tasks assigned to you yet.</p>
          </div>
        ) : (
          <TaskBoard
            tasks={tasks}
            stages={stages}
            onTaskUpdate={fetchData}
            currentUser={user}
          />
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
