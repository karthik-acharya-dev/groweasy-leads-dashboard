'use client';
import { useState, useEffect } from 'react';
import { 
  LayoutGrid, Rocket, Database, MessageSquare, Users, Megaphone, 
  UserPlus, MessageCircle, Phone, Layout, ChevronRight, Plus, 
  Check, User
} from 'lucide-react';

export default function Sidebar() {
  const [orgs, setOrgs] = useState([]);
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [orgDropdownOpen, setOrgDropdownOpen] = useState(false);

  useEffect(() => {
    fetch('/api/users/organisations')
      .then(res => res.json())
      .then(data => {
        if (data && data.data) {
          setOrgs(data.data);
          const growEasy = data.data.find(o => o.name === 'GrowEasy AI');
          setSelectedOrg(growEasy || data.data[0]);
        }
      });
  }, []);

  const navItemsMain = [
    { name: 'Dashboard', icon: LayoutGrid, active: false },
    { name: 'Generate Leads', icon: Rocket, active: false },
    { name: 'Manage Leads', icon: Database, active: true },
    { name: 'Engage Leads', icon: MessageSquare, active: false },
  ];

  const navItemsControlCenter = [
    { name: 'Team Members', icon: Users, active: false },
    { name: 'Lead Sources', icon: Megaphone, active: false },
    { name: 'Ad Accounts', icon: UserPlus, active: false },
    { name: 'WhatsApp Account', icon: MessageCircle, active: false },
    { name: 'Tele Calling', icon: Phone, active: false },
    { name: 'CRM Fields', icon: Layout, active: false },
  ];

  const getOrgIcon = (name) => {
    if (name === 'GrowEasy AI') {
      return (
        <div className="w-8 h-8 rounded-lg bg-[#eaf4f2] p-1 flex items-center justify-center shrink-0">
          <img src="/groweasy-logo-square.svg" alt="GE" className="w-full h-full text-[#1e5b53]" />
        </div>
      );
    }
    const initialsColors = {
      'T': 'bg-blue-50 text-blue-600',
      'V': 'bg-blue-50 text-blue-600',
      'S': 'bg-orange-50 text-orange-600'
    };
    const letter = name?.charAt(0) || 'O';
    const classes = initialsColors[letter] || 'bg-gray-100 text-gray-600';
    return (
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 ${classes}`}>
        {letter}
      </div>
    );
  };

  return (
    <aside className="w-[260px] h-screen bg-white flex flex-col border-r border-gray-250/70 shrink-0 select-none">
      
      {/* Brand Header */}
      <div className="p-6 pb-4 flex items-center gap-3">
        <img 
          src="/groweasy-logo-square.svg" 
          alt="GrowEasy Logo" 
          className="w-7 h-7 rounded-lg text-[#1e5b53]" 
        />
        <span className="font-bold text-[20px] text-gray-900 tracking-tight">GrowEasy</span>
      </div>

      {/* Organization Switcher */}
      <div className="px-6 pb-4 relative">
        <button 
          onClick={() => setOrgDropdownOpen(!orgDropdownOpen)}
          className="w-full flex items-center justify-between p-2.5 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 active:bg-gray-100 transition-all shadow-sm"
        >
          <div className="flex items-center gap-3">
            {getOrgIcon(selectedOrg?.name)}
            <div className="text-left">
              <div className="font-bold text-[13px] text-gray-900 leading-tight">{selectedOrg?.name || 'Loading...'}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">{selectedOrg?.role || 'OWNER'}</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>

        {/* Dropdown Menu */}
        {orgDropdownOpen && (
          <div className="absolute top-full left-6 right-6 mt-2 bg-white border border-gray-200 rounded-2xl shadow-lg z-50 p-2">
            <div className="space-y-1">
              {orgs.map((org) => (
                <button
                  key={org.id}
                  onClick={() => { setSelectedOrg(org); setOrgDropdownOpen(false); }}
                  className={`w-full flex items-center justify-between p-2 rounded-xl transition-all ${selectedOrg?.id === org.id ? 'bg-[#eaf4f2]' : 'hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    {getOrgIcon(org.name)}
                    <div className="text-left">
                      <div className={`text-[13px] font-bold ${selectedOrg?.id === org.id ? 'text-[#1e5b53]' : 'text-gray-700'}`}>{org.name}</div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{org.role}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            
            <div className="mt-2 pt-2 border-t border-gray-100">
              <button className="w-full py-2.5 border border-dashed border-gray-300 rounded-xl text-[13px] font-bold text-gray-500 hover:text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50 transition-all">
                <Plus className="w-4 h-4" /> Add Business
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-6 py-2 space-y-6 custom-sidebar-scrollbar">
        
        {/* Main Section */}
        <div>
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Main</h3>
          <div className="space-y-0.5">
            {navItemsMain.map((item) => (
              <a
                key={item.name}
                href="#"
                className={`flex items-center gap-3 px-3 py-2 rounded-full text-[13px] font-semibold transition-all ${item.active ? 'bg-[#eaf4f2] text-[#1e5b53]' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'}`}
              >
                <item.icon className={`w-4.5 h-4.5 ${item.active ? 'text-[#1e5b53]' : 'text-gray-400'}`} />
                {item.name}
              </a>
            ))}
          </div>
        </div>

        {/* Control Center Section */}
        <div>
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Control Center</h3>
          <div className="space-y-0.5">
            {navItemsControlCenter.map((item) => (
              <a
                key={item.name}
                href="#"
                className="flex items-center gap-3 px-3 py-2 rounded-full text-[13px] font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all"
              >
                <item.icon className="w-4.5 h-4.5 text-gray-400" />
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-150 bg-white shrink-0">
        <a
          href="#"
          className="flex items-center gap-3 px-5 py-2.5 rounded-full text-[13px] font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all"
        >
          <User className="w-4.5 h-4.5 text-gray-400" />
          Business Center
        </a>
      </div>

    </aside>
  );
}
