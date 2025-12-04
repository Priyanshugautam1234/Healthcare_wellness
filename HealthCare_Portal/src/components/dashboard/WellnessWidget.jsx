import React from 'react';
import { Card, CardContent } from '../ui/Card';
import styles from './WellnessWidget.module.css';

const WellnessWidget = ({ icon: Icon, value, label, subtext, color = 'primary' }) => {
  return (
    <Card className={styles.widget}>
      <CardContent className={styles.content}>
        <div className={`${styles.iconWrapper} ${styles[color]}`}>
          <Icon size={24} />
        </div>
        <div className={styles.info}>
          <span className={styles.value}>{value}</span>
          <span className={styles.label}>{label}</span>
          {subtext && <span className={styles.subtext}>{subtext}</span>}
        </div>
      </CardContent>
    </Card>
  );
};

export default WellnessWidget;
