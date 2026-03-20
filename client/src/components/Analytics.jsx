import { useEffect, useState } from 'react';
import axios from 'axios';

function Analytics() {
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get('http://localhost:5000/api/analytics')
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Revenue Analytics</h1>
      <p>Total Revenue: ${data.totalRevenue || 0}</p>
      <p>Active Subscriptions: {data.activeSubscriptions || 0}</p>
      <p>Total Payments: {data.paymentsCount || 0}</p>
    </div>
  );
}

export default Analytics;