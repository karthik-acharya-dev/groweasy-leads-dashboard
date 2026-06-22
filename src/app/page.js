'use client';
import { useState, useEffect, useRef } from 'react';
import {
  Search, Plus, Filter, MoreVertical, X, Phone, MessageCircle, Mail, Clock,
  Calendar, ExternalLink, Activity, ChevronDown, Check, Users, Target,
  Share2, Printer, ChevronRight, ChevronLeft, Edit3, RotateCcw, CalendarDays, HelpCircle,
  ChevronUp, User, Eye, Trash2, Tag, BarChart2, Globe, Bot, CheckCircle2, Sparkles, PlusCircle, Menu
} from 'lucide-react';
import { format } from 'date-fns';
import FollowUpModal from '../components/FollowUpModal/FollowUpModal';
import LeadDetailsPanel from '../components/LeadDetailsPanel/LeadDetailsPanel';
import Sidebar from '../components/Sidebar/Sidebar';
import LeadTable from '../components/LeadTable/LeadTable';
import LeadFilters from '../components/LeadFilters/LeadFilters';

export default function ManageLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [statusFilter, setStatusFilter] = useState('');
  const [qualityFilter, setQualityFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('');

  const [startDate, setStartDate] = useState('2026-04-19');
  const [endDate, setEndDate] = useState('2026-05-18');
  const [activeDatePreset, setActiveDatePreset] = useState('Last 30 Days');

  const [editingOwnerId, setEditingOwnerId] = useState(null);

  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [leadDetails, setLeadDetails] = useState(null);
  const [isLoadingLeads, setIsLoadingLeads] = useState(true);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  const [summaryExpanded, setSummaryExpanded] = useState(true);

  const [followUpLead, setFollowUpLead] = useState(null);
  const [isFollowUpModalOpen, setIsFollowUpModalOpen] = useState(false);

  const [visibleCount, setVisibleCount] = useState(11);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const fetchLeads = () => {
    setIsLoadingLeads(true);
    fetch('/api/org/leads')
      .then(res => res.json())
      .then(data => {
        if (data && data.data) {
          setLeads(data.data);
        }
        setIsLoadingLeads(false);
      });
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  useEffect(() => {
    if (selectedLeadId) {
      setIsLoadingDetails(true);
      fetch(`/api/org/leads/${selectedLeadId}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.data) {
            setLeadDetails(data.data);
          }
          setIsLoadingDetails(false);
        });
    } else {
      setLeadDetails(null);
    }
  }, [selectedLeadId]);

  const handleDatePresetClick = (preset) => {
    setActiveDatePreset(preset);
    const today = new Date("2026-05-18T12:00:00");
    let start = new Date(today);

    if (preset === 'Today') {
      start = new Date(today);
    } else if (preset === 'Last 7 Days') {
      start.setDate(today.getDate() - 7);
    } else if (preset === 'Last 30 Days') {
      start.setDate(today.getDate() - 30);
    } else if (preset === 'Last 2 Months') {
      start.setMonth(today.getMonth() - 2);
    }

    setStartDate(format(start, 'yyyy-MM-dd'));
    setEndDate(format(today, 'yyyy-MM-dd'));
  };

  const handleClearDate = () => {
    setStartDate('');
    setEndDate('');
    setActiveDatePreset(null);
  };

  const handleClearAll = () => {
    setStatusFilter('');
    setQualityFilter('');
    setSourceFilter('');
    setOwnerFilter('');
    handleClearDate();
  };

  const handleRefresh = () => {
    setSearchQuery('');
    handleClearAll();
    fetchLeads();
  };


  const handleDateClick = (clickedDate) => {
    const dateStr = format(clickedDate, 'yyyy-MM-dd');
    if (!startDate || (startDate && endDate)) {
      setStartDate(dateStr);
      setEndDate('');
      setActiveDatePreset(null);
    } else {
      const start = new Date(startDate + "T00:00:00");
      if (clickedDate < start) {
        setStartDate(dateStr);
      } else {
        setEndDate(dateStr);
        setActiveDatePreset(null);
        setDatePickerOpen(false);
      }
    }
  };

  const updateLead = async (leadId, updatedFields) => {
    try {
      const res = await fetch(`/api/org/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields)
      });
      const data = await res.json();
      if (data && data.data) {
        setLeads(prev => prev.map(l => l.id === leadId ? { ...l, ...data.data.lead } : l));
        if (selectedLeadId === leadId) {
          setLeadDetails(prev => ({
            ...prev,
            lead: { ...prev.lead, ...data.data.lead }
          }));
        }
      }
    } catch (err) {
      console.error("Error updating lead:", err);
    }
  };

  const handleToggleCallStatus = (lead) => {
    const currentStatus = lead.crm?.call_status_today;
    const nextStatus = currentStatus === 'Done' ? 'Mark done' : 'Done';
    updateLead(lead.id, { crm: { call_status_today: nextStatus } });
  };

  const handleOpenFollowUp = (lead, e) => {
    if (e) e.stopPropagation();
    setFollowUpLead(lead);
    setIsFollowUpModalOpen(true);
  };

  const handleSaveFollowUp = (dateTime) => {
    if (followUpLead) {
      updateLead(followUpLead.id, { crm: { next_follow_up: dateTime } });
    }
  };

  const handleOwnerChange = (leadId, ownerName) => {
    updateLead(leadId, { owner_name: ownerName });
    setEditingOwnerId(null);
  };

  const getSourceDisplay = (sourceType) => {
    if (!sourceType) return '—';
    return sourceType.charAt(0) + sourceType.slice(1).toLowerCase();
  };

  const filteredLeads = leads.filter(lead => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = !query ||
      lead.name?.toLowerCase().includes(query) ||
      lead.email?.toLowerCase().includes(query) ||
      lead.mobile?.toLowerCase().includes(query) ||
      lead.company?.toLowerCase().includes(query);

    const matchesStatus = !statusFilter || lead.crm?.status === statusFilter;
    const matchesQuality = !qualityFilter || lead.crm?.quality === qualityFilter;
    const matchesSource = !sourceFilter || lead.source?.type === sourceFilter;
    const matchesOwner = !ownerFilter || lead.owner_name === ownerFilter;

    let matchesDate = true;
    if (startDate && endDate && lead.created_at) {
      const createdMs = (lead.created_at._seconds || lead.created_at.seconds) * 1000;
      const startMs = new Date(startDate + "T00:00:00").getTime();
      const endMs = new Date(endDate + "T23:59:59").getTime();
      matchesDate = createdMs >= startMs && createdMs <= endMs;
    }

    return matchesSearch && matchesStatus && matchesQuality && matchesSource && matchesOwner && matchesDate;
  });

  const totalLeadsCount = leads.length;
  const contactedLeadsCount = leads.filter(l => l.crm?.status === 'Contacted').length;
  const salesDoneCount = leads.filter(l => l.crm?.status === 'Sales Done' || l.crm?.status === 'Won').length;
  const conversionRate = totalLeadsCount > 0 ? ((salesDoneCount / totalLeadsCount) * 100).toFixed(1) : '0.0';
  return (
    <div className="flex h-screen w-full relative bg-[#f4f6f8] font-sans">
      <Sidebar mobileOpen={mobileSidebarOpen} onClose={() => setMobileSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* Sticky Top Header */}
        <header className="bg-white border-b border-gray-250/70 px-8 py-5 z-10 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 transition-colors shrink-0"
              title="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">Manage Your Leads</h1>
              <p className="text-[13px] text-gray-500 mt-0.5">Monitor lead status, assign tasks, and close deals faster.</p>
            </div>
          </div>
        </header>

        {/* Scrollable Core Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 scrollbar-hide">

          {/* Filters Area */}
          <LeadFilters
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            qualityFilter={qualityFilter}
            setQualityFilter={setQualityFilter}
            sourceFilter={sourceFilter}
            setSourceFilter={setSourceFilter}
            ownerFilter={ownerFilter}
            setOwnerFilter={setOwnerFilter}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            activeDatePreset={activeDatePreset}
            setActiveDatePreset={setActiveDatePreset}
            handleClearAll={handleClearAll}
            handleClearDate={handleClearDate}
            handleDatePresetClick={handleDatePresetClick}
            handleDateClick={handleDateClick}
          />

          {/* Performance Overview Cards */}
          <div>
            <h3 className="text-[17px] font-bold text-gray-900 mb-4 tracking-tight">Performance Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

              <div className="bg-gradient-to-br from-white via-white/50 to-[#eaf4f2] border border-gray-200/40 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-gray-500">Total Leads</span>
                  <div className="w-8 h-8 rounded-full border border-gray-200/60 flex items-center justify-center text-gray-400">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <h4 className="text-[32px] font-black text-gray-900 leading-none">{totalLeadsCount}</h4>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white via-white/50 to-[#eaf4f2] border border-gray-200/40 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-gray-500">Contacted Leads</span>
                  <div className="w-8 h-8 rounded-full border border-gray-200/60 flex items-center justify-center text-gray-400">
                    <Phone className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <h4 className="text-[32px] font-black text-gray-900 leading-none">{contactedLeadsCount}</h4>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white via-white/50 to-[#eaf4f2] border border-gray-200/40 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-gray-500">Sales Done</span>
                  <div className="w-8 h-8 rounded-full border border-gray-200/60 flex items-center justify-center text-gray-400">
                    <Target className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <h4 className="text-[32px] font-black text-gray-900 leading-none">{salesDoneCount}</h4>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white via-white/50 to-[#eaf4f2] border border-gray-200/40 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-gray-500">Conversion Rate</span>
                  <div className="w-8 h-8 rounded-full border border-gray-200/60 flex items-center justify-center text-gray-400">
                    <Target className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <h4 className="text-[32px] font-black text-gray-900 leading-none">{conversionRate}%</h4>
                </div>
              </div>

            </div>
          </div>

          {/* Section: Your Leads & Filters */}
          <div className="flex items-start gap-6 relative">
            <LeadTable
              filteredLeads={filteredLeads}
              selectedLeadId={selectedLeadId}
              setSelectedLeadId={setSelectedLeadId}
              visibleCount={visibleCount}
              setVisibleCount={setVisibleCount}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              handleRefresh={handleRefresh}
            />

            {/* Side Panel Floating Card */}
            {selectedLeadId && leadDetails && (
              <>
                <div 
                  className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-40 xl:hidden"
                  onClick={() => setSelectedLeadId(null)}
                />
                <LeadDetailsPanel 
                  leadDetails={leadDetails}
                  setSelectedLeadId={setSelectedLeadId}
                  summaryExpanded={summaryExpanded}
                  setSummaryExpanded={setSummaryExpanded}
                  setIsFollowUpModalOpen={setIsFollowUpModalOpen}
                  getSourceDisplay={getSourceDisplay}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <FollowUpModal
        isOpen={isFollowUpModalOpen}
        onClose={() => setIsFollowUpModalOpen(false)}
        leadName={followUpLead?.name || followUpLead?.company || ''}
        currentValue={followUpLead?.crm?.next_follow_up}
        onSave={handleSaveFollowUp}
      />
    </div>
  );
}
