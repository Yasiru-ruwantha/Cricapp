'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { MATCHES_DATA, MatchData } from '@/lib/data/matchesData';
import { 
  Share2, 
  ChevronRight, 
  Trophy, 
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  MapPin,
  Calendar,
  Shield,
  Eye,
  Radio,
  CheckCircle2,
  Award
} from 'lucide-react';
import axios from 'axios';

// Cricket Helmet Avatar component matching the screenshot
function CricketHelmetAvatar() {
  return (
    <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center p-1 shrink-0 shadow-2xs">
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" xmlns="http://www.w3.org/2000/svg">
        {/* Helmet Crown / Dome */}
        <path 
          d="M16 5C10.48 5 6 9.48 6 15C6 16.7 6.43 18.3 7.2 19.7L16 19.7C21.52 19.7 26 17.5 26 15C26 9.48 21.52 5 16 5Z" 
          fill="#DC2626" 
        />
        {/* Helmet Visor / Peak */}
        <path 
          d="M7 17.5L3.5 18.5L7 20H15L13 17.5H7Z" 
          fill="#B91C1C" 
        />
        {/* Steel Grille / Face Guard */}
        <path 
          d="M8 20.5V24.5C8 25.6 8.9 26.5 10 26.5H18C19.1 26.5 20 25.6 20 24.5V20.5" 
          stroke="#E2E8F0" 
          strokeWidth="1.8" 
          strokeLinecap="round" 
        />
        <path 
          d="M8 22.8H20" 
          stroke="#E2E8F0" 
          strokeWidth="1.4" 
        />
        <path 
          d="M8 25H20" 
          stroke="#E2E8F0" 
          strokeWidth="1.4" 
        />
        {/* Ear Protection Disc */}
        <circle cx="15.5" cy="17" r="2.2" fill="#991B1B" stroke="#FFFFFF" strokeWidth="1" />
      </svg>
    </div>
  );
}

export default function MatchDetailsPage() {
  const params = useParams();
  const matchId = Number(params?.id) || 1;

  // Find match from data, fallback to Match 1 (the screenshot match)
  const match: MatchData = MATCHES_DATA.find((m) => m.id === matchId) || MATCHES_DATA[0];

  // Active Tab: Summary, Scorecard, Commentary, Analysis, Heroes, MVP, Teams, Gallery
  const [activeTab, setActiveTab] = useState<string>('Summary');
  const [copiedShare, setCopiedShare] = useState(false);
  const [expandedInning, setExpandedInning] = useState<number>(1);

  // Optional: try fetching live scorecard from backend if available
  useEffect(() => {
    const fetchBackendScore = async () => {
      try {
        await axios.get(`http://localhost:8080/api/matches/${matchId}/scorecard`);
      } catch {
        // Fallback gracefully to rich mock data
      }
    };
    fetchBackendScore();
  }, [matchId]);

  const handleShare = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const tabs = ['Summary', 'Scorecard', 'Commentary', 'Analysis', 'Heroes', 'MVP', 'Teams', 'Gallery'];

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-gray-900 pb-16 font-sans">
      {/* Top Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between text-xs text-gray-500 font-medium">
          <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-teal-700">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link href="/matches" className="hover:text-teal-700">Matches</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-900 font-bold truncate max-w-[220px] sm:max-w-md">
              {match.tournamentTitle}
            </span>
          </div>

          <Link 
            href="/matches" 
            className="hidden sm:flex items-center gap-1 text-teal-700 hover:text-teal-800 font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Matches Dashboard
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-4 space-y-4">
        {/* ========================================================= */}
        {/* MAIN MATCH BANNER CARD (EXACT REPLICA OF USER SCREENSHOT) */}
        {/* ========================================================= */}
        <div className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
          <div className="p-5 sm:p-6 pb-2">
            {/* Top row: Tournament Name + (League Matches) on left, Status & Share on right */}
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-bold text-[#008080] leading-snug">
                  {match.tournamentTitle}
                  <span className="text-gray-500 font-normal italic ml-1">
                    {match.tournamentSub}
                  </span>
                </h1>
              </div>

              {/* Status Badge + Share Icon */}
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="bg-[#212121] text-white text-xs px-3 py-0.5 rounded-full font-semibold">
                  {match.status}
                </span>

                <button
                  onClick={handleShare}
                  title="Share match"
                  className="text-gray-500 hover:text-gray-800 p-1.5 rounded-full hover:bg-gray-100 transition-colors relative"
                  aria-label="Share match"
                >
                  <Share2 className="w-4 h-4" />
                  {copiedShare && (
                    <span className="absolute -top-7 right-0 text-[10px] bg-black text-white px-2 py-0.5 rounded shadow">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Match info line: ODM, Police Ground Kandy, Kandy, Limited Overs, 50 Ov., 14-Oct-26 09:40 AM 🔴 */}
            <div className="text-xs text-gray-700 mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-normal">
              <span>{match.format},</span>
              <span className="text-[#008080] font-medium hover:underline cursor-pointer">
                {match.groundName}
              </span>
              <span>, {match.city}, {match.matchType}, {match.matchDateDisplay}</span>
              <span className="inline-block w-2.5 h-2.5 bg-red-600 rounded-full ml-1 animate-pulse" />
            </div>

            {/* Toss text */}
            <div className="text-xs text-gray-600 mt-2 font-normal">
              {match.toss}
            </div>

            {/* Teams & Scores section */}
            <div className="mt-4 space-y-2">
              {/* Team 1 */}
              <div className="flex items-center justify-between">
                <span className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 uppercase">
                  {match.team1.name}
                </span>
                <div className="text-right">
                  <span className="text-xl sm:text-2xl font-black text-gray-900 font-sans">
                    {match.team1.runs}/{match.team1.wickets}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-700 font-normal ml-1">
                    ({match.team1.overs} Ov)
                  </span>
                </div>
              </div>

              {/* Team 2 */}
              <div className="flex items-center justify-between">
                <span className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 uppercase">
                  {match.team2.name}
                </span>
                <div className="text-right">
                  <span className="text-xl sm:text-2xl font-black text-gray-900 font-sans">
                    {match.team2.runs}/{match.team2.wickets}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-700 font-normal ml-1">
                    ({match.team2.overs} Ov)
                  </span>
                </div>
              </div>
            </div>

            {/* Result text */}
            <div className="mt-3 text-sm font-medium text-gray-800">
              {match.result}
            </div>
          </div>

          {/* Navigation Tabs Bar */}
          <div className="border-t border-gray-200 mt-3 px-5 sm:px-6 flex items-center gap-6 overflow-x-auto scrollbar-none text-sm font-semibold">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 transition-colors relative whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'text-red-600 font-bold'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-red-600 rounded-t" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* TAB 1: SUMMARY TAB (EXACT LAYOUT FROM USER'S SCREENSHOT)  */}
        {/* ========================================================= */}
        {activeTab === 'Summary' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
            {/* LEFT COLUMN: Best Performances & Match Notes */}
            <div className="lg:col-span-2 space-y-4">
              {/* Card 1: Best performances */}
              <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-5 sm:p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                  Best performances
                </h2>

                {/* Batters Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#f5f7f8] text-gray-700 font-bold border-b border-gray-100">
                      <tr>
                        <th className="py-2.5 px-3">Batters</th>
                        <th className="py-2.5 px-2 text-center w-12">R</th>
                        <th className="py-2.5 px-2 text-center w-12">B</th>
                        <th className="py-2.5 px-2 text-center w-12">4s</th>
                        <th className="py-2.5 px-2 text-center w-12">6s</th>
                        <th className="py-2.5 px-3 text-right w-16">SR</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-normal">
                      {match.bestBatters.map((b, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                          <td className="py-2.5 px-3">
                            <span className="text-[#008080] font-bold hover:underline cursor-pointer">
                              {b.name}
                            </span>
                            <span className="text-gray-500 font-normal ml-1">
                              ({b.team})
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-center font-bold text-gray-900">{b.r}</td>
                          <td className="py-2.5 px-2 text-center text-gray-700">{b.b}</td>
                          <td className="py-2.5 px-2 text-center text-gray-700">{b.fours}</td>
                          <td className="py-2.5 px-2 text-center text-gray-700">{b.sixes}</td>
                          <td className="py-2.5 px-3 text-right font-medium text-gray-800">{b.sr}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Bowlers Table */}
                <div className="overflow-x-auto mt-4 pt-2 border-t border-gray-100">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#f5f7f8] text-gray-700 font-bold border-b border-gray-100">
                      <tr>
                        <th className="py-2.5 px-3">Bowlers</th>
                        <th className="py-2.5 px-2 text-center w-12">O</th>
                        <th className="py-2.5 px-2 text-center w-12">M</th>
                        <th className="py-2.5 px-2 text-center w-12">R</th>
                        <th className="py-2.5 px-2 text-center w-12">W</th>
                        <th className="py-2.5 px-3 text-right w-16">Eco</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-normal">
                      {match.bestBowlers.map((bw, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/70 transition-colors">
                          <td className="py-2.5 px-3">
                            <span className="text-[#008080] font-bold hover:underline cursor-pointer">
                              {bw.name}
                            </span>
                            <span className="text-gray-500 font-normal ml-1">
                              ({bw.team})
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-center text-gray-700">{bw.o}</td>
                          <td className="py-2.5 px-2 text-center text-gray-700">{bw.m}</td>
                          <td className="py-2.5 px-2 text-center text-gray-700">{bw.r}</td>
                          <td className="py-2.5 px-2 text-center font-bold text-gray-900">{bw.w}</td>
                          <td className="py-2.5 px-3 text-right font-medium text-gray-800">{bw.eco}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Card 2: Match notes */}
              <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-5 sm:p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-3">
                  Match notes
                </h2>
                <ul className="space-y-2 text-xs text-gray-700">
                  {match.matchNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT COLUMN: Views/Player of Match, Officials, Match Details */}
            <div className="space-y-4">
              {/* Card 1: Views & Player Of Match */}
              <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-5">
                {/* Views Counter */}
                <div className="flex items-center justify-between text-xs text-gray-900 font-bold uppercase tracking-wider pb-3 border-b border-gray-200">
                  <span>
                    TOTAL VIEWS: <span className="font-extrabold">{match.totalViews}</span>
                  </span>
                  <span>
                    LIVE VIEWERS: <span className="font-extrabold">{match.liveViewers}</span>
                  </span>
                </div>

                {/* Player Of Match */}
                <div className="pt-3">
                  <div className="text-xs font-bold text-gray-900 mb-1">
                    Player Of Match
                  </div>
                  <div className="text-sm">
                    <span className="text-[#008080] font-bold hover:underline cursor-pointer">
                      {match.playerOfMatch.name}
                    </span>
                    <span className="text-gray-800 text-xs font-normal ml-1">
                      ({match.playerOfMatch.team})
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Match Officials */}
              <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-5">
                <h3 className="text-base font-bold text-gray-900 mb-4">
                  Match Officials
                </h3>

                <div className="space-y-4">
                  {match.officials.map((official, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      {/* Helmet Avatar */}
                      <CricketHelmetAvatar />

                      <div>
                        <div className="text-sm font-bold text-gray-900">
                          {official.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {official.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 3: Match details */}
              <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-5">
                <h3 className="text-base font-bold text-gray-900 mb-4">
                  Match details
                </h3>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Series Name</div>
                    <Link href="/tournaments" className="text-[#008080] font-semibold hover:underline block">
                      {match.seriesName}
                    </Link>
                  </div>

                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Match Date</div>
                    <div className="text-gray-700">{match.formattedDate}</div>
                  </div>

                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Umpires</div>
                    <div className="text-gray-700">
                      1. {match.officials[0]?.name || 'Pasan Poornika'} 2. {match.officials[1]?.name || 'Sumedha Gunawardana'}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold text-gray-900 mb-0.5">Location</div>
                    <div className="text-[#008080] font-semibold hover:underline cursor-pointer">
                      {match.venue}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: FULL SCORECARD TAB                                 */}
        {/* ========================================================= */}
        {activeTab === 'Scorecard' && match.innings && (
          <div className="space-y-4">
            {/* Inning 1 */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
              <div 
                onClick={() => setExpandedInning(expandedInning === 1 ? 0 : 1)}
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50/80 transition-colors"
              >
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    {match.innings.inning1.teamName} Innings
                  </h3>
                  <p className="text-xs text-gray-500 font-normal">
                    {match.innings.inning1.total}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-black text-gray-900 font-sans">
                    {match.innings.inning1.score}
                  </span>
                  {expandedInning === 1 ? <ChevronUp className="w-5 h-5 text-gray-600" /> : <ChevronDown className="w-5 h-5 text-gray-600" />}
                </div>
              </div>

              {expandedInning === 1 && (
                <div className="border-t border-gray-200">
                  {/* Batters */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[#f5f7f8] text-gray-700 font-bold">
                        <tr>
                          <th className="py-2.5 px-4">Batters</th>
                          <th className="py-2.5 px-4">Dismissal</th>
                          <th className="py-2.5 px-3 text-center">R</th>
                          <th className="py-2.5 px-3 text-center">B</th>
                          <th className="py-2.5 px-3 text-center">4s</th>
                          <th className="py-2.5 px-3 text-center">6s</th>
                          <th className="py-2.5 px-4 text-right">SR</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {match.innings.inning1.batters.map((b, i) => (
                          <tr key={i} className="hover:bg-gray-50/70">
                            <td className="py-2.5 px-4 font-bold text-[#008080]">{b.name}</td>
                            <td className="py-2.5 px-4 text-gray-500">{b.dismissal}</td>
                            <td className="py-2.5 px-3 text-center font-bold text-gray-900">{b.r}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{b.b}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{b.fours}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{b.sixes}</td>
                            <td className="py-2.5 px-4 text-right text-gray-800">{b.sr}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Extras & Total */}
                  <div className="px-4 py-2.5 bg-gray-50 text-xs flex justify-between border-t border-gray-200 font-semibold text-gray-700">
                    <span>Extras: {match.innings.inning1.extras}</span>
                    <span>Total: {match.innings.inning1.total}</span>
                  </div>

                  {/* Bowlers */}
                  <div className="overflow-x-auto border-t border-gray-200">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[#f5f7f8] text-gray-700 font-bold">
                        <tr>
                          <th className="py-2.5 px-4">Bowlers</th>
                          <th className="py-2.5 px-3 text-center">O</th>
                          <th className="py-2.5 px-3 text-center">M</th>
                          <th className="py-2.5 px-3 text-center">R</th>
                          <th className="py-2.5 px-3 text-center">W</th>
                          <th className="py-2.5 px-4 text-right">Eco</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {match.innings.inning1.bowlers.map((bw, i) => (
                          <tr key={i} className="hover:bg-gray-50/70">
                            <td className="py-2.5 px-4 font-bold text-[#008080]">{bw.name}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{bw.o}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{bw.m}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{bw.r}</td>
                            <td className="py-2.5 px-3 text-center font-bold text-gray-900">{bw.w}</td>
                            <td className="py-2.5 px-4 text-right text-gray-800">{bw.eco}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Inning 2 */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
              <div 
                onClick={() => setExpandedInning(expandedInning === 2 ? 0 : 2)}
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50/80 transition-colors"
              >
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    {match.innings.inning2.teamName} Innings
                  </h3>
                  <p className="text-xs text-gray-500 font-normal">
                    {match.innings.inning2.total}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-black text-gray-900 font-sans">
                    {match.innings.inning2.score}
                  </span>
                  {expandedInning === 2 ? <ChevronUp className="w-5 h-5 text-gray-600" /> : <ChevronDown className="w-5 h-5 text-gray-600" />}
                </div>
              </div>

              {expandedInning === 2 && (
                <div className="border-t border-gray-200">
                  {/* Batters */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[#f5f7f8] text-gray-700 font-bold">
                        <tr>
                          <th className="py-2.5 px-4">Batters</th>
                          <th className="py-2.5 px-4">Dismissal</th>
                          <th className="py-2.5 px-3 text-center">R</th>
                          <th className="py-2.5 px-3 text-center">B</th>
                          <th className="py-2.5 px-3 text-center">4s</th>
                          <th className="py-2.5 px-3 text-center">6s</th>
                          <th className="py-2.5 px-4 text-right">SR</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {match.innings.inning2.batters.map((b, i) => (
                          <tr key={i} className="hover:bg-gray-50/70">
                            <td className="py-2.5 px-4 font-bold text-[#008080]">{b.name}</td>
                            <td className="py-2.5 px-4 text-gray-500">{b.dismissal}</td>
                            <td className="py-2.5 px-3 text-center font-bold text-gray-900">{b.r}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{b.b}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{b.fours}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{b.sixes}</td>
                            <td className="py-2.5 px-4 text-right text-gray-800">{b.sr}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Extras & Total */}
                  <div className="px-4 py-2.5 bg-gray-50 text-xs flex justify-between border-t border-gray-200 font-semibold text-gray-700">
                    <span>Extras: {match.innings.inning2.extras}</span>
                    <span>Total: {match.innings.inning2.total}</span>
                  </div>

                  {/* Bowlers */}
                  <div className="overflow-x-auto border-t border-gray-200">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-[#f5f7f8] text-gray-700 font-bold">
                        <tr>
                          <th className="py-2.5 px-4">Bowlers</th>
                          <th className="py-2.5 px-3 text-center">O</th>
                          <th className="py-2.5 px-3 text-center">M</th>
                          <th className="py-2.5 px-3 text-center">R</th>
                          <th className="py-2.5 px-3 text-center">W</th>
                          <th className="py-2.5 px-4 text-right">Eco</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {match.innings.inning2.bowlers.map((bw, i) => (
                          <tr key={i} className="hover:bg-gray-50/70">
                            <td className="py-2.5 px-4 font-bold text-[#008080]">{bw.name}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{bw.o}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{bw.m}</td>
                            <td className="py-2.5 px-3 text-center text-gray-700">{bw.r}</td>
                            <td className="py-2.5 px-3 text-center font-bold text-gray-900">{bw.w}</td>
                            <td className="py-2.5 px-4 text-right text-gray-800">{bw.eco}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: COMMENTARY TAB                                     */}
        {/* ========================================================= */}
        {activeTab === 'Commentary' && (
          <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 border-b pb-3">
              Ball-by-Ball Match Commentary
            </h2>

            <div className="space-y-3">
              {(match.commentary || []).map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 border-b border-gray-100">
                  <div className="shrink-0 text-center">
                    <span className="block text-xs font-bold text-gray-500">Over</span>
                    <span className="text-sm font-black text-gray-900">{item.over}</span>
                  </div>

                  {item.badge && (
                    <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${item.badgeColor || 'bg-gray-200 text-gray-800'}`}>
                      {item.badge}
                    </span>
                  )}

                  <p className="text-xs text-gray-800 leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: TEAMS TAB                                          */}
        {/* ========================================================= */}
        {activeTab === 'Teams' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-6">
              <h3 className="text-base font-bold text-gray-900 pb-3 border-b mb-4 flex items-center justify-between">
                <span>{match.team1.name}</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800">
                  Playing XI
                </span>
              </h3>
              <ul className="space-y-2.5 text-xs text-gray-800 font-medium">
                {(match.team1Squad || []).map((player, idx) => (
                  <li key={idx} className="flex items-center justify-between p-2 rounded hover:bg-gray-50">
                    <span className="text-[#008080] font-bold">{player}</span>
                    <span className="text-gray-400 text-[11px]">#{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-6">
              <h3 className="text-base font-bold text-gray-900 pb-3 border-b mb-4 flex items-center justify-between">
                <span>{match.team2.name}</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800">
                  Playing XI
                </span>
              </h3>
              <ul className="space-y-2.5 text-xs text-gray-800 font-medium">
                {(match.team2Squad || []).map((player, idx) => (
                  <li key={idx} className="flex items-center justify-between p-2 rounded hover:bg-gray-50">
                    <span className="text-[#008080] font-bold">{player}</span>
                    <span className="text-gray-400 text-[11px]">#{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* OTHER TABS: Analysis, Heroes, MVP, Gallery                */}
        {/* ========================================================= */}
        {['Analysis', 'Heroes', 'MVP', 'Gallery'].includes(activeTab) && (
          <div className="bg-white rounded-xl shadow-xs border border-gray-200 p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">
              {activeTab} Insights & Visuals
            </h2>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              {activeTab === 'Analysis' && 'In-depth run rate comparisons, wagon wheel, phase-by-phase run scoring, and bowling impact matrix.'}
              {activeTab === 'Heroes' && 'Top clutch performers, highest boundary scorers, and match-defining spells.'}
              {activeTab === 'MVP' && 'Player of the match rating: Dulaj Sathsara Pihilianga leads with 148 MVP points.'}
              {activeTab === 'Gallery' && 'High-resolution action photographs from Police Ground Kandy during the U15 District Championship.'}
            </p>
            <button
              onClick={() => setActiveTab('Summary')}
              className="text-xs font-bold text-teal-600 hover:text-teal-700 underline"
            >
              Return to Summary View
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
