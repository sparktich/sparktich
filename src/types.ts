/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  benefits: string[];
  applications: string[];
  surfacePrep: string;
  coverage: string; // e.g. "120-140 sq.ft/litre/coat"
  dryingTime: string; // e.g. "30 minutes (touch), 4 hours (re-coat)"
  sizes: string[]; // e.g. ["1L", "4L", "10L", "20L"]
  colors: string[]; // List of popular color codes/names
  recommendedPrimer: string;
  tdsUrl: string;
  sdsUrl: string;
  imageUrl: string;
  pricePerLiter: number;
}

export interface ColorShade {
  hex: string;
  name: string;
  code: string;
  family: 'Red' | 'Yellow' | 'Blue' | 'Green' | 'Orange' | 'Neutral' | 'Pastel';
  isTrending?: boolean;
}

export interface Dealer {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  email: string;
  lat: number;
  lng: number;
  isAuthorized: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'News' | 'Blog' | 'Product Launch' | 'CSR';
  summary: string;
  content: string;
  date: string;
  imageUrl: string;
  author: string;
}

export interface ProjectCase {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Infrastructure';
  description: string;
  beforeImage: string;
  afterImage: string;
  location: string;
  year: string;
}

export interface JobOpening {
  id: string;
  title: string;
  category: 'R&D' | 'Marketing' | 'Sales' | 'Operations' | 'IT';
  location: string;
  type: 'Full-time' | 'Contract' | 'Internship';
  description: string;
  requirements: string[];
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  wishlist: string[]; // product IDs
  savedColors: string[]; // hex values
  orders: {
    id: string;
    date: string;
    total: number;
    status: 'Pending' | 'Shipped' | 'Delivered';
    items: { productName: string; qty: number; total: number }[];
  }[];
}

export interface DealerProfile {
  id: string;
  companyName: string;
  email: string;
  creditLimit: number;
  balance: number;
  orders: {
    id: string;
    date: string;
    total: number;
    status: 'Processing' | 'In Transit' | 'Delivered';
    items: { productName: string; qty: number; total: number }[];
  }[];
  inventory: { productName: string; stock: number; minStock: number }[];
}
