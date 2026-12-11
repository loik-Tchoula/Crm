'use client';
import { useState, useEffect } from 'react';
import { loadCRMData, saveCRMData, initialData } from '@/lib/storage';
import ContactForm from '@/components/ContactForm';
import KanbanBoard from '@/components/KanbanBoard';

export default function CRMDashboard() {
  const [data, setData] = useState(initialData);
  const [activeTab, setActiveTab] = useState('pipeline');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setData(loadCRMData());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) saveCRMData(data);
  }, [data, isLoaded]);

  const logActivity = (message) => ({
    id: `a-${Date.now()}`,
    action: message,
    timestamp: new Date().toLocaleString(),
  });

  const handleAddContact = (newContact) => {
    setData((prev) => ({
      ...prev,
      contacts: [newContact, ...prev.contacts],
      activities: [
        logActivity(`Added ${newContact.name} (${newContact.company}) to ${newContact.stage}`),
        ...prev.activities,
      ],
    }));
  };

  const handleMoveStage = (contactId, newStage) => {
    const target = data.contacts.find((c) => c.id === contactId);
    if (!target || target.stage === newStage) return;

    setData((prev) => ({
      ...prev,
      contacts: prev.contacts.map((c) => (c.id === contactId ? { ...c, stage: newStage } : c)),
      activities: [
        logActivity(`Moved ${target.company} from ${target.stage} to ${newStage}`),
        ...prev.activities,
      ],
    }));
  };

  const handleResetDemo = () => {
    setData(initialData);
    saveCRMData(initialData);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-200 p-5 flex flex-col justify-between">
        <div>
          <div className="mb-8">
            <h1 className="text-xl font-bold text-white tracking-tight">{data.settings.workspaceName}</h1>
            <p className="text-xs text-slate-400 mt-1">Sales & Pipeline Workspace</p>
          </div>
          <nav className="space-y-1.5">
            {[
              { id: 'pipeline', label: 'Pipeline & Kanban' },
              { id: 'contacts', label: 'Contacts & Companies' },
              { id: 'activity', label: 'Activity Log' },
              { id: 'settings', label: 'Settings' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="pt-6 border-t border-slate-800 text-xs text-slate-400">
          Total Pipeline: {data.settings.currency}
          {data.contacts.reduce((sum, c) => sum + c.dealValue, 0).toLocaleString()}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full space-y-6">
        {activeTab === 'pipeline' && (
          <>
            <ContactForm stages={data.settings.stages} onAddContact={handleAddContact} />
            <KanbanBoard
              contacts={data.contacts}
              stages={data.settings.stages}
              currency={data.settings.currency}
              onMoveStage={handleMoveStage}
            />
          </>
        )}

        {activeTab === 'contacts' && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="text-lg font-semibold">Contacts & Company Profiles</h2>
            </div>
            <div className="divide-y divide-slate-200">
              {data.contacts.map((contact) => (
                <div key={contact.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">{contact.name} — <span className="text-indigo-600">{contact.company}</span></h3>
                    <p className="text-xs text-slate-500 mt-0.5">{contact.email} • {contact.phone}</p>
                    <p className="text-sm text-slate-600 mt-2">{contact.companyDescription || 'No company description added.'}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-1 text-xs font-medium rounded-full bg-indigo-50 text-indigo-700">
                      {contact.stage}
                    </span>
                    <p className="text-sm font-bold text-slate-800 mt-1">
                      {data.settings.currency}{contact.dealValue.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold mb-4">System Activity Log</h2>
            <ul className="space-y-3">
              {data.activities.map((item) => (
                <li key={item.id} className="flex justify-between items-center text-sm border-b border-slate-100 pb-2.5">
                  <span className="text-slate-700">{item.action}</span>
                  <span className="text-xs text-slate-400">{item.timestamp}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 max-w-xl space-y-5">
            <h2 className="text-lg font-semibold">Workspace Settings</h2>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Workspace Name</label>
              <input
                type="text"
                value={data.settings.workspaceName}
                onChange={(e) =>
                  setData({ ...data, settings: { ...data.settings, workspaceName: e.target.value } })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Currency Symbol</label>
              <input
                type="text"
                value={data.settings.currency}
                onChange={(e) =>
                  setData({ ...data, settings: { ...data.settings, currency: e.target.value } })
                }
                className="w-24 px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="pt-4 border-t border-slate-200">
              <button
                onClick={handleResetDemo}
                className="px-4 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-semibold rounded-lg border border-rose-200"
              >
                Reset Workspace Data to Default
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

