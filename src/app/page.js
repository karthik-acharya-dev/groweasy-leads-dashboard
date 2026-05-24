'use client';
import { useState, useEffect, useRef } from 'react';
import {
  Search, Plus, Filter, MoreVertical, X, Phone, MessageCircle, Mail, Clock,
  Calendar, ExternalLink, Activity, ChevronDown, Check, Users, Target,
  Share2, Printer, ChevronRight, ChevronLeft, Edit3, RotateCcw, CalendarDays, HelpCircle,
  ChevronUp, User, Eye, Trash2, Tag, BarChart2, Globe, Bot, CheckCircle2, Sparkles, PlusCircle
} from 'lucide-react';
import { format } from 'date-fns';
import FollowUpModal from '../components/FollowUpModal';

export default function ManageLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Advanced Filter States
  const [statusFilter, setStatusFilter] = useState('');
  const [qualityFilter, setQualityFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('');

  // Date Filter States
  const [startDate, setStartDate] = useState('2026-04-19');
  const [endDate, setEndDate] = useState('2026-05-18');
  const [activeDatePreset, setActiveDatePreset] = useState('Last 30 Days');

  // Dropdown States
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [qualityDropdownOpen, setQualityDropdownOpen] = useState(false);
  const [sourceDropdownOpen, setSourceDropdownOpen] = useState(false);
  const [ownerDropdownOpen, setOwnerDropdownOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [currentCalendarMonth, setCurrentCalendarMonth] = useState(new Date("2026-05-18"));

  // Inline edit state
  const [editingOwnerId, setEditingOwnerId] = useState(null);

  // Lead details
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [leadDetails, setLeadDetails] = useState(null);
  const [isLoadingLeads, setIsLoadingLeads] = useState(true);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  // Collapsible sections in Details Panel
  const [summaryExpanded, setSummaryExpanded] = useState(true);

  // Follow up modal
  const [followUpLead, setFollowUpLead] = useState(null);
  const [isFollowUpModalOpen, setIsFollowUpModalOpen] = useState(false);

  // Pagination
  const [visibleCount, setVisibleCount] = useState(11);

  // Dropdown Refs
  const statusRef = useRef(null);
  const qualityRef = useRef(null);
  const sourceRef = useRef(null);
  const ownerRef = useRef(null);
  const datePickerRef = useRef(null);

  // Load leads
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

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (statusRef.current && !statusRef.current.contains(event.target)) setStatusDropdownOpen(false);
      if (qualityRef.current && !qualityRef.current.contains(event.target)) setQualityDropdownOpen(false);
      if (sourceRef.current && !sourceRef.current.contains(event.target)) setSourceDropdownOpen(false);
      if (ownerRef.current && !ownerRef.current.contains(event.target)) setOwnerDropdownOpen(false);
      if (datePickerRef.current && !datePickerRef.current.contains(event.target) && document.body.contains(event.target)) setDatePickerOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch lead details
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

  // Handle Date Preset Clicks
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

  // Clear date filters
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

  // Get days in a grid of 42 for calendar layout
  const getDaysInMonthGrid = (date) => {
    const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const startDayOfWeek = startOfMonth.getDay();
    const grid = [];

    // Prev month overflow days
    const prevMonthEnd = new Date(date.getFullYear(), date.getMonth(), 0);
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      grid.push({
        date: new Date(date.getFullYear(), date.getMonth() - 1, prevMonthEnd.getDate() - i),
        isCurrentMonth: false
      });
    }

    // Current month days
    for (let i = 1; i <= endOfMonth.getDate(); i++) {
      grid.push({
        date: new Date(date.getFullYear(), date.getMonth(), i),
        isCurrentMonth: true
      });
    }

    // Next month overflow days
    const remainingCells = 42 - grid.length;
    for (let i = 1; i <= remainingCells; i++) {
      grid.push({
        date: new Date(date.getFullYear(), date.getMonth() + 1, i),
        isCurrentMonth: false
      });
    }

    return grid;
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

  // Update lead fields via PATCH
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

  // Toggle call status today
  const handleToggleCallStatus = (lead) => {
    const currentStatus = lead.crm?.call_status_today;
    const nextStatus = currentStatus === 'Done' ? 'Mark done' : 'Done';
    updateLead(lead.id, { crm: { call_status_today: nextStatus } });
  };

  // Open follow-up modal
  const handleOpenFollowUp = (lead, e) => {
    if (e) e.stopPropagation();
    setFollowUpLead(lead);
    setIsFollowUpModalOpen(true);
  };

  // Save follow-up date
  const handleSaveFollowUp = (dateTime) => {
    if (followUpLead) {
      updateLead(followUpLead.id, { crm: { next_follow_up: dateTime } });
    }
  };

  // Change Owner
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

  const statuses = ['Not Dialed', 'Contacted', 'Bad Lead', 'Won', 'Lost'];
  const qualities = ['Hot', 'Warm', 'Cold', '—'];
  const sources = ['WEBSITE', 'WEBHOOK', 'WA_MESSAGE'];
  const owners = ['SHIVAM YADAV', 'Aiman Shakeel', 'Mehak Agrawal', 'Vidhi Shingala'];

  return (
    <div className="flex h-screen w-full relative bg-[#f4f6f8] font-sans">

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">

        {/* Sticky Top Header */}
        <header className="bg-white border-b border-gray-250/70 px-8 py-5 z-10 shrink-0">
          <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">Manage Your Leads</h1>
          <p className="text-[13px] text-gray-500 mt-0.5">Monitor lead status, assign tasks, and close deals faster.</p>
        </header>

        {/* Scrollable Core Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 scrollbar-hide">

          {/* Filters Area (Large White Card) */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">

            {/* Top Row: Dropdowns & Clear All */}
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap items-center gap-3">

                {/* Status Dropdown */}
                <div className="relative" ref={statusRef}>
                  <button
                    onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-full text-[13px] font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span>Status{statusFilter ? `: ${statusFilter}` : ''}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                  {statusDropdownOpen && (
                    <div className="absolute left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-1 w-44">
                      {statuses.map(st => (
                        <button
                          key={st}
                          onClick={() => { setStatusFilter(st === '—' ? '' : st); setStatusDropdownOpen(false); }}
                          className={`w-full text-left px-3 py-2 text-[13px] font-semibold rounded-lg flex items-center justify-between ${statusFilter === st ? 'text-[#1e5b53] bg-[#eaf4f2]' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          {st}
                          {statusFilter === st && <Check className="w-3.5 h-3.5 text-[#1e5b53]" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quality Dropdown */}
                <div className="relative" ref={qualityRef}>
                  <button
                    onClick={() => setQualityDropdownOpen(!qualityDropdownOpen)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-full text-[13px] font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span>Quality{qualityFilter ? `: ${qualityFilter}` : ''}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                  {qualityDropdownOpen && (
                    <div className="absolute left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-1 w-40">
                      {qualities.map(q => (
                        <button
                          key={q}
                          onClick={() => { setQualityFilter(q === '—' ? '' : q); setQualityDropdownOpen(false); }}
                          className={`w-full text-left px-3 py-2 text-[13px] font-semibold rounded-lg flex items-center justify-between ${qualityFilter === q ? 'text-[#1e5b53] bg-[#eaf4f2]' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          {q}
                          {qualityFilter === q && <Check className="w-3.5 h-3.5 text-[#1e5b53]" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Source Dropdown */}
                <div className="relative" ref={sourceRef}>
                  <button
                    onClick={() => setSourceDropdownOpen(!sourceDropdownOpen)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-full text-[13px] font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span>Source{sourceFilter ? `: ${getSourceDisplay(sourceFilter)}` : ''}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                  {sourceDropdownOpen && (
                    <div className="absolute left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-1 w-44">
                      {sources.map(src => (
                        <button
                          key={src}
                          onClick={() => { setSourceFilter(src); setSourceDropdownOpen(false); }}
                          className={`w-full text-left px-3 py-2 text-[13px] font-semibold rounded-lg flex items-center justify-between ${sourceFilter === src ? 'text-[#1e5b53] bg-[#eaf4f2]' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          {getSourceDisplay(src)}
                          {sourceFilter === src && <Check className="w-3.5 h-3.5 text-[#1e5b53]" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Owner Dropdown */}
                <div className="relative" ref={ownerRef}>
                  <button
                    onClick={() => setOwnerDropdownOpen(!ownerDropdownOpen)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-full text-[13px] font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <span>Owner{ownerFilter ? `: ${ownerFilter}` : ''}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                  {ownerDropdownOpen && (
                    <div className="absolute left-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-1 w-52">
                      {owners.map(ow => (
                        <button
                          key={ow}
                          onClick={() => { setOwnerFilter(ow); setOwnerDropdownOpen(false); }}
                          className={`w-full text-left px-3 py-2 text-[13px] font-semibold rounded-lg flex items-center justify-between ${ownerFilter === ow ? 'text-[#1e5b53] bg-[#eaf4f2]' : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          {ow}
                          {ownerFilter === ow && <Check className="w-3.5 h-3.5 text-[#1e5b53]" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Clear All Button */}
              <button onClick={handleClearAll} className="flex items-center gap-2 text-[13px] font-bold text-gray-600 hover:text-gray-900 transition-colors px-2 py-1">
                <RotateCcw className="w-3.5 h-3.5" /> Clear All
              </button>
            </div>

            {/* Date Range Section */}
            <div className="flex flex-col gap-2 relative" ref={datePickerRef}>
              <div className="text-[12px] text-gray-500 font-medium">Created Date Range</div>

              {/* Date Input Field */}
              <div
                onClick={() => setDatePickerOpen(!datePickerOpen)}
                className={`flex items-center gap-2 bg-white border ${datePickerOpen ? 'border-[#1e5b53]' : 'border-gray-200'} px-4 py-2.5 rounded-xl text-[13px] font-medium w-full max-w-sm justify-between shadow-sm cursor-pointer select-none`}
              >
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-gray-400" />
                  <span className={(!startDate && !endDate) ? "text-gray-400" : "text-gray-700"}>
                    {startDate && endDate
                      ? `${format(new Date(startDate + "T00:00:00"), 'dd MMM yyyy')} - ${format(new Date(endDate + "T00:00:00"), 'dd MMM yyyy')}`
                      : 'Select created date range'
                    }
                  </span>
                </div>
                {(startDate || endDate) && (
                  <button
                    onClick={(e) => { e.stopPropagation(); handleClearDate(); }}
                    className="bg-[#1e5b53] rounded-full p-0.5 text-white flex items-center justify-center hover:bg-[#153f3a] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Tooltip arrow pointing up to the input box */}
              {datePickerOpen && (
                <div className="absolute top-[72px] left-10 w-3 h-3 bg-white rotate-45 border-t border-l border-gray-200 z-50"></div>
              )}

              {/* Custom Date Picker Calendar Dropdown */}
              {datePickerOpen && (
                <div className="absolute left-0 top-[77px] bg-white border border-gray-200 rounded-2xl shadow-xl p-4 w-[320px] z-50 select-none">
                  {/* Month Selection Header */}
                  <div className="flex items-center justify-between mb-4 px-1">
                    <button
                      type="button"
                      onClick={() => {
                        const prev = new Date(currentCalendarMonth);
                        prev.setMonth(prev.getMonth() - 1);
                        setCurrentCalendarMonth(prev);
                      }}
                      className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-[14px] font-bold text-gray-900">
                      {format(currentCalendarMonth, 'MMMM yyyy')}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = new Date(currentCalendarMonth);
                        next.setMonth(next.getMonth() + 1);
                        setCurrentCalendarMonth(next);
                      }}
                      className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Weekday Row */}
                  <div className="grid grid-cols-7 text-center text-[12px] font-bold text-gray-400 mb-2">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                      <div key={d} className="py-1">{d}</div>
                    ))}
                  </div>

                  {/* Days Grid */}
                  <div className="grid grid-cols-7 gap-y-1 text-center">
                    {getDaysInMonthGrid(currentCalendarMonth).map((cell, idx) => {
                      const isStart = startDate && format(cell.date, 'yyyy-MM-dd') === startDate;
                      const isEnd = endDate && format(cell.date, 'yyyy-MM-dd') === endDate;
                      const isInRange = startDate && endDate && cell.date > new Date(startDate + "T00:00:00") && cell.date < new Date(endDate + "T23:59:59");

                      let cellClass = "w-9 h-9 flex items-center justify-center text-[13px] font-semibold transition-all mx-auto cursor-pointer ";

                      if (isStart) {
                        if (endDate) {
                          cellClass += "bg-[#1e5b53] text-white rounded-full";
                        } else {
                          cellClass += "bg-[#eaf4f2] text-[#1e5b53] rounded-full";
                        }
                      } else if (isEnd) {
                        cellClass += "bg-[#1e5b53] text-white rounded-full";
                      } else if (isInRange) {
                        cellClass += "bg-[#eaf4f2] text-[#1e5b53] rounded-none";
                      } else {
                        cellClass += cell.isCurrentMonth
                          ? "text-gray-800 hover:bg-gray-100 rounded-full"
                          : "text-gray-300 hover:bg-gray-50 rounded-full";
                      }

                      return (
                        <div
                          key={idx}
                          onClick={() => handleDateClick(cell.date)}
                          className={cellClass}
                        >
                          {cell.date.getDate()}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Date Presets Row */}
            <div className="flex flex-wrap items-center gap-3">
              {['Today', 'Last 7 Days', 'Last 30 Days', 'Last 2 Months'].map(preset => (
                <button
                  key={preset}
                  onClick={() => handleDatePresetClick(preset)}
                  className={`px-4 py-2.5 rounded-full text-[13px] font-bold transition-all shadow-sm ${activeDatePreset === preset ? 'bg-white text-[#1e5b53] border border-[#1e5b53]' : 'bg-transparent text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Active Tags and Clear Actions Container */}
            {(startDate || statusFilter || qualityFilter || sourceFilter || ownerFilter) && (
              <div className="flex flex-col gap-1.5 mt-0">
                {startDate && (
                  <div className="flex items-center">
                    <button onClick={handleClearDate} className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 font-bold bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                      <X className="w-3.5 h-3.5" /> Clear Date
                    </button>
                  </div>
                )}

                {(statusFilter || qualityFilter || sourceFilter || ownerFilter) && (
                  <div className="flex flex-wrap items-center gap-3">
                    {statusFilter && (
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#eaf4f2] text-[#1e5b53] rounded-full text-[12px] font-bold border border-[#1e5b53]/10">
                        Status: {statusFilter} <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setStatusFilter('')} />
                      </span>
                    )}
                    {qualityFilter && (
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#eaf4f2] text-[#1e5b53] rounded-full text-[12px] font-bold border border-[#1e5b53]/10">
                        Quality: {qualityFilter} <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setQualityFilter('')} />
                      </span>
                    )}
                    {sourceFilter && (
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#eaf4f2] text-[#1e5b53] rounded-full text-[12px] font-bold border border-[#1e5b53]/10">
                        Source: {getSourceDisplay(sourceFilter)} <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setSourceFilter('')} />
                      </span>
                    )}
                    {ownerFilter && (
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#eaf4f2] text-[#1e5b53] rounded-full text-[12px] font-bold border border-[#1e5b53]/10">
                        Owner: {ownerFilter} <X className="w-3.5 h-3.5 cursor-pointer" onClick={() => setOwnerFilter('')} />
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Performance Overview Cards */}
          <div>
            <h3 className="text-[17px] font-bold text-gray-900 mb-4 tracking-tight">Performance Overview</h3>
            <div className="grid grid-cols-4 gap-4">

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
            <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
              <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">Your Leads</h2>

              <div className="flex items-center gap-3">
                <div className="flex items-center bg-white border border-gray-200 rounded-[14px] overflow-hidden w-[380px] h-11 shadow-[0_2px_8px_-3px_rgba(0,0,0,0.05)]">
                  <input
                    type="text"
                    placeholder="Enter email or phone number..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 px-4 h-full text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none font-medium bg-transparent"
                  />
                  <button className="bg-[#1e5b53] hover:bg-[#16423c] text-white w-14 h-full flex items-center justify-center transition-colors shrink-0">
                    <Search className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={fetchLeads}
                  className="w-11 h-11 bg-white border border-gray-200 hover:bg-gray-50 rounded-[14px] text-gray-500 flex items-center justify-center transition-colors shadow-[0_2px_8px_-3px_rgba(0,0,0,0.05)] shrink-0"
                  title="Reload leads"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)] border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto w-full relative">
                <table className="w-full text-left whitespace-nowrap min-w-[1200px]">
                  <thead className="bg-[#f8faf9] border-b border-gray-200/50 text-[11px] font-extrabold uppercase text-gray-500 tracking-wider">
                    <tr>
                      <th className="px-6 py-4 w-[240px]">Lead Name</th>
                      <th className="px-6 py-4 w-[220px]">Email</th>
                      <th className="px-6 py-4 w-[150px]">Contact</th>
                      <th className="px-6 py-4 w-[200px]">Date Created</th>
                      <th className="px-6 py-4 w-[160px]">Company</th>
                      <th className="px-6 py-4 w-[130px]">Status</th>
                      <th className="px-6 py-4 w-[110px]">Quality</th>
                      <th className="px-6 py-4 w-[100px] text-right sticky right-0 bg-[#f8faf9] z-10 border-l border-gray-250/20">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredLeads.slice(0, visibleCount).map(lead => {
                      const isSelected = selectedLeadId === lead.id;
                      const createdMs = (lead.created_at?._seconds || lead.created_at?.seconds || 0) * 1000;
                      const formattedDate = createdMs ? format(new Date(createdMs), 'MMM d, yyyy, h:mm a') : '—';

                      return (
                        <tr
                          key={lead.id}
                          onClick={() => setSelectedLeadId(lead.id)}
                          className={`group hover:bg-[#f8faf9] cursor-pointer transition-colors border-b border-gray-50 ${isSelected ? 'bg-[#f4f7f6]' : ''}`}
                        >
                          {/* 1. LEAD NAME */}
                          <td className="px-6 py-4">
                            <div className="font-bold text-[13.5px] text-gray-800 tracking-tight">{lead.name}</div>
                          </td>

                          {/* 2. EMAIL */}
                          <td className="px-6 py-4">
                            <div className="text-[13px] text-gray-500 font-medium truncate max-w-[180px]" title={lead.email}>
                              {lead.email}
                            </div>
                          </td>

                          {/* 3. CONTACT */}
                          <td className="px-6 py-4 text-[13px] text-gray-500 font-medium">
                            {lead.mobile}
                          </td>

                          {/* 4. DATE CREATED */}
                          <td className="px-6 py-4 text-[13px] text-gray-500 font-medium">
                            {formattedDate}
                          </td>

                          {/* 5. COMPANY */}
                          <td className="px-6 py-4 text-[13px] text-gray-500 font-medium">
                            {lead.company || '—'}
                          </td>

                          {/* 6. STATUS */}
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-[6px] text-[11px] font-bold bg-[#f1f3f2] text-gray-600 border border-gray-200/50">
                              {lead.crm?.status || 'Not Dialed'}
                            </span>
                          </td>

                          {/* 7. QUALITY */}
                          <td className="px-6 py-4">
                            {lead.crm?.quality === '—' || !lead.crm?.quality ? (
                              <div className="w-6 h-6 rounded-full bg-[#f1f3f2] flex items-center justify-center text-gray-400 text-[12px] font-bold">
                                —
                              </div>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-bold bg-[#eaf4f2] text-[#1e5b53] border border-[#1e5b53]/10">
                                {lead.crm?.quality}
                              </span>
                            )}
                          </td>

                          {/* 8. ACTIONS */}
                          <td
                            className={`px-6 py-4 text-right sticky right-0 z-10 border-l border-gray-150/50 shadow-[-4px_0_10px_-4px_rgba(0,0,0,0.03)] transition-colors ${isSelected ? 'bg-[#f4f7f6]' : 'bg-white group-hover:bg-[#f8faf9]'}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedLeadId(lead.id);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-gray-200 hover:border-gray-300 rounded-[6px] text-[12px] font-bold text-gray-500 hover:text-gray-700 transition-colors shadow-sm"
                            >
                              <span>More</span>
                              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="p-4 flex items-center justify-center border-t border-gray-50 bg-[#fafbfc]">
                <button
                  onClick={() => setVisibleCount(prev => prev + 10)}
                  className="px-6 py-2.5 border border-gray-200 rounded-full text-[13px] font-bold text-gray-700 bg-white shadow-sm hover:bg-gray-50"
                >
                  Load more
                </button>
              </div>
            </div>
          </div>

            {/* Side Panel Floating Card */}
            {selectedLeadId && leadDetails && (
              <div className="w-[430px] shrink-0 sticky top-0 bg-white rounded-[24px] shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col h-[calc(100vh-140px)] overflow-hidden z-10">
                <>
            {/* Header section */}
            <div className="p-6 pb-4 bg-white shrink-0">
              <div className="flex items-start justify-between">
                <div className="max-w-[85%]">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-[20px] font-bold text-gray-900 tracking-tight leading-none">
                      {leadDetails.lead.name || leadDetails.lead.company}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-red-500 bg-red-50 border border-red-100">
                      {leadDetails.lead.crm?.status || 'Bad Lead'} <Edit3 className="w-3 h-3" />
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold text-gray-400 bg-gray-50 border border-gray-100">
                      Quality —
                    </span>
                  </div>

                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-gray-700 bg-gray-50 border border-gray-100">
                      Owned by {leadDetails.lead.owner_name} <Edit3 className="w-3 h-3 text-gray-400" />
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedLeadId(null)}
                  className="p-2 border border-gray-200 rounded-full text-gray-500 hover:bg-gray-50 transition-colors shadow-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Circular Action Buttons */}
              <div className="flex items-center gap-3 mt-6">
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 shadow-sm bg-white">
                  <Phone className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 shadow-sm bg-white">
                  <MessageCircle className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 shadow-sm bg-white">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#1e5b53] bg-[#eaf4f2] border-[#1e5b53]/20 shadow-sm">
                  <Bot className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-gray-100 rounded-[14px] p-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                    <Mail className="w-3.5 h-3.5 text-gray-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Email</div>
                    <div className="text-[13px] font-bold text-gray-900 truncate">{leadDetails.lead.email || '—'}</div>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[14px] p-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                    <Phone className="w-3.5 h-3.5 text-gray-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Contact Number</div>
                    <div className="text-[13px] font-bold text-gray-900">{leadDetails.lead.mobile || '—'}</div>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[14px] p-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                    <Tag className="w-3.5 h-3.5 text-gray-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Status</div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold text-red-500 bg-red-50 border border-red-100">
                      {leadDetails.lead.crm?.status || 'Bad Lead'} <Edit3 className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[14px] p-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                    <BarChart2 className="w-3.5 h-3.5 text-gray-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Quality</div>
                    <div className="text-[13px] font-bold text-gray-900">—</div>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[14px] p-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                    <User className="w-3.5 h-3.5 text-gray-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Owner</div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold text-gray-800 bg-gray-50 border border-gray-200">
                      {leadDetails.lead.owner_name} <Edit3 className="w-2.5 h-2.5 text-gray-400" />
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[14px] p-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                    <Globe className="w-3.5 h-3.5 text-gray-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Source</div>
                    <div className="text-[13px] font-bold text-gray-900">{getSourceDisplay(leadDetails.lead.source?.type)}</div>
                  </div>
                </div>
              </div>

              {/* Call Status Today */}
              <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 text-[#1e5b53] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-gray-900 leading-tight">Call Status Today</h4>
                    <p className="text-[12px] text-gray-500 mt-1">You have called this lead today.</p>
                  </div>
                </div>
                <button className="px-5 py-2 bg-[#eaf4f2] text-[#1e5b53] rounded-lg text-[13px] font-bold flex items-center gap-2 border border-[#1e5b53]/10 shadow-sm hover:bg-[#dff0ec] transition-colors">
                  <CheckCircle2 className="w-4 h-4" /> Done
                </button>
              </div>

              {/* Follow UP */}
              <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <h4 className="text-[15px] font-bold text-gray-900 mb-4">Follow UP</h4>
                <button
                  onClick={() => setIsFollowUpModalOpen(true)}
                  className="flex items-center gap-2 text-[14px] font-bold text-[#1e5b53] hover:text-[#16423c] transition-colors"
                >
                  <Calendar className="w-4.5 h-4.5" /> Set Follow Up Date
                </button>
              </div>

              {/* Lead Summary */}
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm">
                <button
                  onClick={() => setSummaryExpanded(!summaryExpanded)}
                  className="w-full px-4 py-3 flex items-center justify-between"
                >
                  <span className="text-[14px] font-bold text-gray-900">Lead Summary</span>
                  <ChevronUp className="w-4 h-4 text-gray-400" />
                </button>
                {summaryExpanded && (
                  <div className="px-4 pb-4 pt-1 text-[12px] text-gray-400">
                    No summary available.
                  </div>
                )}
              </div>

              {/* Activity Timeline */}
              <div className="pt-2">
                <div className="relative border-l border-gray-200 ml-[18px] space-y-6 pb-6">

                  {leadDetails.activities && leadDetails.activities.map((act) => {
                    return (
                      <div key={act.id} className="relative pl-8">
                        {/* Dot Icon */}
                        <div className="absolute -left-[17px] top-4 w-8 h-8 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center z-10 text-[#1e5b53]">
                          {act.type === 'PHONE_CALL' ? <Phone className="w-3.5 h-3.5" /> :
                            act.type === 'WA_MESSAGE' ? <MessageCircle className="w-3.5 h-3.5" /> :
                              act.type.includes('CAMPAIGN') ? <Sparkles className="w-3.5 h-3.5" /> :
                                act.type.includes('LEAD') ? <Plus className="w-3.5 h-3.5" /> :
                                  <Activity className="w-3.5 h-3.5" />}
                        </div>

                        {/* Event Card */}
                        <div className="bg-white rounded-[16px] border border-gray-100 p-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.02)]">
                          <div className="text-[12px] font-medium text-gray-500 mb-1.5">{format(new Date((act.created_at._seconds || act.created_at.seconds) * 1000), 'h:mm a')}</div>
                          <div className="text-[15px] font-bold text-[#1e5b53] leading-tight mb-1">{act.title}</div>
                          <div className="text-[13px] text-gray-600 mb-3 leading-relaxed">{act.description}</div>

                          {act.metadata?.content && (
                            <div className="mb-4 p-4 bg-gray-50 rounded-xl text-[13px] text-gray-600 leading-relaxed whitespace-pre-line">
                              {act.metadata.content}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-1.5 bg-gray-50 rounded-full text-[11px] font-bold text-gray-700 capitalize">
                              {act.type.replace(/_/g, ' ').toLowerCase()}
                            </span>
                            {act.direction && (
                              <span className="px-3 py-1.5 bg-[#eaf4f2] text-[#1e5b53] rounded-full text-[11px] font-bold flex items-center gap-1.5 capitalize">
                                <Activity className="w-3 h-3" /> {act.direction.toLowerCase()}
                              </span>
                            )}
                            {act.metadata?.campaign_id && (
                              <span className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-[11px] font-bold text-gray-600 flex items-center gap-1.5">
                                # {act.metadata.campaign_id}
                              </span>
                            )}
                            <span className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-[11px] font-bold text-gray-500 flex items-center gap-1.5">
                              <User className="w-3 h-3 text-gray-400" /> SYSTEM
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                </div>
              </div>

            </div>
                </>
              </div>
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
