import React from 'react';
import { Activity, Moon, Footprints, Droplets } from 'lucide-react';
import WellnessWidget from '../components/dashboard/WellnessWidget';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Patient Dashboard</h1>
        <p className={styles.subtitle}>Track your health and wellness goals</p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Wellness Goals</h2>
        <div className={styles.grid}>
          <WellnessWidget 
            icon={Footprints} 
            value="6,090" 
            label="Steps" 
            subtext="Goal: 10,000"
            color="primary"
          />
          <WellnessWidget 
            icon={Moon} 
            value="6h 30m" 
            label="Sleep" 
            subtext="11:30 PM - 06:00 AM"
            color="primary"
          />
          <WellnessWidget 
            icon={Activity} 
            value="56" 
            label="Active Minutes" 
            subtext="1712 Kcal | 1.23km"
            color="warning"
          />
          <WellnessWidget 
            icon={Droplets} 
            value="1.5L" 
            label="Water Intake" 
            subtext="Goal: 2.5L"
            color="success"
          />
        </div>
      </section>

      <div className={styles.tipsGrid}>
        <Card className={styles.tipCard}>
          <CardHeader>
            <CardTitle className={styles.tipTitle}>Health Tip of the Day</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={styles.tipContent}>
              Stay hydrated! Drinking enough water is crucial for maintaining good health and energy levels throughout the day. Aim for at least 8 glasses daily.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preventive Care</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={styles.reminderList}>
              <div className={styles.reminderItem}>
                <span className={styles.reminderDate}>Oct 15</span>
                <span>Annual Flu Shot</span>
              </div>
              <div className={styles.reminderItem}>
                <span className={styles.reminderDate}>Nov 02</span>
                <span>Dental Checkup</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
