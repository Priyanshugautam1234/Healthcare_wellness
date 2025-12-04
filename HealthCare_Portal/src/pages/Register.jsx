import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    username: ''
  });
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.type === 'text' && !e.target.placeholder.includes('Name') ? 'username' : e.target.type === 'email' ? 'email' : e.target.placeholder.includes('Confirm') ? 'confirmPassword' : e.target.placeholder === 'Password' ? 'password' : 'fullName']: e.target.value });
  };
  
  // Simplified handler for better readability and less fragility
  const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const response = await fetch('http://localhost:5002/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password,
            username: formData.username
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setSuccess('Registration successful! Redirecting to login...');
      setFormData({ fullName: '', email: '', password: '', confirmPassword: '', username: '' });
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <Card style={{ width: '400px' }}>
        <CardHeader>
          <CardTitle>Register Patient</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {error && <div style={{ color: 'red', fontSize: '0.9rem' }}>{error}</div>}
            {success && <div style={{ color: 'green', fontSize: '0.9rem' }}>{success}</div>}
            
            <Input 
                name="fullName" 
                type="text" 
                placeholder="Full Name" 
                value={formData.fullName} 
                onChange={handleInputChange} 
                required 
            />
            <Input 
                name="username" 
                type="text" 
                placeholder="Username" 
                value={formData.username} 
                onChange={handleInputChange} 
                required 
            />
            <Input 
                name="email" 
                type="email" 
                placeholder="Email" 
                value={formData.email} 
                onChange={handleInputChange} 
                required 
            />
            <Input 
                name="password" 
                type="password" 
                placeholder="Password" 
                value={formData.password} 
                onChange={handleInputChange} 
                required 
            />
            <Input 
                name="confirmPassword" 
                type="password" 
                placeholder="Confirm Password" 
                value={formData.confirmPassword} 
                onChange={handleInputChange} 
                required 
            />
            <Button type="submit">Sign Up</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
