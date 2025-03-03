// src/pages/api/purchasers.json.ts
import type { APIRoute } from 'astro';

const recentPurchasers = [
  { name: 'Aarav S.', location: 'Delhi', date: '2025-01-28' },
  { name: 'Sai P.', location: 'Bangalore', date: '2025-01-25' },
  { name: 'Anika M.', location: 'Mumbai', date: '2025-01-20' },
  { name: 'Arjun K.', location: 'Chennai', date: '2025-01-18' },
  { name: 'Divya R.', location: 'Kolkata', date: '2025-01-15' },
  { name: 'Rohan B.', location: 'Hyderabad', date: '2025-01-12' },
  { name: 'Priya N.', location: 'Pune', date: '2025-01-10' },
  { name: 'Aditya V.', location: 'Ahmedabad', date: '2025-01-08' },
  { name: 'Sneha J.', location: 'Surat', date: '2025-01-05' },
  { name: 'Vikram T.', location: 'Jaipur', date: '2025-01-03' },
  { name: 'P. Patel', location: 'Gujarat', date: '2025-01-22' },
  { name: 'S. Sharma', location: 'Uttar Pradesh', date: '2025-01-19' },
  { name: 'M. Khan', location: 'Maharashtra', date: '2025-01-14' },
  { name: 'K. Reddy', location: 'Telangana', date: '2025-01-09' },
  { name: 'A. Nair', location: 'Kerala', date: '2025-01-07' },
  { name: 'J. Singh', location: 'Punjab', date: '2025-01-02' },
  { name: 'L. Yadav', location: 'Bihar', date: '2025-01-30' },
  { name: 'N. Verma', location: 'Rajasthan', date: '2025-01-27' },
  { name: 'S. Mukherjee', location: 'West Bengal', date: '2025-01-17' },
  { name: 'R. Kapoor', location: 'Delhi', date: '2025-01-11' },
  { name: 'T. Rao', location: 'Andhra Pradesh', date: '2025-01-05' }
  // Add more fake data as needed...
];

export const get: APIRoute = async () => {
  // You *could* add more sophisticated logic here, like:
  // - Randomizing the order of purchasers.
  // - Selecting a *subset* of purchasers (e.g., 5 random purchasers).
  // - (If you had a real database) Filtering by date to get only recent purchases.

  // Shuffle array (Fisher-Yates shuffle)
  for (let i = recentPurchasers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [recentPurchasers[i], recentPurchasers[j]] = [
      recentPurchasers[j],
      recentPurchasers[i]
    ];
  }

  // Return first 10 elements
  const shuffledData = recentPurchasers.slice(0, 10);

  return new Response(JSON.stringify(shuffledData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache, no-store, must-revalidate' // Prevent caching
    }
  });
};
