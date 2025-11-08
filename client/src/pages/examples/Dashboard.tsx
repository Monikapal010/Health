import Dashboard from '../Dashboard';

export default function DashboardExample() {
  localStorage.setItem('token', 'mock-token');
  localStorage.setItem('userRole', 'patient');
  localStorage.setItem('userName', 'John Doe');
  
  return <Dashboard />;
}
