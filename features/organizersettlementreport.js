const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const secretKey = 'your-secret-key';

// Sample data for the report
const orders = [
  { organizer: "Organizer A", total: 1000, commission: 100 },
  { organizer: "Organizer B", total: 2000, commission: 200 },
  { organizer: "Organizer A", total: 3000, commission: 300 },
  { organizer: "Organizer C", total: 4000, commission: 400 }
];

// Middleware for verifying the token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).send('Unauthorized');
  }

  try {
    const decoded = jwt.verify(token, secretKey);
    if (decoded.role !== 'super-admin') {
      return res.status(403).send('Forbidden');
    }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).send('Unauthorized');
  }
};

// API endpoint for generating the report
app.get('/organizer-settlement-report', verifyToken, (req, res) => {
  // Calculate the report for each organizer
  const organizers = {};
  orders.forEach((order) => {
    if (!organizers[order.organizer]) {
      organizers[order.organizer] = {
        name: order.organizer,
        totalOrders: 0,
        totalCommission: 0,
        paidCommission: 0,
        remainingCommission: 0
      };
    }
    organizers[order.organizer].totalOrders += order.total;
    organizers[order.organizer].totalCommission += order.commission;
  });

  // Set paid and remaining commission for each organizer
  const payments = [
    { organizer: "Organizer A", paid: 200 },
    { organizer: "Organizer B", paid: 100 },
    { organizer: "Organizer C", paid: 0 }
  ];
  payments.forEach((payment) => {
    if (organizers[payment.organizer]) {
      organizers[payment.organizer].paidCommission = payment.paid;
      organizers[payment.organizer].remainingCommission = organizers[payment.organizer].totalCommission - payment.paid;
    }
  });

  // Return the report data as JSON
  res.json(Object.values(organizers));
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});
