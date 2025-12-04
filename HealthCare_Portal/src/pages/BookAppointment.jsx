import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    disease: '',
    weight: '',
    appointmentDate: '',
    doctorName: '',
    department: '',
    notes: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:5002/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to book appointment');
      }

      setSuccess('Appointment booked successfully!');
      setFormData({
        patientName: '',
        age: '',
        disease: '',
        weight: '',
        appointmentDate: '',
        doctorName: '',
        department: '',
        notes: ''
      });
      
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <Card>
        <CardHeader>
          <CardTitle>Book an Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {error && <div style={{ color: 'red', padding: '0.5rem', backgroundColor: '#fee2e2', borderRadius: '4px' }}>{error}</div>}
            {success && <div style={{ color: 'green', padding: '0.5rem', backgroundColor: '#dcfce7', borderRadius: '4px' }}>{success}</div>}
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input
                name="patientName"
                placeholder="Patient Name"
                value={formData.patientName}
                onChange={handleChange}
                required
              />
              <Input
                name="age"
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input
                name="disease"
                placeholder="Disease / Condition"
                value={formData.disease}
                onChange={handleChange}
              />
              <Input
                name="weight"
                type="number"
                placeholder="Weight (kg)"
                value={formData.weight}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input
                name="appointmentDate"
                type="datetime-local"
                placeholder="Date & Time"
                value={formData.appointmentDate}
                onChange={handleChange}
                required
              />
              <Input
                name="doctorName"
                placeholder="Preferred Doctor (Optional)"
                value={formData.doctorName}
                onChange={handleChange}
              />
            </div>

            <Input
              name="department"
              placeholder="Department (e.g., Cardiology, General)"
              value={formData.department}
              onChange={handleChange}
            />

            <textarea
              name="notes"
              placeholder="Additional Notes"
              value={formData.notes}
              onChange={handleChange}
              style={{ 
                padding: '0.5rem', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                minHeight: '100px',
                fontFamily: 'inherit'
              }}
            />

            <Button type="submit">Book Appointment</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default BookAppointment;
