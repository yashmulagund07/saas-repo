import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav style={{ backgroundColor: '#282c34', padding: '10px', color: 'white' }}>
      <ul style={{ listStyle: 'none', display: 'flex', gap: '20px' }}>
        <li><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link></li>
        <li><Link to="/subscriptions" style={{ color: 'white', textDecoration: 'none' }}>Subscriptions</Link></li>
        <li><Link to="/payments" style={{ color: 'white', textDecoration: 'none' }}>Payments</Link></li>
        <li><Link to="/invoices" style={{ color: 'white', textDecoration: 'none' }}>Invoices</Link></li>
        <li><Link to="/analytics" style={{ color: 'white', textDecoration: 'none' }}>Analytics</Link></li>
      </ul>
    </nav>
  );
}

export default NavBar;