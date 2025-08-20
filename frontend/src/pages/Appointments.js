import { useEffect, useState } from 'react';
import api from '../api';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await api.get('/appointments/doctor/DOCTOR_ID_HERE');
        setAppointments(res.data.appointments);
      } catch (err) {
        alert('Failed to load appointments');
      }
    };
    fetchAppointments();
  }, []);

  return (
    <div>
      <h2>Your Appointments</h2>
      <ul>
        {appointments.map(app => (
          <li key={app._id}>
            {new Date(app.date).toLocaleDateString()} - {app.time} 
            <span>({app.status})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}