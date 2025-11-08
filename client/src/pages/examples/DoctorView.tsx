import DoctorView from '../DoctorView';

export default function DoctorViewExample() {
  localStorage.setItem('token', 'mock-token');
  localStorage.setItem('userRole', 'doctor');
  localStorage.setItem('userName', 'Smith');
  
  return <DoctorView />;
}
