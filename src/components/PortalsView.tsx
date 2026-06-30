/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Lock, User, Sliders, ShieldCheck, FileText, ShoppingBag, 
  Settings, Key, AlertTriangle, ArrowRight, BarChart3, CheckCircle2, 
  Warehouse, DollarSign, Eye, RefreshCw, Layers, PlusCircle, Trash2, Edit 
} from 'lucide-react';
import { productsList, colorFamiliesList, dealersList } from '../data/paintsData';

interface PortalsViewProps {
  initialMode: 'customer' | 'dealer' | 'admin';
  savedColors: string[];
  wishlist: string[];
  onRemoveFromWishlist: (productId: string) => void;
}

export default function PortalsView({ initialMode, savedColors, wishlist, onRemoveFromWishlist }: PortalsViewProps) {
  const [activePortal, setActivePortal] = useState<'customer' | 'dealer' | 'admin'>(initialMode);
  
  // Auth state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Authenticated sessions
  const [dealerSession, setDealerSession] = useState<any>(null);
  const [customerSession, setCustomerSession] = useState<any>(null);

  // CMS mock states
  const [productsDb, setProductsDb] = useState(productsList);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('Interior Paints');
  const [newProductPrice, setNewProductPrice] = useState('18.50');

  // Admin Portal Sub-Tabs
  const [adminTab, setAdminTab] = useState<'products' | 'seo' | 'contact'>('products');

  // SEO manager states
  const [seoTitle, setSeoTitle] = useState('Sparktich Paints Pakistan | Premium Decorative & Industrial Coatings');
  const [seoDesc, setSeoDesc] = useState('Official website for Sparktich Paints by Sika Paint Industries (Pvt.) Ltd. Manufacturing world-class emulsions, protective polymers, and epoxy systems since 1988.');
  const [seoKeywords, setSeoKeywords] = useState('Sparktich Paints, Sika Paint Industries, Paint Pakistan, WeatherGuard, Epoxy floor, Lahore paint factory');

  // Contact inquiries state
  const [inquiries, setInquiries] = useState([
    { id: 'INQ-104', date: '2026-06-30', name: 'Al-Rehman Developers', email: 'rehman@developers.com', text: 'Requesting wholesale pricing quote for 400 Drums of WeatherGuard Max for multi-villa residential project in Lahore DHA Phase 6.', status: 'Pending' },
    { id: 'INQ-103', date: '2026-06-29', name: 'Zeeshan Steel Mills', email: 'zeeshan@steel.pk', text: 'Need technical datasheets and ASTM safety certificates for PolyShield Floor Epoxy System to fit concrete bays.', status: 'Replied' },
    { id: 'INQ-102', date: '2026-06-28', name: 'Fatima Hospital Trust', email: 'info@fatima.org', text: 'Interested in Anti-Bacterial Active Guard Emulsion. We require customized safe green-tint therapeutic shades.', status: 'Pending' }
  ]);

  // CMS Admin metrics
  const adminMetrics = {
    monthlyRevenue: 1458000,
    activeDealers: 1240,
    pendingInquiries: inquiries.filter(i => i.status === 'Pending').length,
    careerApps: 32
  };

  const auditLogs = [
    { time: '2026-06-30 08:14:10', actor: 'SYSTEM', event: 'Database automated cold backups completed successfully.' },
    { time: '2026-06-30 06:44:22', actor: 'Sarah_HR', event: 'Added 3 open positions inside R&D polymer division.' },
    { time: '2026-06-29 23:10:06', actor: 'Warren_Lab_API', event: 'Google Cloud Run microservices synced successfully.' },
    { time: '2026-06-29 15:30:12', actor: 'Dealer_Apex_NY', event: 'Secured purchase order ORD-9910 for 10 x Royale 20L cans.' }
  ];

  // Helper login action
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/portal/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, portalType: activePortal })
      });
      const data = await res.json();
      if (data.error) {
        setErrorMsg(data.error);
      } else {
        if (activePortal === 'dealer') {
          setDealerSession(data.profile);
        } else if (activePortal === 'customer') {
          setCustomerSession(data.profile);
        }
        setUsername('');
        setPassword('');
      }
    } catch (err) {
      setErrorMsg('Failed to establish contact with the core authentication endpoint.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    if (activePortal === 'dealer') setDealerSession(null);
    if (activePortal === 'customer') setCustomerSession(null);
    setErrorMsg('');
  };

  // CMS database modification handler
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim() || isNaN(parseFloat(newProductPrice))) return;

    const newProd = {
      id: `sparktich-custom-${Date.now()}`,
      name: newProductName,
      category: newProductCategory,
      tagline: 'Custom specification added via admin CMS',
      description: 'An expert-formulated coating added directly inside our live product table.',
      features: ['High weather resistance', 'Low VOC odor profiles'],
      benefits: ['Outstanding washability'],
      applications: ['Standard masonry walls'],
      surfacePrep: 'Ensure clean masonry prior to applying topcoats.',
      coverage: '120-140 sq.ft per liter',
      dryingTime: 'Touch dry in 30 mins',
      sizes: ['4L', '20L'],
      colors: ['#FFFFFF (Classic White)'],
      recommendedPrimer: 'Sparktich Universal Primer',
      tdsUrl: '/downloads/custom_tds.pdf',
      sdsUrl: '/downloads/custom_sds.pdf',
      imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=80',
      pricePerLiter: parseFloat(newProductPrice)
    };

    setProductsDb([newProd, ...productsDb]);
    setNewProductName('');
    setNewProductPrice('18.50');
  };

  const handleDeleteProduct = (id: string) => {
    setProductsDb(productsDb.filter(p => p.id !== id));
  };

  // ----------------------------------------------------
  // LOGIN FORM COMPONENT (Reusable for Dealer/Customer)
  // ----------------------------------------------------
  const renderLoginForm = (title: string, hint: string) => (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-gray-150 shadow-xl space-y-6 animate-in fade-in duration-200">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 bg-[#0A3D91]/10 text-[#0A3D91] rounded-full flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-black text-slate-900 tracking-tight">{title}</h2>
        <p className="text-xs text-slate-500 leading-normal">
          Authorized single-sign-on (SSO) credentials required.
        </p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Email Address</label>
          <input
            type="email"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:bg-white focus:outline-none"
            placeholder="dealer@sparktich.com or customer@sparktich.com"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:bg-white focus:outline-none"
            placeholder="Enter secure password"
          />
        </div>

        {errorMsg && (
          <div className="bg-red-50 border border-red-150 text-red-700 p-3 rounded-lg text-[11px] leading-relaxed">
            ⚠ {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoggingIn}
          className="w-full bg-[#0A3D91] hover:bg-[#0A3D91]/95 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
        >
          <span>{isLoggingIn ? 'Verifying Account...' : 'Log in Securely'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl space-y-1.5 text-[11px] text-blue-800 leading-relaxed">
        <span className="font-bold block uppercase tracking-wider text-[10px] text-blue-900">Demo Access Keys:</span>
        <p className="leading-normal">{hint}</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-10">
      
      {/* Tab Switcher */}
      <div className="flex bg-gray-100 p-1 rounded-2xl border border-gray-200 w-max mx-auto space-x-1">
        <button
          onClick={() => { setActivePortal('customer'); setErrorMsg(''); }}
          className={`flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
            activePortal === 'customer' ? 'bg-white text-[#0A3D91] shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Customer Portal</span>
        </button>
        <button
          onClick={() => { setActivePortal('dealer'); setErrorMsg(''); }}
          className={`flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
            activePortal === 'dealer' ? 'bg-white text-[#FF7A00] shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Dealer Portal</span>
        </button>
        <button
          onClick={() => { setActivePortal('admin'); setErrorMsg(''); }}
          className={`flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
            activePortal === 'admin' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>CMS Admin</span>
        </button>
      </div>

      {/* ----------------------------------------------------
          CUSTOMER PORTAL INTERFACE
          ---------------------------------------------------- */}
      {activePortal === 'customer' && (
        <div className="space-y-10">
          {!customerSession ? (
            renderLoginForm('Customer Account Sign-In', 'Log in with Username: "customer@sparktich.com" and Password: "customer123" to access your color library.')
          ) : (
            <div className="space-y-8 animate-in fade-in duration-350">
              
              {/* Header profile welcome card */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#42A5F5] font-bold block">SSO Session Verified</span>
                  <h3 className="text-2xl font-black text-white">Welcome, {customerSession.name}!</h3>
                  <p className="text-xs text-slate-400 mt-1">{customerSession.email} • Active Support Ticket: 0</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-white/10 hover:bg-white/15 border border-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer"
                >
                  Terminate Session
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Saved Colors & Swatches (6 Cols) */}
                <div className="lg:col-span-6 bg-white border border-gray-150 p-6 sm:p-8 rounded-2xl shadow-sm space-y-6">
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-3">
                    Your Curated Color Bookmarks ({savedColors.length + customerSession.savedColors.length})
                  </h4>

                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                    {/* Render saved shades from global wishlist state and session */}
                    {[...customerSession.savedColors, ...savedColors].map((hex, i) => (
                      <div key={i} className="bg-slate-50 border border-gray-100 rounded-xl p-2.5 text-center flex flex-col items-center">
                        <div className="w-10 h-10 rounded-lg shadow-inner border border-gray-200 mb-2" style={{ backgroundColor: hex }} />
                        <span className="font-mono text-[9px] font-bold text-slate-600 block">{hex}</span>
                      </div>
                    ))}
                    {(savedColors.length === 0 && customerSession.savedColors.length === 0) && (
                      <div className="col-span-full py-8 text-center text-xs text-slate-400">
                        Launch our Color Studio to save customized swatches directly.
                      </div>
                    )}
                  </div>
                </div>

                {/* Wishlist management & Cans tracking (6 Cols) */}
                <div className="lg:col-span-6 bg-white border border-gray-150 p-6 sm:p-8 rounded-2xl shadow-sm space-y-6">
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-3">
                    Your Favorite Paint Formulations ({wishlist.length})
                  </h4>

                  <div className="space-y-3 max-h-[300px] overflow-y-auto">
                    {wishlist.map((id) => {
                      const prod = productsList.find(p => p.id === id);
                      if (!prod) return null;
                      return (
                        <div key={id} className="flex justify-between items-center p-3 rounded-xl border border-gray-100 hover:bg-slate-50 text-xs gap-4">
                          <div className="space-y-0.5">
                            <span className="font-bold text-slate-800 block leading-snug">{prod.name}</span>
                            <span className="text-[10px] text-slate-400 font-medium">{prod.category} • ${prod.pricePerLiter}/L</span>
                          </div>
                          <button
                            onClick={() => onRemoveFromWishlist(id)}
                            className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                    {wishlist.length === 0 && (
                      <div className="text-center py-10 text-xs text-slate-400 leading-normal">
                        Your favorites log is currently vacant. Browse our coatings catalog to bookmark specified formulations.
                      </div>
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}
        </div>
      )}

      {/* ----------------------------------------------------
          DEALER PORTAL INTERFACE
          ---------------------------------------------------- */}
      {activePortal === 'dealer' && (
        <div className="space-y-10">
          {!dealerSession ? (
            renderLoginForm('Sparktich Trade Partner Terminal', 'Log in with Username: "dealer@sparktich.com" and Password: "sparktich123" to access invoice schedules and trade credit lines.')
          ) : (
            <div className="space-y-8 animate-in fade-in duration-350">
              
              {/* Header profile welcome card */}
              <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#FF7A00] font-bold block">Trade Partner Access Authorized</span>
                  <h3 className="text-2xl font-black text-white">{dealerSession.companyName}</h3>
                  <div className="flex items-center space-x-6 text-xs text-slate-400 mt-2">
                    <span>Partner ID: {dealerSession.id}</span>
                    <span>•</span>
                    <span>Approved Credit Limit: <strong>${dealerSession.creditLimit.toLocaleString()}</strong></span>
                  </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-white/10 hover:bg-white/15 border border-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase cursor-pointer"
                >
                  Log out Partner
                </button>
              </div>

              {/* Stats widgets */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-gray-150 p-6 rounded-2xl flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Current Outstanding balance</span>
                    <span className="block text-2xl font-black text-slate-900">${dealerSession.balance.toLocaleString()}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF7A00] flex items-center justify-center">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>
                <div className="bg-white border border-gray-150 p-6 rounded-2xl flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Available Trade Credit</span>
                    <span className="block text-2xl font-black text-green-700">${(dealerSession.creditLimit - dealerSession.balance).toLocaleString()}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
                <div className="bg-white border border-gray-150 p-6 rounded-2xl flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Active Shipments In Transit</span>
                    <span className="block text-2xl font-black text-slate-900">1</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0A3D91] flex items-center justify-center">
                    <Warehouse className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Dynamic order log and inventory tracking grids */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Purchase Order History (7 Cols) */}
                <div className="lg:col-span-7 bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-3">
                    Recent Purchase orders &amp; Bulk Shipments
                  </h4>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-gray-100 text-slate-400 font-bold uppercase">
                          <th className="py-2.5">Order ID</th>
                          <th className="py-2.5">Date</th>
                          <th className="py-2.5">Total USD</th>
                          <th className="py-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50 font-medium">
                        {dealerSession.orders.map((ord: any) => (
                          <tr key={ord.id}>
                            <td className="py-3 font-bold text-[#0A3D91]">{ord.id}</td>
                            <td className="py-3 text-slate-500">{ord.date}</td>
                            <td className="py-3 font-bold text-slate-900">${ord.total.toLocaleString()}</td>
                            <td className="py-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                ord.status === 'Processing' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
                              }`}>
                                {ord.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Local Warehouse Inventory Levels (5 Cols) */}
                <div className="lg:col-span-5 bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
                  <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-3">
                    Apex Wholesaler Stock Levels
                  </h4>

                  <div className="space-y-4">
                    {dealerSession.inventory.map((inv: any, idx: number) => {
                      const lowStock = inv.stock <= inv.minStock;
                      return (
                        <div key={idx} className="space-y-1 text-xs">
                          <div className="flex justify-between items-center font-bold">
                            <span className="text-slate-800 truncate max-w-[200px]">{inv.productName}</span>
                            <span className={lowStock ? 'text-red-600' : 'text-slate-500'}>
                              {inv.stock} Cans ({lowStock ? 'Low Stock' : 'Secure'})
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all ${
                                lowStock ? 'bg-red-500' : 'bg-[#0A3D91]'
                              }`}
                              style={{ width: `${Math.min((inv.stock / 80) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>
          )}
        </div>
      )}

      {/* ----------------------------------------------------
          CMS ADMIN CONTROL PORTAL
          ---------------------------------------------------- */}
      {activePortal === 'admin' && (
        <div className="space-y-10 animate-in fade-in duration-300">
          
          {/* Header statistics block */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-red-500 font-bold block">Enterprise CMS Environment active</span>
              <h3 className="text-2xl font-black text-white">Central Operations Center</h3>
              <p className="text-xs text-slate-400 mt-1">Status: Fully Operational • Secure JWT Tokens verified</p>
            </div>
            
            <div className="flex items-center space-x-2 text-xs font-bold text-red-500 bg-red-950/40 border border-red-900/40 py-2 px-4 rounded-xl">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
              <span>LIVE CLOUD SYSTEM</span>
            </div>
          </div>

          {/* KPI Dashboard Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Monthly Trade Revenue</span>
              <span className="block text-2xl font-black text-slate-900 mt-1">${adminMetrics.monthlyRevenue.toLocaleString()}</span>
            </div>
            <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Active Franchise Outlets</span>
              <span className="block text-2xl font-black text-[#0A3D91] mt-1">{adminMetrics.activeDealers}</span>
            </div>
            <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Pending Leads &amp; Quotes</span>
              <span className="block text-2xl font-black text-[#FF7A00] mt-1">{adminMetrics.pendingInquiries}</span>
            </div>
            <div className="bg-white border border-gray-150 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400">Career Submissions Logged</span>
              <span className="block text-2xl font-black text-purple-700 mt-1">{adminMetrics.careerApps}</span>
            </div>
          </div>

          {/* CMS Sub-Tabs Navigation */}
          <div className="flex bg-gray-100 border border-gray-200 p-1 rounded-2xl w-max space-x-1">
            <button
              onClick={() => setAdminTab('products')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                adminTab === 'products' ? 'bg-[#0A3D91] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Formulations DB
            </button>
            <button
              onClick={() => setAdminTab('seo')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                adminTab === 'seo' ? 'bg-[#0A3D91] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              SEO &amp; Sitemap
            </button>
            <button
              onClick={() => setAdminTab('contact')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                adminTab === 'contact' ? 'bg-[#0A3D91] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Leads &amp; Quotes ({inquiries.filter(i => i.status === 'Pending').length})
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Dynamic tab render (7 Cols) */}
            <div className="lg:col-span-7 bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              
              {/* TAB 1: FORMULATIONS DATABASE */}
              {adminTab === 'products' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center space-x-1.5">
                      <PlusCircle className="w-4 h-4 text-[#0A3D91]" />
                      <span>Interactive Formulation Database</span>
                    </h4>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">{productsDb.length} Items Listed</span>
                  </div>

                  {/* Add mini product form */}
                  <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-xl border border-gray-150 items-end">
                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Product Title</label>
                      <input 
                        type="text"
                        required
                        value={newProductName}
                        onChange={(e) => setNewProductName(e.target.value)}
                        placeholder="e.g. Sparktich Matte Clear Seal"
                        className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Category</label>
                      <select
                        value={newProductCategory}
                        onChange={(e) => setNewProductCategory(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs focus:outline-none"
                      >
                        <option value="Interior Paints">Interior Paints</option>
                        <option value="Exterior Paints">Exterior Paints</option>
                        <option value="Waterproofing">Waterproofing</option>
                        <option value="Floor Coatings">Floor Coatings</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price/L ($)</label>
                        <input 
                          type="text"
                          required
                          value={newProductPrice}
                          onChange={(e) => setNewProductPrice(e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs focus:outline-none"
                        />
                      </div>
                      <button 
                        type="submit"
                        className="bg-[#0A3D91] text-white py-2 px-3 rounded-lg text-xs font-bold hover:opacity-90 cursor-pointer"
                      >
                        Create
                      </button>
                    </div>
                  </form>

                  {/* Db products list */}
                  <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-2">
                    {productsDb.map((p) => (
                      <div key={p.id} className="flex justify-between items-center p-3 rounded-xl border border-gray-100 hover:bg-slate-50 text-xs">
                        <div className="space-y-0.5">
                          <span className="font-bold text-slate-850 block">{p.name}</span>
                          <span className="text-[10px] text-slate-400">{p.category} • Price: ${p.pricePerLiter}/L</span>
                        </div>
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg cursor-pointer"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: SEO & SITEMAP MANAGER */}
              {adminTab === 'seo' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center space-x-1.5">
                      <Settings className="w-4 h-4 text-[#FF7A00]" />
                      <span>Search Engine Optimization &amp; Metadata</span>
                    </h4>
                    <span className="text-[10px] bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold">Robot Indexable</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Global Meta Title (Max 60 chars)</label>
                      <input 
                        type="text"
                        value={seoTitle}
                        onChange={(e) => setSeoTitle(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-xs font-semibold focus:bg-white focus:outline-none text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Global Meta Description (Max 160 chars)</label>
                      <textarea 
                        rows={2}
                        value={seoDesc}
                        onChange={(e) => setSeoDesc(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-xs leading-normal focus:bg-white focus:outline-none text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Meta Keywords (Comma-separated)</label>
                      <input 
                        type="text"
                        value={seoKeywords}
                        onChange={(e) => setSeoKeywords(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-xs focus:bg-white focus:outline-none text-slate-700"
                      />
                    </div>
                  </div>

                  {/* Real Google SERP Snippet Preview */}
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-widest mb-1">Google Search Result Mockup</span>
                    <span className="text-xs text-slate-500 block truncate">https://sparktich.com</span>
                    <h5 className="text-sm font-semibold text-blue-800 hover:underline leading-tight cursor-pointer">
                      {seoTitle}
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {seoDesc}
                    </p>
                  </div>

                  {/* Dynamic sitemap generator */}
                    <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="space-y-0.5">
                      <span className="text-xs font-bold text-blue-950 block">Auto-Generate XML Sitemap</span>
                      <span className="text-[10px] text-blue-700 block">Re-index Home, About, Product listings, and Shade catalog pages instantly.</span>
                    </div>
                    <button
                      onClick={() => {
                        const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://sparktich.com/</loc>\n    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>https://sparktich.com/about</loc>\n    <lastmod>2026-06-30</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>`;
                        const blob = new Blob([sitemapContent], { type: 'text/xml' });
                        const link = document.createElement('a');
                        link.href = URL.createObjectURL(blob);
                        link.download = 'sitemap.xml';
                        link.click();
                      }}
                      className="bg-[#0A3D91] text-white hover:bg-[#0A3D91]/90 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer"
                    >
                      <span>Download sitemap.xml</span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 3: CONTACT INQUIRIES LEADS */}
              {adminTab === 'contact' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center space-x-1.5">
                      <FileText className="w-4 h-4 text-[#FF7A00]" />
                      <span>Commercial Leads &amp; Project Inquiries</span>
                    </h4>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">{inquiries.length} Messages logged</span>
                  </div>

                  <div className="space-y-4">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="border border-gray-150 rounded-xl p-4 space-y-3 bg-slate-50">
                        <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="font-bold text-slate-900 text-xs">{inq.name}</span>
                            <span className="text-[10px] text-slate-400 block">{inq.email} • ID: {inq.id}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            inq.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {inq.status}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed font-medium">
                          "{inq.text}"
                        </p>

                        <div className="flex justify-end gap-2 border-t border-gray-150/50 pt-2.5">
                          {inq.status === 'Pending' && (
                            <button
                              onClick={() => {
                                setInquiries(inquiries.map(i => i.id === inq.id ? { ...i, status: 'Replied' } : i));
                              }}
                              className="bg-[#0A3D91] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase cursor-pointer hover:bg-opacity-95"
                            >
                              Mark as Replied
                            </button>
                          )}
                          <span className="text-[10px] text-slate-400 self-center font-mono">{inq.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Live Security Audit Log (5 Cols) */}
            <div className="lg:col-span-5 bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-3 flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FF7A00]" />
                <span>Security &amp; Audit Logs</span>
              </h4>

              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {auditLogs.map((log, idx) => (
                  <div key={idx} className="space-y-1 text-[11px] leading-relaxed border-b border-gray-50 pb-2.5">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[9px] bg-gray-100 text-[#0A3D91] px-1.5 py-0.5 rounded font-bold uppercase">{log.actor}</span>
                      <span className="text-[9px] text-slate-400 font-mono">{log.time}</span>
                    </div>
                    <p className="text-slate-600 font-medium leading-normal">{log.event}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
