// File: pages/api/properties.ts

import type { NextApiRequest, NextApiResponse } from 'next';

// This is our temporary, in-memory "database" of properties.
const properties = [
  { 
    id: '1', 
    name: 'Luxury Beachfront Villa', 
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=400', 
    rating: 4.9, 
    address: { city: 'Malibu', country: 'USA' }, 
    price: 750 
  },
  { 
    id: '2', 
    name: 'Cozy Mountain Cabin', 
    image: 'https://images.unsplash.com/photo-1559739223-ce2b3353b64b?q=80&w=400', 
    rating: 4.7, 
    address: { city: 'Aspen', country: 'USA' }, 
    price: 350 
  },
  { 
    id: '3', 
    name: 'Modern Downtown Loft', 
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=400', 
    rating: 4.8, 
    address: { city: 'New York', country: 'USA' }, 
    price: 550 
  },
  { 
    id: '4', 
    name: 'Charming Countryside Cottage', 
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2e0?q=80&w=400', 
    rating: 4.9, 
    address: { city: 'Cotswolds', country: 'UK' }, 
    price: 250 
  },
];

// This is the handler function that runs when a request is made.
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // It simply sends back the list of properties with a 200 OK status.
  res.status(200).json(properties);
}