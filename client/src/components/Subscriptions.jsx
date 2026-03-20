import { useEffect, useState } from 'react';
import axios from 'axios';

function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [users, setUsers] = useState([]);

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const calculateValidUntil = (subscriptionDate) => {
    if (!subscriptionDate) return 'N/A';
    const date = new Date(subscriptionDate);
    date.setDate(date.getDate() + 30);
    return formatDate(date.toISOString().split('T')[0]);
  };

  useEffect(() => {
    axios.get('http://localhost:5000/api/subscriptions')
      .then(res => setSubscriptions(res.data))
      .catch(err => console.error(err));
    axios.get('http://localhost:5000/api/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  const upgradePlan = (id) => {
    const newPlan = prompt('Enter new plan (Basic/Pro/Premium):');
    if (newPlan) {
      axios.put(`http://localhost:5000/api/subscriptions/${id}`, { plan: newPlan })
        .then(res => {
          setSubscriptions(subscriptions.map(s => s.id === id ? res.data : s));
        })
        .catch(err => console.error(err));
    }
  };

  const updateSubscriptionDate = (id) => {
    const newDate = prompt('Enter new subscription date (YYYY-MM-DD):');
    if (newDate) {
      // Basic client-side validation
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(newDate)) {
        alert('Please enter date in YYYY-MM-DD format (e.g., 2026-03-16)');
        return;
      }
      
      axios.put(`http://localhost:5000/api/subscriptions/${id}/date`, { subscriptionDate: newDate })
        .then(res => {
          setSubscriptions(subscriptions.map(s => s.id === id ? res.data : s));
          alert(`Subscription date updated successfully! New valid until date: ${calculateValidUntil(res.data.subscriptionDate)}`);
        })
        .catch(err => {
          console.error('Error updating subscription date:', err);
          const errorMessage = err.response?.data?.message || 'Error updating subscription date. Please try again.';
          alert(errorMessage);
        });
    }
  };

  const updateAllStatuses = () => {
    axios.post('http://localhost:5000/api/subscriptions/update-statuses')
      .then(res => {
        // Refresh the subscriptions list to get updated statuses
        axios.get('http://localhost:5000/api/subscriptions')
          .then(res => setSubscriptions(res.data))
          .catch(err => console.error(err));
        alert('All subscription statuses updated successfully!');
      })
      .catch(err => {
        console.error('Error updating statuses:', err);
        alert('Error updating subscription statuses. Please try again.');
      });
  };

  return (
    <div>
      <h1>Subscriptions</h1>
      <button 
        onClick={updateAllStatuses} 
        style={{ 
          backgroundColor: '#007bff', 
          color: 'white', 
          border: 'none', 
          padding: '10px 20px', 
          borderRadius: '5px', 
          cursor: 'pointer', 
          marginBottom: '20px' 
        }}
      >
        Update All Statuses
      </button>
      <ul>
        {subscriptions.map(sub => {
          const user = users.find(u => u.id === sub.userId);
          return (
            <li key={sub.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
              <p>User: {user ? user.name : 'Unknown'}</p>
              <p>Plan: {sub.plan}</p>
              <p><strong>Status:</strong> 
                <span style={{ 
                  color: sub.status === 'active' ? 'green' : 'red',
                  fontWeight: 'bold',
                  marginLeft: '5px'
                }}>
                  {sub.status.toUpperCase()}
                </span>
              </p>
              <p>Price: ${sub.price}/{sub.interval}</p>
              <p><strong>Subscription Date:</strong> {formatDate(sub.subscriptionDate)}</p>
              <p><strong>Valid Until:</strong> {calculateValidUntil(sub.subscriptionDate)}</p>
              <button onClick={() => upgradePlan(sub.id)}>Upgrade Plan</button>
              <button onClick={() => updateSubscriptionDate(sub.id)}>Update Date</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Subscriptions;