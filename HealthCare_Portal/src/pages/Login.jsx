import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import styles from './Login.module.css';

const Login = () => {
  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <CardHeader className={styles.header}>
          <h1 className={styles.title}>Login</h1>
          <p className={styles.subtitle}>Welcome back to Healthcare Portal</p>
        </CardHeader>
        <CardContent>
          <form className={styles.form}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Email</label>
              <Input type="email" placeholder="Enter your email" />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Password</label>
              <Input type="password" placeholder="Enter your password" />
            </div>

            <Link to="/forgot-password" className={styles.forgotPassword}>
              Forgot Password?
            </Link>

            <Button type="submit" style={{ width: '100%', marginTop: '0.5rem' }}>
              Sign In
            </Button>
          </form>

          <div className={styles.registerLink}>
            New User? <Link to="/register" className={styles.link}>Register here</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
