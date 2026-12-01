'use client';

import Link from 'next/link';
import { MatchData } from '@/lib/data/matchesData';
import { MapPin, Trophy, ArrowRight, Eye, Calendar, Award } from 'lucide-react';

interface MatchDashboardCardProps {
  match: MatchData;
  featured?: boolean;
}

export function MatchDashboardCard({ match, featured = false }: MatchDashboardCardProps) {
  const isLive = match.status === 'Live';
  const isPast = match.status === 'Past';

  return (
    <Link 
      href={`/match/${match.id}`}
      className={`block group bg-white rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden ${
        featured 
          ? 'border-teal-200 ring-2 ring-teal-500/10 shadow-md' 
          : 'border-gray-200/90 hover:border-teal-300'
      }`}
    >
      {/* Top Tournament & Status Banner */}
      <div className="px-5 pt-4 pb-3 border-b border-gray-100 flex items-center justify-between gap-3 bg-gradient-to-r from-gray-50/80 to-white">
        <div className="flex items-center gap-2 min-w-0">
          <Trophy className="h-4 w-4 text-teal-600 shrink-0" />
          <div className="truncate">
            <span className="text-teal-700 font-bold text-sm tracking-tight group-hover:text-teal-800 transition-colors">
              {match.tournamentTitle}
            </span>
            {match.tournamentSub && (
              <span className="text-gray-500 text-xs ml-1 font-normal">
                {match.tournamentSub}
              </span>
            )}
          </div>
        </div>

        {/* Status Pill Badge */}
        <div className="shrink-0">
          {isLive ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-red-600 text-white shadow-xs">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              LIVE
            </span>
          ) : isPast ? (
            <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold bg-[#242424] text-white">
              Past
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
              Upcoming
            </span>
          )}
        </div>
      </div>

      {/* Match Meta line (Venue, format, date) */}
      <div className="px-5 pt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
        <span className="font-semibold text-gray-700">{match.format}</span>
        <span>•</span>
        <span className="text-teal-700 font-medium hover:underline flex items-center gap-1">
          <MapPin className="h-3 w-3 inline" />
          {match.venue}
        </span>
        <span>•</span>
        <span>{match.matchType}</span>
      </div>

      {/* Teams & Scores Box */}
      <div className="px-5 py-4 space-y-3">
        {/* Team 1 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center tracking-wider shadow-2xs">
              {match.team1.shortName.slice(0, 3)}
            </div>
            <span className="text-base font-extrabold text-gray-900 tracking-tight">
              {match.team1.name}
            </span>
          </div>

          <div className="text-right">
            {match.team1.scoreText ? (
              <span className="text-base font-black text-gray-950 font-sans">
                {match.team1.runs}/{match.team1.wickets}
                <span className="text-xs font-normal text-gray-600 ml-1.5">
                  ({match.team1.overs} Ov)
                </span>
              </span>
            ) : (
              <span className="text-xs text-gray-400 font-medium">Yet to bat</span>
            )}
          </div>
        </div>

        {/* Team 2 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-teal-800 text-white font-black text-xs flex items-center justify-center tracking-wider shadow-2xs">
              {match.team2.shortName.slice(0, 3)}
            </div>
            <span className="text-base font-extrabold text-gray-900 tracking-tight">
              {match.team2.name}
            </span>
          </div>

          <div className="text-right">
            {match.team2.scoreText && match.team2.runs > 0 ? (
              <span className="text-base font-black text-gray-950 font-sans">
                {match.team2.runs}/{match.team2.wickets}
                <span className="text-xs font-normal text-gray-600 ml-1.5">
                  ({match.team2.overs} Ov)
                </span>
              </span>
            ) : (
              <span className="text-xs text-gray-400 font-medium">{match.team2.scoreText || 'Yet to bat'}</span>
            )}
          </div>
        </div>
      </div>

      {/* Match Result or Live Equation Note */}
      <div className="px-5 py-2.5 bg-slate-50 border-t border-b border-gray-100 flex items-center justify-between text-xs">
        <span className={`font-semibold ${
          isLive ? 'text-amber-700' : 'text-gray-800'
        }`}>
          {match.result}
        </span>
        {match.liveViewers > 0 && (
          <span className="flex items-center gap-1 text-[11px] text-red-600 font-bold">
            <Eye className="w-3 h-3" />
            {match.liveViewers} live
          </span>
        )}
      </div>

      {/* Footer Info: Top performer & CTA button */}
      <div className="px-5 py-3 flex items-center justify-between text-xs text-gray-500 bg-white">
        {match.playerOfMatch && match.playerOfMatch.name !== 'TBD' ? (
          <div className="flex items-center gap-1.5 text-gray-700 truncate max-w-[240px]">
            <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="text-teal-700 font-semibold truncate">
              {match.playerOfMatch.name}
            </span>
            <span className="text-gray-400 text-[11px] shrink-0">
              ({match.playerOfMatch.detail})
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1 text-gray-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>{match.matchDateDisplay}</span>
          </div>
        )}

        <div className="flex items-center gap-1 text-teal-600 font-bold group-hover:text-teal-700 group-hover:translate-x-0.5 transition-all">
          <span>Match Centre</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}
