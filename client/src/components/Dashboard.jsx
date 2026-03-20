import { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    axios.get('http://localhost:5000/api/analytics')
      .then(res => setAnalytics(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>SaaS Billing Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div style={{ border: '1px solid #ddd', padding: '20px' }}>
          <h3>Total Revenue</h3>
          <p>${analytics.totalRevenue || 0}</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px' }}>
          <h3>Active Subscriptions</h3>
          <p>{analytics.activeSubscriptions || 0}</p>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px' }}>
          <h3>Total Payments</h3>
          <p>{analytics.paymentsCount || 0}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;