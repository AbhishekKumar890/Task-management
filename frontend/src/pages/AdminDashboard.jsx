import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TaskBoard from '../components/TaskBoard';
import Notifications from '../components/Notifications';
import { stagesAPI, tasksAPI, usersAPI } from '../services/api';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('tasks');
  const [stages, setStages] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  // Form states
  const [newUser, setNewUser] = useState({ email: '', password: '', role: 'user' });
  const [newStage, setNewStage] = useState({ name: '' });
  const [newTask, setNewTask] = useState({ title: '', description: '', stageId: '', assignedTo: '' });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [stagesRes, tasksRes, usersRes] = await Promise.all([
        stagesAPI.getAll(),
        tasksAPI.getAll(),
        usersAPI.getAll()
      ]);
      setStages(stagesRes.data);
      setTasks(tasksRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await usersAPI.create(newUser.email, newUser.password, newUser.role);
      setNewUser({ email: '', password: '', role: 'user' });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateStage = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await stagesAPI.create(newStage.name);
      setNewStage({ name: '' });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create stage');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await tasksAPI.create(
        newTask.title,
        newTask.description,
        newTask.stageId,
        newTask.assignedTo
      );
      setNewTask({ title: '', description: '', stageId: '', assignedTo: '' });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="header-actions">
          <Notifications />
          <span className="user-info">👤 {user?.email}</span>
          <button onClick={handleLogout} className="btn-secondary">Logout</button>
        </div>
      </header>

      <nav className="dashboard-nav">
        <button
          className={activeTab === 'tasks' ? 'active' : ''}
          onClick={() => setActiveTab('tasks')}
        >
          Tasks Board
        </button>
        <button
          className={activeTab === 'create-task' ? 'active' : ''}
          onClick={() => setActiveTab('create-task')}
        >
          Create Task
        </button>
        <button
          className={activeTab === 'users' ? 'active' : ''}
          onClick={() => setActiveTab('users')}
        >
          Manage Users
        </button>
        <button
          className={activeTab === 'stages' ? 'active' : ''}
          onClick={() => setActiveTab('stages')}
        >
          Manage Stages
        </button>
      </nav>

      {error && <div className="error-message">{error}</div>}

      <main className="dashboard-content">
        {activeTab === 'tasks' && (
          <TaskBoard
            tasks={tasks}
            stages={stages}
            onTaskUpdate={fetchData}
            currentUser={user}
          />
        )}

        {activeTab === 'create-task' && (
          <div className="form-section">
            <h2>Create New Task</h2>
            <form onSubmit={handleCreateTask}>
              <div className="form-group">
                <label htmlFor="task-title">Title</label>
                <input
                  type="text"
                  id="task-title"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  required
                  placeholder="Task title"
                />
              </div>
              <div className="form-group">
                <label htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  placeholder="Task description (optional)"
                />
              </div>
              <div className="form-group">
                <label htmlFor="task-stage">Stage</label>
                <select
                  id="task-stage"
                  value={newTask.stageId}
                  onChange={(e) => setNewTask({ ...newTask, stageId: e.target.value })}
                  required
                >
                  <option value="">Select stage</option>
                  {stages.map(stage => (
                    <option key={stage._id} value={stage._id}>{stage.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="task-assignee">Assign To</label>
                <select
                  id="task-assignee"
                  value={newTask.assignedTo}
                  onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                  required
                >
                  <option value="">Select user</option>
                  {users.map(u => (
                    <option key={u._id} value={u._id}>{u.email} ({u.role})</option>
                  ))}
                </select>
              </div>
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? 'Creating...' : 'Create Task'}
              </button>
            </form>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="form-section">
            <h2>Create New User</h2>
            <form onSubmit={handleCreateUser}>
              <div className="form-group">
                <label htmlFor="user-email">Email</label>
                <input
                  type="email"
                  id="user-email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  required
                  placeholder="user@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="user-password">Password</label>
                <input
                  type="password"
                  id="user-password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  required
                  placeholder="Password"
                />
              </div>
              <div className="form-group">
                <label htmlFor="user-role">Role</label>
                <select
                  id="user-role"
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? 'Creating...' : 'Create User'}
              </button>
            </form>

            <h3>Existing Users</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'stages' && (
          <div className="form-section">
            <h2>Create New Stage</h2>
            <form onSubmit={handleCreateStage}>
              <div className="form-group">
                <label htmlFor="stage-name">Stage Name</label>
                <input
                  type="text"
                  id="stage-name"
                  value={newStage.name}
                  onChange={(e) => setNewStage({ ...newStage, name: e.target.value })}
                  required
                  placeholder="e.g., In Review"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? 'Creating...' : 'Create Stage'}
              </button>
            </form>

            <h3>Existing Stages</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                {stages.map(stage => (
                  <tr key={stage._id}>
                    <td>{stage.order}</td>
                    <td>{stage.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
