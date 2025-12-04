import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Activity, Calendar, FileText } from 'lucide-react';
import HealthNews from '../components/dashboard/HealthNews';

const Home = () => {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#1f2937', marginBottom: '1rem' }}>Welcome Back!</h1>
        <p style={{ fontSize: '1.2rem', color: '#6b7280' }}>Manage your health journey with ease.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ padding: '1.5rem', border: '1px solid #e5e7eb', borderRadius: '0.5rem', backgroundColor: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#eff6ff', borderRadius: '0.5rem', color: '#2563eb' }}>
              <Activity size={24} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Health Overview</h2>
          </div>
          <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Check your latest vitals and wellness stats.</p>
          <Link to="/dashboard">
            <Button className="w-full">Go to Dashboard</Button>
          </Link>
        </div>

        <div style={{ padding: '1.5rem', border: '1px solid #e5e7eb', borderRadius: '0.5rem', backgroundColor: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem', color: '#16a34a' }}>
              <Calendar size={24} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Appointments</h2>
          </div>
          <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Schedule and manage your upcoming visits.</p>
          <Button variant="outline" className="w-full">View Schedule</Button>
        </div>

        <div style={{ padding: '1.5rem', border: '1px solid #e5e7eb', borderRadius: '0.5rem', backgroundColor: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#fff7ed', borderRadius: '0.5rem', color: '#ea580c' }}>
              <FileText size={24} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Documents</h2>
          </div>
          <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Access your medical records and reports.</p>
          <Button variant="outline" className="w-full">View Records</Button>
        </div>
      </div>

      <HealthNews />
    </div>
  );
};

export default Home;
