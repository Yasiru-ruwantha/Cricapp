"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, Search, Trophy, UserPlus, Users as UsersIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlobalAddPlayerDialog } from '@/components/teams/GlobalAddPlayerDialog';
import { UserMenu } from '@/components/auth/UserMenu';
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronDown, 
  Search, 
  Trophy, 
  Radio, 
  Menu, 
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isAddOnsOpen, setIsAddOnsOpen] = useState(false);
  const [isAddPlayerOpen, setIsAddPlayerOpen] = useState(false);
  const addOnsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (addOnsRef.current && !addOnsRef.current.contains(event.target as Node)) {
        setIsAddOnsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [liveScoreOpen, setLiveScoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLiveScoreOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-3.5 border-b bg-white/95 backdrop-blur-md shadow-xs w-full transition-all">
      {/* Left side: Logo */}
      <Link href="/" className="flex items-center gap-2">
        <div className="bg-blue-950 text-white p-1 rounded-sm">
          <Trophy className="h-6 w-6" />
      <Link href="/" className="flex items-center gap-2 group">
        <div className="bg-blue-950 text-white p-1.5 rounded-md shadow-xs group-hover:scale-105 transition-transform">
          <Trophy className="h-5 w-5 text-amber-400" />
        </div>
        <span className="text-3xl font-sans tracking-tight text-black font-normal">
          cric<span className="text-blue-950 text-4xl font-black">App</span>
        </span>
      </Link>

      {/* Right side: Links & actions */}
      <div className="flex items-center gap-6 text-sm font-semibold font-manrope text-gray-800">
        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-6">
          <Link href="/teams" className="hover:text-emerald-600 transition-colors">
            Teams
          </Link>
          <Link href="#" className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
            Live scores <ChevronDown className="h-4 w-4 text-gray-900" />
          </Link>
          <Link href="#" className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
            Network <ChevronDown className="h-4 w-4 text-gray-900" />
          {/* Live scores Dropdown with 2 parts: Matches and Tournaments */}
          <div 
            ref={dropdownRef} 
            className="relative"
            onMouseEnter={() => setLiveScoreOpen(true)}
            onMouseLeave={() => setLiveScoreOpen(false)}
          >
            <button
              onClick={() => setLiveScoreOpen(!liveScoreOpen)}
              className={`flex items-center gap-1.5 py-2 px-2.5 rounded-lg transition-colors cursor-pointer ${
                liveScoreOpen ? 'text-teal-700 bg-teal-50/70' : 'hover:text-teal-600'
              }`}
              aria-expanded={liveScoreOpen}
              aria-haspopup="true"
            >
              <span>Live scores</span>
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${liveScoreOpen ? 'rotate-180 text-teal-600' : 'text-gray-600'}`} />
            </button>

            {/* Dropdown Menu Box */}
            {liveScoreOpen && (
              <div 
                className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-100 rounded-2xl shadow-xl py-3 px-3 animate-in fade-in slide-in-from-top-2 duration-150 z-50"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-3 pb-2 border-b border-gray-100 mb-2 flex items-center justify-between">
                  <span>Live Score Centre</span>
                  <span className="flex items-center gap-1 text-emerald-600 font-semibold lowercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    active
                  </span>
                </div>

                <div className="space-y-1">
                  {/* Part 1: Matches */}
                  <Link
                    href="/matches"
                    onClick={() => setLiveScoreOpen(false)}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-teal-50/80 transition-all group"
                  >
                    <div className="p-2.5 bg-teal-50 text-teal-600 rounded-xl group-hover:bg-teal-600 group-hover:text-white transition-colors shadow-2xs">
                      <Radio className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900 group-hover:text-teal-700 transition-colors">
                          Matches
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-600">
                          LIVE & PAST
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 font-normal mt-0.5 leading-relaxed">
                        Ongoing matches dashboard, real-time scorecards & match centre
                      </p>
                    </div>
                  </Link>

                  {/* Part 2: Tournaments */}
                  <Link
                    href="/tournaments"
                    onClick={() => setLiveScoreOpen(false)}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-blue-50/80 transition-all group"
                  >
                    <div className="p-2.5 bg-blue-50 text-blue-900 rounded-xl group-hover:bg-blue-900 group-hover:text-white transition-colors shadow-2xs">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900 group-hover:text-blue-950 transition-colors">
                          Tournaments
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                          DISTRICT & LEAGUES
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 font-normal mt-0.5 leading-relaxed">
                        Explore series, district tournaments, points table & schedules
                      </p>
                    </div>
                  </Link>
                </div>

                {/* Footer quick link */}
                <div className="mt-2 pt-2 border-t border-gray-100 px-2 flex justify-between items-center text-xs">
                  <span className="text-gray-400">SLC U15 District 2026</span>
                  <Link 
                    href="/match/1" 
                    onClick={() => setLiveScoreOpen(false)}
                    className="text-teal-600 hover:text-teal-700 font-bold flex items-center gap-1 group"
                  >
                    Featured Match <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="#" className="flex items-center gap-1 hover:text-teal-600 transition-colors">
            Network <ChevronDown className="h-4 w-4 text-gray-500" />
          </Link>
          <div className="relative" ref={addOnsRef}>
            <button
              onClick={() => setIsAddOnsOpen(!isAddOnsOpen)}
              className="flex items-center gap-1 hover:text-emerald-600 transition-colors outline-none"
            >
              Add ons <ChevronDown className={`h-4 w-4 text-gray-900 transition-transform duration-200 ${isAddOnsOpen ? 'rotate-180' : ''}`} />
            </button>

            {isAddOnsOpen && (
              <div className="absolute left-0 mt-4 w-48 bg-white rounded-lg shadow-lg border border-slate-100 py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200 font-normal">
                <Link
                  href="/teams"
                  onClick={() => setIsAddOnsOpen(false)}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <Trophy size={16} className="text-emerald-600" /> View All Teams
                </Link>
                <div className="h-px bg-slate-100 my-1" />
                <Link
                  href="/teams/new"
                  onClick={() => setIsAddOnsOpen(false)}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >

                  <UsersIcon size={16} /> Add Team
                </Link>
                <button
                  onClick={() => {
                    setIsAddOnsOpen(false);
                    setIsAddPlayerOpen(true);
                  }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                >
                  <UserPlus size={16} /> Add Player
                </button>
              </div>
            )}
          </div>
          <Link href="#" className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
            More <ChevronDown className="h-4 w-4 text-gray-900" />
          <Link href="#" className="flex items-center gap-1 hover:text-teal-600 transition-colors">
            Add ons <ChevronDown className="h-4 w-4 text-gray-500" />
          </Link>
          <Link href="#" className="flex items-center gap-1 hover:text-teal-600 transition-colors">
            More <ChevronDown className="h-4 w-4 text-gray-500" />
          </Link>
          <Link href="#" className="hover:text-teal-600 transition-colors">Store</Link>
          <Link href="#" className="hover:text-teal-600 transition-colors">Jobs</Link>
          <Link href="#" className="hover:text-teal-600 transition-colors">Contact us</Link>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 lg:ml-2">
          <div className="hidden xl:flex items-center gap-2 mr-1">
            {/* Play Store Icon */}
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.148 2.502L25.32 24.316L4.148 46.128C3.784 45.748 3.5 45.188 3.5 44.484V4.146C3.5 3.444 3.784 2.884 4.148 2.502Z" fill="#00D4FA" />
                <path d="M33.092 32.32L25.32 24.316L4.148 46.128C4.78 46.78 5.726 47.01 6.84 46.38L33.092 32.32Z" fill="#FF334B" />
                <path d="M33.092 16.31L6.84 2.25C5.726 1.62 4.78 1.85 4.148 2.502L25.32 24.316L33.092 16.31Z" fill="#00E676" />
                <path d="M33.092 32.32L43.432 26.78C45.2 25.834 45.2 24.28 43.432 23.332L33.092 16.31L25.32 24.316L33.092 32.32Z" fill="#FFC900" />
              </svg>
              <svg className="w-7 h-7" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.148 2.502L25.32 24.316L4.148 46.128C3.784 45.748 3.5 45.188 3.5 44.484V4.146C3.5 3.444 3.784 2.884 4.148 2.502Z" fill="#00D4FA"/>
                <path d="M33.092 32.32L25.32 24.316L4.148 46.128C4.78 46.78 5.726 47.01 6.84 46.38L33.092 32.32Z" fill="#FF334B"/>
                <path d="M33.092 16.31L6.84 2.25C5.726 1.62 4.78 1.85 4.148 2.502L25.32 24.316L33.092 16.31Z" fill="#00E676"/>
                <path d="M33.092 32.32L43.432 26.78C45.2 25.834 45.2 24.28 43.432 23.332L33.092 16.31L25.32 24.316L33.092 32.32Z" fill="#FFC900"/>
              </svg>
            </Link>
            {/* App Store Icon */}
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <svg className="w-8 h-8" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" rx="112" fill="#0A84FF" />
                <path d="M352.5 369.3C340.2 391 328.6 411.3 306.9 411.5C285.2 411.7 278.4 398.3 253.5 398.3C228.6 398.3 220.8 411.3 200.1 411.5C179.4 411.7 166 389.2 153.6 371.3C128.2 334.6 109 265.4 135 220.5C147.9 198.3 169.8 184 193.3 183.8C214.1 183.6 233.9 198.1 246.6 198.1C259.4 198.1 283.4 180.6 308.8 181C319.4 181.2 349.5 185.3 369.3 214.3C367.6 215.3 333.6 235.2 333.8 274.6C334 321.4 374.3 337 375.3 337.5C374.5 339.7 366.5 366.9 352.5 369.3ZM255.4 181.2C253.7 149.3 277 122.5 303.4 116C306.7 148 279 176.6 255.4 181.2Z" fill="white" />
              </svg>
              <svg className="w-7 h-7" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" rx="112" fill="#0A84FF"/>
                <path d="M352.5 369.3C340.2 391 328.6 411.3 306.9 411.5C285.2 411.7 278.4 398.3 253.5 398.3C228.6 398.3 220.8 411.3 200.1 411.5C179.4 411.7 166 389.2 153.6 371.3C128.2 334.6 109 265.4 135 220.5C147.9 198.3 169.8 184 193.3 183.8C214.1 183.6 233.9 198.1 246.6 198.1C259.4 198.1 283.4 180.6 308.8 181C319.4 181.2 349.5 185.3 369.3 214.3C367.6 215.3 333.6 235.2 333.8 274.6C334 321.4 374.3 337 375.3 337.5C374.5 339.7 366.5 366.9 352.5 369.3ZM255.4 181.2C253.7 149.3 277 122.5 303.4 116C306.7 148 279 176.6 255.4 181.2Z" fill="white"/>
              </svg>
            </Link>
          </div>

          <UserMenu />

          <button className="text-teal-600 hover:text-teal-700 ml-2">
            <Search className="h-6 w-6" />
          
          <Button variant="outline" className="text-teal-600 border-teal-600 hover:bg-teal-50 hover:text-teal-700 bg-transparent rounded-lg px-5 font-semibold text-sm">
            Sign in
          </Button>
          
          <button className="text-teal-600 hover:text-teal-700 p-1.5 rounded-lg hover:bg-teal-50 transition-colors" aria-label="Search matches">
            <Search className="h-5 w-5" />
          </button>

          {/* Mobile hamburger button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <GlobalAddPlayerDialog
        isOpen={isAddPlayerOpen}
        onClose={() => setIsAddPlayerOpen(false)}
      />

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-white border-b shadow-xl px-6 py-5 space-y-4 animate-in slide-in-from-top-4">
          <div className="pb-3 border-b">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Live Scores</p>
            <div className="grid grid-cols-2 gap-2">
              <Link 
                href="/matches" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-3 bg-teal-50 text-teal-800 rounded-xl font-bold text-sm"
              >
                <Radio className="h-4 w-4 text-teal-600" />
                Matches
              </Link>
              <Link 
                href="/tournaments" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-3 bg-blue-50 text-blue-900 rounded-xl font-bold text-sm"
              >
                <Trophy className="h-4 w-4 text-amber-500" />
                Tournaments
              </Link>
            </div>
          </div>

          <div className="flex flex-col space-y-2 text-sm font-semibold text-gray-800">
            <Link href="/matches" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-teal-600">
              Matches Dashboard
            </Link>
            <Link href="/tournaments" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-teal-600">
              Tournaments
            </Link>
            <Link href="#" className="py-2 hover:text-teal-600">Network</Link>
            <Link href="#" className="py-2 hover:text-teal-600">Add ons</Link>
            <Link href="#" className="py-2 hover:text-teal-600">Store</Link>
            <Link href="#" className="py-2 hover:text-teal-600">Contact us</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
