'use client';

import { useState, useEffect } from 'react';

interface Lead {
  id: string;
  businessName: string;
  industry?: string;
  city?: string;
  phone?: string;
  email?: string;
  status: string;
  preview?: any;
  fulfillment?: any;
}

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [form, setForm] = useState({
    businessName: '',
    industry: '',
    city: 'Bakersfield',
    phone: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);

  const fetchLeads = async () => {
    const res = await fetch('/api/leads');
    const data = await res.json();
    setLeads(data);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const addLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ businessName: '', industry: '', city: 'Bakersfield', phone: '', email: '' });
    await fetchLeads();
    setLoading(false);
  };

  const generatePreview = async (id: string) => {
    setLoading(true);
    await fetch(`/api/preview/${id}`, { method: 'POST' });
    await fetchLeads();
    setLoading(false);
  };

  const convertLead = async (id: string) => {
    setLoading(true);
    await fetch(`/api/convert/${id}`, { method: 'POST' });
    await fetchLeads();
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Launch Local AI Agency</h1>
        <p className="text-gray-600 mb-8">Automated lead → outreach → preview → paid fulfillment on autopilot</p>

        {/* Add Lead Form */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Add Lead (from your generator or manual)</h2>
          <form onSubmit={addLead} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              placeholder="Business Name"
              className="border rounded px-3 py-2"
              value={form.businessName}
              onChange={e => setForm({ ...form, businessName: e.target.value })}
              required
            />
            <input
              placeholder="Industry (e.g. Plumbing)"
              className="border rounded px-3 py-2"
              value={form.industry}
              onChange={e => setForm({ ...form, industry: e.target.value })}
            />
            <input
              placeholder="City"
              className="border rounded px-3 py-2"
              value={form.city}
              onChange={e => setForm({ ...form, city: e.target.value })}
            />
            <input
              placeholder="Phone"
              className="border rounded px-3 py-2"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />
            <input
              placeholder="Email"
              type="email"
              className="border rounded px-3 py-2"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Lead + Start Outreach'}
            </button>
          </form>
        </div>

        {/* Leads List */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <h2 className="text-xl font-semibold p-6 border-b">Leads Pipeline</h2>
          <div className="divide-y">
            {leads.length === 0 && (
              <p className="p-6 text-gray-500">No leads yet. Add one above or POST to /api/leads from your generator.</p>
            )}
            {leads.map(lead => (
              <div key={lead.id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold">{lead.businessName}</h3>
                    <p className="text-sm text-gray-600">
                      {lead.industry} • {lead.city} • {lead.phone || 'no phone'} • {lead.email || 'no email'}
                    </p>
                    <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                      lead.status === 'fulfilled' ? 'bg-green-100 text-green-800' :
                      lead.status === 'preview_sent' ? 'bg-purple-100 text-purple-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {lead.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => generatePreview(lead.id)}
                      disabled={loading}
                      className="bg-purple-600 text-white text-sm px-3 py-1 rounded hover:bg-purple-700"
                    >
                      Generate Preview
                    </button>
                    <button
                      onClick={() => convertLead(lead.id)}
                      disabled={loading}
                      className="bg-green-600 text-white text-sm px-3 py-1 rounded hover:bg-green-700"
                    >
                      Mark Paid + Fulfill
                    </button>
                  </div>
                </div>
                {lead.preview && (
                  <div className="mt-4 p-4 bg-gray-100 rounded text-sm whitespace-pre-wrap max-h-48 overflow-auto">
                    {lead.preview.textPreview}
                  </div>
                )}
                {lead.fulfillment && (
                  <div className="mt-4 p-4 bg-green-50 rounded text-sm">
                    <strong>Fulfillment Results:</strong>
                    <pre className="mt-2">{JSON.stringify(lead.fulfillment, null, 2)}</pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
