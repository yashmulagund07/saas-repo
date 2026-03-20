import { useEffect, useState } from 'react';
import axios from 'axios';

function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/invoices')
      .then(res => setInvoices(res.data))
      .catch(err => console.error(err));
    axios.get('http://localhost:5000/api/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Invoices</h1>
      <ul>
        {invoices.map(invoice => {
          const user = users.find(u => u.id === invoice.userId);
          return (
            <li key={invoice.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
              <p>User: {user ? user.name : 'Unknown'}</p>
              <p>Amount: ${invoice.amount}</p>
              <p>Date: {invoice.date}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Invoices;