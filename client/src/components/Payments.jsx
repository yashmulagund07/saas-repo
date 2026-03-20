import { useEffect, useState } from 'react';
import axios from 'axios';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/payments')
      .then(res => setPayments(res.data))
      .catch(err => console.error(err));
    axios.get('http://localhost:5000/api/subscriptions')
      .then(res => setSubscriptions(res.data))
      .catch(err => console.error(err));
  }, []);

  const makePayment = () => {
    const subId = prompt('Enter subscription ID:');
    const amount = prompt('Enter amount:');
    if (subId && amount) {
      const sub = subscriptions.find(s => s.id == subId);
      if (sub) {
        axios.post('http://localhost:5000/api/payments', { subscriptionId: parseInt(subId), amount: parseFloat(amount), userId: sub.userId })
          .then(res => {
            setPayments([...payments, res.data]);
          })
          .catch(err => console.error(err));
      }
    }
  };

  return (
    <div>
      <h1>Payments</h1>
      <button onClick={makePayment}>Make Recurring Payment</button>
      <ul>
        {payments.map(payment => (
          <li key={payment.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
            <p>Subscription ID: {payment.subscriptionId}</p>
            <p>Amount: ${payment.amount}</p>
            <p>Date: {payment.date}</p>
            <p>Status: {payment.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Payments;