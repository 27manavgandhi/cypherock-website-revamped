// src/pages/api/purchasers.json.ts
import type { APIRoute } from 'astro';

// Access the secret token from the environment.
const SECRET_TOKEN = import.meta.env.SECRET_TOKEN;

const recentPurchasers = [
  { name: 'Aarav S.', location: 'Delhi' },
  { name: 'Sai P.', location: 'Bangalore' },
  { name: 'Anika M.', location: 'Mumbai' },
  { name: 'Arjun K.', location: 'Chennai' },
  { name: 'Divya R.', location: 'Kolkata' },
  { name: 'Rohan B.', location: 'Hyderabad' },
  { name: 'Priya N.', location: 'Pune' },
  { name: 'Aditya V.', location: 'Ahmedabad' },
  { name: 'Sneha J.', location: 'Surat' },
  { name: 'Vikram T.', location: 'Jaipur' },
  { name: 'P. Patel', location: 'Gujarat' },
  { name: 'S. Sharma', location: 'Uttar Pradesh' },
  { name: 'M. Khan', location: 'Maharashtra' },
  { name: 'K. Reddy', location: 'Telangana' },
  { name: 'A. Nair', location: 'Kerala' },
  { name: 'J. Singh', location: 'Punjab' },
  { name: 'L. Yadav', location: 'Bihar' },
  { name: 'N. Verma', location: 'Rajasthan' },
  { name: 'S. Mukherjee', location: 'West Bengal' },
  { name: 'R. Kapoor', location: 'Delhi' },
  { name: 'T. Rao', location: 'Andhra Pradesh' },
  // New purchaser entry
  { name: 'Lo**y', location: 'Germany' }
  // Add more if needed...
];

export const get: APIRoute = async ({ request }) => {
  const url = new URL(request.url);
  const token = url.searchParams.get('token');

  // Validate the token.
  if (token !== SECRET_TOKEN) {
    return new Response('Forbidden', { status: 403 });
  }

  // Shuffle array using Fisher-Yates algorithm.
  const shuffled = recentPurchasers.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Return first 10 elements.
  const shuffledData = shuffled.slice(0, 10);

  return new Response(JSON.stringify(shuffledData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'X-Robots-Tag': 'noindex, nofollow' // Prevent indexing by search engines.
    }
  });
};
