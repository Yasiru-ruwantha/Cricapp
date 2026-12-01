'use client';

import { useState, useMemo } from 'react';
import { MATCHES_DATA, MatchData } from '@/lib/data/matchesData';
import { MatchDashboardCard } from '@/components/matches/MatchDashboardCard';
import { 
  Radio, 
  Search, 
  Filter, 
  Trophy, 
  Calendar, 
  Sparkles,
  Flame,
  Clock
} from 'lucide-react';
import Link from 'next/link';

export default function MatchesPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'Live' | 'Past' | 'Upcoming'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTournament, setSelectedTournament] = useState<string>('All');

  // Filter tournaments list
  const tournamentsList = useMemo(() => {
    const list = Array.from(new Set(MATCHES_DATA.map((m) => m.seriesName)));
    return ['All', ...list];
  }, []);

  // Filter matches
  const filteredMatches = useMemo(() => {
    return MATCHES_DATA.filter((match) => {
      // Tab filter
      if (activeTab !== 'All' && match.status !== activeTab) {
        return false;
      }
      // Series filter
      if (selectedTournament !== 'All' && match.seriesName !== selectedTournament) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = match.team1.name.toLowerCase().includes(query) ||
          match.team2.name.toLowerCase().includes(query) ||
          match.tournamentTitle.toLowerCase().includes(query) ||
          match.venue.toLowerCase().includes(query);
        if (!matchesName) return false;
      }
      return true;
    });
  }, [activeTab, selectedTournament, searchQuery]);

  // Featured match (Match 1 from user screenshot)
  const featuredMatch = MATCHES_DATA.find((m) => m.id === 1);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-teal-950 text-white py-10 px-6 sm:px-8 border-b shadow-inner">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-sm border border-teal-400/20">
                <Radio className="w-3.5 h-3.5 text-teal-300 animate-pulse" />
                Live Scores & Ongoing Fixtures
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Cricket Matches Dashboard
              </h1>
              <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl font-light">
                Follow ball-by-ball updates, live scorecards, match summaries, and tournament fixtures.
              </p>
            </div>

            {/* Quick stats counter */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
              <div className="text-center px-3 border-r border-white/10">
                <span className="block text-2xl font-black text-amber-400">1</span>
                <span className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Live Now</span>
              </div>
              <div className="text-center px-3 border-r border-white/10">
                <span className="block text-2xl font-black text-white">4</span>
                <span className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Active Series</span>
              </div>
              <div className="text-center px-3">
                <span className="block text-2xl font-black text-teal-300">2275+</span>
                <span className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Live Views</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Controls Bar: Tabs, Search, and Tournament Filter */}
        <div className="bg-white rounded-2xl p-4 shadow-xs border border-gray-200/80 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-gray-100/80 rounded-xl w-full md:w-auto overflow-x-auto">
            {(['All', 'Live', 'Past', 'Upcoming'] as const).map((tab) => {
              const count = tab === 'All' 
                ? MATCHES_DATA.length 
                : MATCHES_DATA.filter((m) => m.status === tab).length;
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-white text-gray-900 shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
                  }`}
                >
                  {tab === 'Live' && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
                  <span>{tab === 'Live' ? 'Ongoing (Live)' : tab}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-teal-100 text-teal-800' : 'bg-gray-200 text-gray-700'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Dropdown Filter */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search team, venue, tournament..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all font-medium text-gray-800 placeholder-gray-400"
              />
            </div>

            <select
              value={selectedTournament}
              onChange={(e) => setSelectedTournament(e.target.value)}
              className="py-2 px-3 text-xs bg-gray-50 border border-gray-200 rounded-xl text-gray-700 font-semibold focus:outline-hidden focus:ring-2 focus:ring-teal-500/20"
            >
              {tournamentsList.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Tournaments' : t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Featured Ongoing Match Box Spotlight */}
        {featuredMatch && (activeTab === 'All' || activeTab === 'Past') && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-500" />
                Featured Match Dashboard Box (From Screenshot)
              </h2>
              <span className="text-xs text-teal-700 font-semibold">
                Click box below to view Match Details page
              </span>
            </div>

            {/* Prominent Match Box */}
            <MatchDashboardCard match={featuredMatch} featured={true} />
          </div>
        )}

        {/* Grid of Matches */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <h2 className="text-lg font-bold text-gray-900">
              {activeTab === 'All' ? 'All Matches' : `${activeTab} Matches`}
              <span className="text-gray-400 text-sm font-normal ml-2">
                ({filteredMatches.length} found)
              </span>
            </h2>

            <Link 
              href="/tournaments"
              className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1"
            >
              <Trophy className="h-3.5 w-3.5" />
              View All Tournaments →
            </Link>
          </div>

          {filteredMatches.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
              <p className="text-gray-500 font-medium">No matches found matching your filters.</p>
              <button
                onClick={() => { setActiveTab('All'); setSearchQuery(''); setSelectedTournament('All'); }}
                className="mt-3 text-xs font-bold text-teal-600 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {filteredMatches.map((match) => (
                <MatchDashboardCard key={match.id} match={match} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
