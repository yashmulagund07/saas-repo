const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Welcome to the SaaS API server. Available endpoints: /api/users, /api/subscriptions, /api/payments, /api/invoices, /api/analytics');
});

// In-memory data storage
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];

let subscriptions = [
  { id: 1, userId: 1, plan: 'Basic', status: 'active', price: 10, interval: 'month', subscriptionDate: '2026-02-01' }, // 45+ days ago - should be inactive
  { id: 2, userId: 2, plan: 'Pro', status: 'active', price: 20, interval: 'month', subscriptionDate: '2026-03-01' }  // Recent - should be active
];

let payments = [
  { id: 1, subscriptionId: 1, amount: 10, date: '2023-01-01', status: 'completed' },
  { id: 2, subscriptionId: 2, amount: 20, date: '2023-01-01', status: 'completed' }
];

let invoices = [
  { id: 1, paymentId: 1, userId: 1, amount: 10, date: '2023-01-01' },
  { id: 2, paymentId: 2, userId: 2, amount: 20, date: '2023-01-01' }
];

// Helper function to validate subscription status based on date
function validateSubscriptionStatus(subscription) {
  const subscriptionDate = new Date(subscription.subscriptionDate);
  const currentDate = new Date();
  const thirtyDaysLater = new Date(subscriptionDate);
  thirtyDaysLater.setDate(thirtyDaysLater.getDate() + 30);
  
  return currentDate <= thirtyDaysLater ? 'active' : 'inactive';
}

// Function to update all subscription statuses based on dates
function updateSubscriptionStatuses() {
  subscriptions.forEach(sub => {
    const newStatus = validateSubscriptionStatus(sub);
    if (sub.status !== newStatus) {
      console.log(`Subscription ${sub.id} status changed from ${sub.status} to ${newStatus}`);
      sub.status = newStatus;
    }
  });
}

// Scheduled task: Update subscription statuses hourly for testing (change to daily in production)
cron.schedule('0 * * * *', () => {
  console.log('Running hourly subscription status validation...');
  updateSubscriptionStatuses();
  console.log('Hourly subscription status validation completed');
});

// Routes
app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/subscriptions', (req, res) => {
  // Update statuses before returning data to ensure current status
  updateSubscriptionStatuses();
  res.json(subscriptions);
});

// Manual endpoint to trigger status updates
app.post('/api/subscriptions/update-statuses', (req, res) => {
  console.log('Manual status update triggered...');
  updateSubscriptionStatuses();
  res.json({ message: 'Subscription statuses updated successfully' });
});

app.post('/api/subscriptions', (req, res) => {
  const newSub = { 
    id: subscriptions.length + 1, 
    subscriptionDate: req.body.subscriptionDate || new Date().toISOString().split('T')[0],
    ...req.body 
  };
  subscriptions.push(newSub);
  // Update status based on date
  newSub.status = validateSubscriptionStatus(newSub);
  res.json(newSub);
});

app.put('/api/subscriptions/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = subscriptions.findIndex(s => s.id === id);
  if (index !== -1) {
    subscriptions[index] = { ...subscriptions[index], ...req.body };
    // Update status based on new data
    subscriptions[index].status = validateSubscriptionStatus(subscriptions[index]);
    res.json(subscriptions[index]);
  } else {
    res.status(404).json({ message: 'Subscription not found' });
  }
});

// Update subscription date and revalidate status
app.put('/api/subscriptions/:id/date', (req, res) => {
  const id = parseInt(req.params.id);
  const { subscriptionDate } = req.body;
  
  console.log(`Updating subscription ${id} with date: ${subscriptionDate}`);
  
  if (!subscriptionDate) {
    return res.status(400).json({ message: 'Subscription date is required' });
  }
  
  // Validate date format
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(subscriptionDate)) {
    return res.status(400).json({ message: 'Invalid date format. Use YYYY-MM-DD' });
  }
  
  const index = subscriptions.findIndex(s => s.id === id);
  if (index !== -1) {
    try {
      subscriptions[index].subscriptionDate = subscriptionDate;
      subscriptions[index].status = validateSubscriptionStatus(subscriptions[index]);
      console.log(`Subscription ${id} updated successfully. New status: ${subscriptions[index].status}`);
      res.json(subscriptions[index]);
    } catch (error) {
      console.error('Error updating subscription:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  } else {
    res.status(404).json({ message: 'Subscription not found' });
  }
});

app.get('/api/payments', (req, res) => {
  res.json(payments);
});

app.post('/api/payments', (req, res) => {
  const newPayment = { id: payments.length + 1, ...req.body, status: 'completed', date: new Date().toISOString().split('T')[0] };
  payments.push(newPayment);
  // Generate invoice
  const invoice = { id: invoices.length + 1, paymentId: newPayment.id, userId: req.body.userId, amount: newPayment.amount, date: newPayment.date };
  invoices.push(invoice);
  res.json(newPayment);
});

app.get('/api/invoices', (req, res) => {
  res.json(invoices);
});

app.get('/api/analytics', (req, res) => {
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const activeSubscriptions = subscriptions.filter(s => s.status === 'active').length;
  res.json({ totalRevenue, activeSubscriptions, paymentsCount: payments.length });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});