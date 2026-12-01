'use client';

import { useState } from 'react';
import { TOURNAMENTS_DATA, TournamentItem } from '@/lib/data/matchesData';
import { Trophy, Calendar, MapPin, Users, ArrowRight, Shield, Search } from 'lucide-react';
import Link from 'next/link';

export default function TournamentsPage() {
  const [filter, setFilter] = useState<'All' | 'Ongoing' | 'Upcoming' | 'Completed'>('All');
  const [search, setSearch] = useState('');

  const filteredTournaments = TOURNAMENTS_DATA.filter((item) => {
    if (filter !== 'All' && item.status !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.organizer.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 pb-16">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white py-10 px-6 sm:px-8 border-b shadow-inner">
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-amber-400/20">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            Tournaments & Championships
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Cricket Tournaments Hub
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl font-light">
            Explore district leagues, provincial trophies, school tournaments, fixtures and points tables.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {/* Controls */}
        <div className="bg-white rounded-2xl p-4 shadow-xs border border-gray-200/80 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 p-1 bg-gray-100 rounded-xl overflow-x-auto w-full md:w-auto">
            {(['All', 'Ongoing', 'Upcoming', 'Completed'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  filter === tab
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tournaments, location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 font-medium"
            />
          </div>
        </div>

        {/* Tournaments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTournaments.map((tournament) => (
            <div 
              key={tournament.id}
              className="bg-white rounded-2xl border border-gray-200/90 hover:border-teal-400 hover:shadow-lg transition-all p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {tournament.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mt-2">
                      {tournament.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Organized by: <span className="text-gray-700 font-semibold">{tournament.organizer}</span>
                    </p>
                  </div>

                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    tournament.status === 'Ongoing'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {tournament.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-gray-100 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{tournament.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{tournament.dateRange}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{tournament.teamsCount} Teams Participating</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="font-semibold text-gray-800">{tournament.currentStage}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  {tournament.matchesCount} Total Matches
                </span>
                <Link
                  href="/matches"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 group"
                >
                  View Matches <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
