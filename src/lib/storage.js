const STORAGE_KEY = 'crm_workspace_v1';

export const initialData = {
  settings: {
    workspaceName: 'Acme Growth CRM',
    currency: '$',
    stages: ['Lead', 'Qualified', 'Proposal', 'Closed Won'],
  },
  contacts: [
    {
      id: 'c-1',
      name: 'Amara Okafor',
      email: 'amara@techbridge.io',
      phone: '+237 670 00 11 22',
      company: 'TechBridge Solutions',
      companyDescription: 'B2B cloud infrastructure and logistics software provider.',
      dealValue: 4500,
      stage: 'Proposal',
    },
    {
      id: 'c-2',
      name: 'David Mensah',
      email: 'dmensah@greenagro.com',
      phone: '+237 699 44 55 66',
      company: 'GreenAgro Exports',
      companyDescription: 'Agricultural supply chain and cold-storage distributor.',
      dealValue: 8200,
      stage: 'Qualified',
    },
  ],
  activities: [
    {
      id: 'a-1',
      action: 'Moved TechBridge Solutions to Proposal stage',
      timestamp: new Date().toLocaleString(),
    },
  ],
};

export function loadCRMData() {
  if (typeof window === 'undefined') return initialData;
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : initialData;
}

export function saveCRMData(data) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
}
