'use client';
import { useState } from 'react';

export default function ContactForm({ stages, onAddContact }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    companyDescription: '',
    dealValue: '',
    stage: stages[0] || 'Lead',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.company) return;

    onAddContact({
      ...form,
      id: `c-${Date.now()}`,
      dealValue: Number(form.dealValue) || 0,
    });

    setForm({
      name: '',
      email: '',
      phone: '',
      company: '',
      companyDescription: '',
      dealValue: '',
      stage: stages[0] || 'Lead',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
      <h2 className="text-lg font-semibold text-slate-800">Add New Contact & Deal</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Contact Name *</label>
          <input
            type="text"
            required
            placeholder="Jane Doe"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Email Address</label>
          <input
            type="email"
            placeholder="jane@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Company Name *</label>
          <input
            type="text"
            required
            placeholder="Acme Corp"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Deal Value & Stage</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="5000"
              value={form.dealValue}
              onChange={(e) => setForm({ ...form, dealValue: e.target.value })}
              className="w-1/2 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <select
              value={form.stage}
              onChange={(e) => setForm({ ...form, stage: e.target.value })}
              className="w-1/2 px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              {stages.map((stage) => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1">Company Description</label>
        <textarea
          rows="2"
          placeholder="Brief overview of the company's industry, size, or needs..."
          value={form.companyDescription}
          onChange={(e) => setForm({ ...form, companyDescription: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
      >
        Save to Pipeline
      </button>
    </form>
  );
}
