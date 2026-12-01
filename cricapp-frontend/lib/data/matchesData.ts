export interface BatterPerformance {
  name: string;
  team: string;
  r: number;
  b: number;
  fours: number;
  sixes: number;
  sr: string;
}

export interface BowlerPerformance {
  name: string;
  team: string;
  o: string;
  m: number;
  r: number;
  w: number;
  eco: string;
}

export interface MatchOfficial {
  name: string;
  role: string;
  avatarColor?: string;
}

export interface ScorecardBatter {
  name: string;
  dismissal: string;
  r: number;
  b: number;
  fours: number;
  sixes: number;
  sr: string;
}

export interface ScorecardBowler {
  name: string;
  o: string;
  m: number;
  r: number;
  w: number;
  eco: string;
}

export interface InningData {
  teamName: string;
  score: string;
  overs: string;
  extras: string;
  total: string;
  batters: ScorecardBatter[];
  bowlers: ScorecardBowler[];
}

export interface CommentaryItem {
  over: string;
  text: string;
  badge?: string;
  badgeColor?: string;
}

export interface MatchData {
  id: number;
  tournamentTitle: string;
  tournamentSub: string;
  seriesName: string;
  status: 'Past' | 'Live' | 'Upcoming';
  format: string;
  matchType: string;
  matchDateDisplay: string;
  formattedDate: string;
  venue: string;
  groundName: string;
  city: string;
  toss: string;
  team1: {
    name: string;
    shortName: string;
    runs: number;
    wickets: number;
    overs: string;
    scoreText: string;
  };
  team2: {
    name: string;
    shortName: string;
    runs: number;
    wickets: number;
    overs: string;
    scoreText: string;
  };
  result: string;
  totalViews: number;
  liveViewers: number;
  playerOfMatch: {
    name: string;
    team: string;
    detail: string;
  };
  officials: MatchOfficial[];
  bestBatters: BatterPerformance[];
  bestBowlers: BowlerPerformance[];
  matchNotes: string[];
  innings?: {
    inning1: InningData;
    inning2: InningData;
  };
  commentary?: CommentaryItem[];
  team1Squad?: string[];
  team2Squad?: string[];
}

export const MATCHES_DATA: MatchData[] = [
  {
    id: 1,
    tournamentTitle: "SLC U15 District Tournament 2026",
    tournamentSub: "(League Matches)",
    seriesName: "SLC U15 District Tournament 2026",
    status: "Past",
    format: "ODM",
    matchType: "Limited Overs, 50 Ov.",
    matchDateDisplay: "14-Oct-26 09:40 AM",
    formattedDate: "14/10/2026",
    venue: "Police Ground Kandy, Kandy",
    groundName: "Police Ground Kandy",
    city: "Kandy",
    toss: "Kandy Zone 1 - U15 opt to bat",
    team1: {
      name: "KANDY ZONE 1 - U15",
      shortName: "KZ1",
      runs: 135,
      wickets: 10,
      overs: "36.2",
      scoreText: "135/10 (36.2 Ov)"
    },
    team2: {
      name: "KANDY ZONE 2 - U15",
      shortName: "KZ2",
      runs: 107,
      wickets: 10,
      overs: "40.1",
      scoreText: "107/10 (40.1 Ov)"
    },
    result: "Kandy Zone 1 - U15 won by 28 runs",
    totalViews: 2275,
    liveViewers: 1,
    playerOfMatch: {
      name: "Dulaj Sathsara Pihilianga",
      team: "Kandy Zone 1 - U15",
      detail: "3/9 (9.0 Ov) & 20 Runs"
    },
    officials: [
      { name: "Pasan Poornika", role: "Umpire", avatarColor: "bg-red-800" },
      { name: "Sumedha Gunawardana", role: "Umpire", avatarColor: "bg-red-800" },
      { name: "Niluka Amarasena", role: "Scorer", avatarColor: "bg-red-800" }
    ],
    bestBatters: [
      {
        name: "Lakvinda Rajapaksha",
        team: "Kandy Zone 1 - U15",
        r: 25,
        b: 33,
        fours: 2,
        sixes: 1,
        sr: "75.76"
      },
      {
        name: "Vageesha Adithya",
        team: "Kandy Zone 1 - U15",
        r: 22,
        b: 34,
        fours: 2,
        sixes: 1,
        sr: "64.71"
      },
      {
        name: "Mohommed Aneeq",
        team: "Kandy Zone 2 - U15",
        r: 18,
        b: 48,
        fours: 0,
        sixes: 0,
        sr: "37.50"
      }
    ],
    bestBowlers: [
      {
        name: "Sineth Nimthera",
        team: "Kandy Zone 2 - U15",
        o: "6.0",
        m: 1,
        r: 20,
        w: 4,
        eco: "3.33"
      },
      {
        name: "Dulaj Sathsara Pihilianga",
        team: "Kandy Zone 1 - U15",
        o: "9.0",
        m: 4,
        r: 9,
        w: 3,
        eco: "1.00"
      },
      {
        name: "Vageesha Adithya",
        team: "Kandy Zone 1 - U15",
        o: "6.1",
        m: 0,
        r: 24,
        w: 3,
        eco: "3.89"
      }
    ],
    matchNotes: [
      "Kandy Zone 1 won the toss and elected to bat first under sunny conditions at Police Ground.",
      "Powerplay 1 (Overs 1-10): Kandy Zone 1 were 38/2 with Sineth Nimthera striking early.",
      "Crucial 4th wicket partnership of 42 between Lakvinda Rajapaksha (25) & Vageesha Adithya (22).",
      "Kandy Zone 1 bowled out for 135 in 36.2 overs. Sineth Nimthera finished with superb figures 4/20.",
      "In reply, Kandy Zone 2 lost 3 quick wickets against disciplined opening bowling by Dulaj Sathsara.",
      "Dulaj Sathsara delivered a masterclass with 4 maidens and 3 wickets giving away only 9 runs in 9 overs.",
      "Kandy Zone 2 were restricted to 107 in 40.1 overs. Kandy Zone 1 secured a hard-fought 28-run victory."
    ],
    innings: {
      inning1: {
        teamName: "KANDY ZONE 1 - U15",
        score: "135/10",
        overs: "36.2 Ov",
        extras: "11 (b 2, lb 3, w 5, nb 1)",
        total: "135/10 (36.2 Overs, RR: 3.72)",
        batters: [
          { name: "Sahan Jayawardena", dismissal: "c Mohommed b Sineth", r: 14, b: 22, fours: 2, sixes: 0, sr: "63.64" },
          { name: "Kavindu Perera", dismissal: "b Sineth Nimthera", r: 8, b: 15, fours: 1, sixes: 0, sr: "53.33" },
          { name: "Lakvinda Rajapaksha", dismissal: "c & b Vageesha", r: 25, b: 33, fours: 2, sixes: 1, sr: "75.76" },
          { name: "Vageesha Adithya", dismissal: "run out (Sineth)", r: 22, b: 34, fours: 2, sixes: 1, sr: "64.71" },
          { name: "Dulaj Sathsara Pihilianga", dismissal: "c sub b Sineth", r: 20, b: 28, fours: 2, sixes: 0, sr: "71.43" },
          { name: "Dineth Wickramasinghe", dismissal: "lbw b Sineth", r: 12, b: 19, fours: 1, sixes: 0, sr: "63.16" },
          { name: "Chamindu Silva", dismissal: "b Kasun", r: 7, b: 16, fours: 0, sixes: 0, sr: "43.75" },
          { name: "Thisara Bandara", dismissal: "not out", r: 9, b: 18, fours: 0, sixes: 0, sr: "50.00" },
          { name: "Pravin Mendis", dismissal: "b Kasun", r: 4, b: 12, fours: 0, sixes: 0, sr: "33.33" },
          { name: "Nuwantha Fernando", dismissal: "run out", r: 2, b: 9, fours: 0, sixes: 0, sr: "22.22" },
          { name: "Rashmika Perera", dismissal: "b Kasun", r: 1, b: 12, fours: 0, sixes: 0, sr: "8.33" }
        ],
        bowlers: [
          { name: "Sineth Nimthera", o: "6.0", m: 1, r: 20, w: 4, eco: "3.33" },
          { name: "Kasun Malinda", o: "7.2", m: 0, r: 31, w: 3, eco: "4.23" },
          { name: "Mohommed Aneeq", o: "8.0", m: 1, r: 29, w: 1, eco: "3.63" },
          { name: "Dinuka Senaratne", o: "7.0", m: 0, r: 28, w: 0, eco: "4.00" },
          { name: "Ravindu Gamage", o: "8.0", m: 0, r: 22, w: 0, eco: "2.75" }
        ]
      },
      inning2: {
        teamName: "KANDY ZONE 2 - U15",
        score: "107/10",
        overs: "40.1 Ov",
        extras: "9 (b 1, lb 2, w 5, nb 1)",
        total: "107/10 (40.1 Overs, RR: 2.66)",
        batters: [
          { name: "Mohommed Aneeq", dismissal: "c Lakvinda b Dulaj", r: 18, b: 48, fours: 0, sixes: 0, sr: "37.50" },
          { name: "Charith Wijesinghe", dismissal: "b Dulaj Sathsara", r: 9, b: 24, fours: 1, sixes: 0, sr: "37.50" },
          { name: "Ravindu Gamage", dismissal: "c Pravin b Dulaj", r: 4, b: 16, fours: 0, sixes: 0, sr: "25.00" },
          { name: "Sineth Nimthera", dismissal: "lbw b Vageesha", r: 16, b: 35, fours: 2, sixes: 0, sr: "45.71" },
          { name: "Kasun Malinda", dismissal: "b Vageesha Adithya", r: 15, b: 28, fours: 1, sixes: 0, sr: "53.57" },
          { name: "Dinuka Senaratne", dismissal: "c & b Vageesha", r: 12, b: 22, fours: 1, sixes: 0, sr: "54.55" },
          { name: "Sandun Dissanayake", dismissal: "not out", r: 14, b: 31, fours: 1, sixes: 0, sr: "45.16" },
          { name: "Gayantha Kumara", dismissal: "run out (Lakvinda)", r: 5, b: 14, fours: 0, sixes: 0, sr: "35.71" },
          { name: "Sachintha Silva", dismissal: "b Rashmika", r: 3, b: 11, fours: 0, sixes: 0, sr: "27.27" },
          { name: "Oshada Fernando", dismissal: "b Nuwantha", r: 2, b: 8, fours: 0, sixes: 0, sr: "25.00" },
          { name: "Isuru Sampath", dismissal: "b Rashmika", r: 0, b: 4, fours: 0, sixes: 0, sr: "0.00" }
        ],
        bowlers: [
          { name: "Dulaj Sathsara Pihilianga", o: "9.0", m: 4, r: 9, w: 3, eco: "1.00" },
          { name: "Vageesha Adithya", o: "6.1", m: 0, r: 24, w: 3, eco: "3.89" },
          { name: "Rashmika Perera", o: "8.0", m: 2, r: 21, w: 2, eco: "2.63" },
          { name: "Nuwantha Fernando", o: "7.0", m: 1, r: 22, w: 1, eco: "3.14" },
          { name: "Pravin Mendis", o: "10.0", m: 1, r: 28, w: 0, eco: "2.80" }
        ]
      }
    },
    commentary: [
      { over: "40.1", text: "WICKET! Rashmika to Isuru Sampath, BOWLED HIM! Rattles the middle and off stump. That's the match! Kandy Zone 1 win by 28 runs in a magnificent display of defense!", badge: "W", badgeColor: "bg-red-600 text-white" },
      { over: "40.0", text: "Nuwantha to Sandun Dissanayake, 1 run, pushed softly to wide mid-on for a brisk single.", badge: "1", badgeColor: "bg-gray-100 text-gray-800" },
      { over: "39.5", text: "Nuwantha to Oshada Fernando, OUT! Trapped right in front! Loud shout from the bowler and umpire Sumedha raises his finger.", badge: "W", badgeColor: "bg-red-600 text-white" },
      { over: "39.0", text: "Dulaj Sathsara finishes an astonishing spell: 9 overs, 4 maidens, 9 runs and 3 wickets. High caliber bowling!", badge: "•", badgeColor: "bg-teal-700 text-white" },
      { over: "38.2", text: "Vageesha to Kasun Malinda, FOUR! Slashed over backward point, boundary after 35 balls.", badge: "4", badgeColor: "bg-blue-600 text-white" },
      { over: "36.2", text: "Vageesha to Sineth Nimthera, OUT! LBW! Plumb in front as he plays across the line.", badge: "W", badgeColor: "bg-red-600 text-white" }
    ],
    team1Squad: [
      "Lakvinda Rajapaksha (C)",
      "Sahan Jayawardena",
      "Kavindu Perera",
      "Vageesha Adithya",
      "Dulaj Sathsara Pihilianga",
      "Dineth Wickramasinghe (WK)",
      "Chamindu Silva",
      "Thisara Bandara",
      "Pravin Mendis",
      "Nuwantha Fernando",
      "Rashmika Perera"
    ],
    team2Squad: [
      "Sineth Nimthera (C)",
      "Mohommed Aneeq",
      "Charith Wijesinghe",
      "Ravindu Gamage",
      "Kasun Malinda",
      "Dinuka Senaratne",
      "Sandun Dissanayake (WK)",
      "Gayantha Kumara",
      "Sachintha Silva",
      "Oshada Fernando",
      "Isuru Sampath"
    ]
  },
  {
    id: 2,
    tournamentTitle: "Colombo Premier League 2026",
    tournamentSub: "(Semi-Final 1)",
    seriesName: "Colombo Premier League 2026",
    status: "Live",
    format: "T20",
    matchType: "T20 Match • 20 Ov.",
    matchDateDisplay: "14-Oct-26 07:00 PM",
    formattedDate: "14/10/2026",
    venue: "R. Premadasa International Cricket Stadium, Colombo",
    groundName: "R. Premadasa Stadium",
    city: "Colombo",
    toss: "Colombo Lions won toss and chose to bowl",
    team1: {
      name: "GALLE GLADIATORS",
      shortName: "GG",
      runs: 180,
      wickets: 7,
      overs: "20.0",
      scoreText: "180/7 (20.0 Ov)"
    },
    team2: {
      name: "COLOMBO LIONS",
      shortName: "CL",
      runs: 174,
      wickets: 4,
      overs: "18.3",
      scoreText: "174/4 (18.3 Ov)"
    },
    result: "Colombo Lions need 7 runs in 9 balls",
    totalViews: 8490,
    liveViewers: 1420,
    playerOfMatch: {
      name: "Pathum Nissanka",
      team: "Colombo Lions",
      detail: "78* (44 Balls, 7x4, 3x6)"
    },
    officials: [
      { name: "Ruchira Palliyaguruge", role: "Umpire", avatarColor: "bg-red-800" },
      { name: "Lyndon Hannibal", role: "Umpire", avatarColor: "bg-red-800" },
      { name: "Ranjan Madugalle", role: "Match Referee", avatarColor: "bg-red-800" }
    ],
    bestBatters: [
      { name: "Pathum Nissanka", team: "Colombo Lions", r: 78, b: 44, fours: 7, sixes: 3, sr: "177.27" },
      { name: "Kusal Mendis", team: "Galle Gladiators", r: 64, b: 38, fours: 6, sixes: 2, sr: "168.42" },
      { name: "Charith Asalanka", team: "Colombo Lions", r: 41, b: 24, fours: 4, sixes: 1, sr: "170.83" }
    ],
    bestBowlers: [
      { name: "Wanindu Hasaranga", team: "Colombo Lions", o: "4.0", m: 0, r: 24, w: 3, eco: "6.00" },
      { name: "Nuwan Thushara", team: "Galle Gladiators", o: "3.3", m: 0, r: 28, w: 2, eco: "8.00" },
      { name: "Maheesh Theekshana", team: "Galle Gladiators", o: "4.0", m: 0, r: 22, w: 1, eco: "5.50" }
    ],
    matchNotes: [
      "Innings 1: Galle Gladiators posted 180/7 driven by Kusal Mendis's 64 off 38.",
      "Wanindu Hasaranga was the pick of the bowlers with 3/24 in 4 overs.",
      "Innings 2: Pathum Nissanka anchoring the chase with a sublime half-century.",
      "Current Equation: Colombo Lions require 7 runs off 9 deliveries with 6 wickets in hand."
    ],
    team1Squad: ["Kusal Mendis (C)", "Danushka Gunathilaka", "Bhanuka Rajapaksa", "Dasun Shanaka", "Nuwan Thushara", "Maheesh Theekshana"],
    team2Squad: ["Charith Asalanka (C)", "Pathum Nissanka", "Sadeera Samarawickrama", "Wanindu Hasaranga", "Dushmantha Chameera"]
  },
  {
    id: 3,
    tournamentTitle: "Sri Lanka Super Provincial T20 2026",
    tournamentSub: "(Round 4)",
    seriesName: "Sri Lanka Super Provincial T20",
    status: "Upcoming",
    format: "T20",
    matchType: "T20 Match • 20 Ov.",
    matchDateDisplay: "15-Oct-26 02:30 PM",
    formattedDate: "15/10/2026",
    venue: "Pallekele International Cricket Stadium, Kandy",
    groundName: "Pallekele Stadium",
    city: "Kandy",
    toss: "Toss at 02:00 PM",
    team1: {
      name: "JAFFNA STALLIONS",
      shortName: "JS",
      runs: 0,
      wickets: 0,
      overs: "0.0",
      scoreText: "Yet to Bat"
    },
    team2: {
      name: "DAMBULLA AURA",
      shortName: "DA",
      runs: 0,
      wickets: 0,
      overs: "0.0",
      scoreText: "Yet to Bat"
    },
    result: "Match starts tomorrow at 2:30 PM",
    totalViews: 950,
    liveViewers: 0,
    playerOfMatch: {
      name: "TBD",
      team: "-",
      detail: "Match has not started"
    },
    officials: [
      { name: "Kumar Dharmasena", role: "Umpire", avatarColor: "bg-red-800" },
      { name: "Raveendra Wimalasiri", role: "Umpire", avatarColor: "bg-red-800" },
      { name: "Graeme Labrooy", role: "Match Referee", avatarColor: "bg-red-800" }
    ],
    bestBatters: [],
    bestBowlers: [],
    matchNotes: [
      "Pitch Report: Excellent batting track expected at Pallekele with true bounce.",
      "Weather Forecast: Clear skies, 28°C with gentle breeze.",
      "Head-to-head in last 5 games: Jaffna Stallions 3 - 2 Dambulla Aura."
    ]
  },
  {
    id: 4,
    tournamentTitle: "All-Island Inter-School Trophy 2026",
    tournamentSub: "(Group A)",
    seriesName: "All-Island Inter-School Trophy",
    status: "Past",
    format: "ODM",
    matchType: "Limited Overs • 50 Ov.",
    matchDateDisplay: "12-Oct-26 10:00 AM",
    formattedDate: "12/10/2026",
    venue: "Sinhalese Sports Club (SSC) Ground, Colombo",
    groundName: "SSC Ground",
    city: "Colombo",
    toss: "Royal College won toss and chose to bowl",
    team1: {
      name: "S. THOMAS' COLLEGE",
      shortName: "STC",
      runs: 218,
      wickets: 9,
      overs: "50.0",
      scoreText: "218/9 (50.0 Ov)"
    },
    team2: {
      name: "ROYAL COLLEGE",
      shortName: "RC",
      runs: 222,
      wickets: 6,
      overs: "47.2",
      scoreText: "222/6 (47.2 Ov)"
    },
    result: "Royal College won by 4 wickets",
    totalViews: 5410,
    liveViewers: 0,
    playerOfMatch: {
      name: "Sineth Jayawardena",
      team: "Royal College",
      detail: "82 (94 Balls) & 2/34"
    },
    officials: [
      { name: "Prageeth Rambukwella", role: "Umpire", avatarColor: "bg-red-800" },
      { name: "Keerthi Bandara", role: "Umpire", avatarColor: "bg-red-800" },
      { name: "Gamini Dissanayake", role: "Scorer", avatarColor: "bg-red-800" }
    ],
    bestBatters: [
      { name: "Sineth Jayawardena", team: "Royal College", r: 82, b: 94, fours: 8, sixes: 1, sr: "87.23" },
      { name: "Thisen Eheliyagoda", team: "S. Thomas' College", r: 68, b: 89, fours: 5, sixes: 1, sr: "76.40" }
    ],
    bestBowlers: [
      { name: "Ranuka Malaviarachchi", team: "Royal College", o: "10.0", m: 1, r: 38, w: 4, eco: "3.80" },
      { name: "Nathan Caldera", team: "S. Thomas' College", o: "9.2", m: 0, r: 42, w: 3, eco: "4.50" }
    ],
    matchNotes: [
      "Royal College chased down 219 with 16 balls to spare in front of an enthusiastic school crowd.",
      "Sineth Jayawardena awarded Player of the Match for all-round heroics."
    ]
  }
];

export interface TournamentItem {
  id: number;
  name: string;
  category: string;
  organizer: string;
  location: string;
  dateRange: string;
  teamsCount: number;
  matchesCount: number;
  status: 'Ongoing' | 'Upcoming' | 'Completed';
  currentStage: string;
}

export const TOURNAMENTS_DATA: TournamentItem[] = [
  {
    id: 1,
    name: "SLC U15 District Tournament 2026",
    category: "Junior / U15",
    organizer: "Sri Lanka Cricket (SLC)",
    location: "Kandy & Central Province",
    dateRange: "01 Oct 2026 - 30 Oct 2026",
    teamsCount: 16,
    matchesCount: 48,
    status: "Ongoing",
    currentStage: "League Matches"
  },
  {
    id: 2,
    name: "Colombo Premier League 2026",
    category: "Senior T20",
    organizer: "Western Province Cricket Association",
    location: "Colombo",
    dateRange: "05 Oct 2026 - 22 Oct 2026",
    teamsCount: 8,
    matchesCount: 28,
    status: "Ongoing",
    currentStage: "Semi Finals"
  },
  {
    id: 3,
    name: "Sri Lanka Super Provincial T20 2026",
    category: "Provincial",
    organizer: "Sri Lanka Cricket",
    location: "Kandy, Dambulla, Galle",
    dateRange: "15 Oct 2026 - 05 Nov 2026",
    teamsCount: 6,
    matchesCount: 20,
    status: "Upcoming",
    currentStage: "Group Stages"
  },
  {
    id: 4,
    name: "All-Island Inter-School Trophy 2026",
    category: "Schools U19",
    organizer: "Sri Lanka Schools Cricket Association",
    location: "Island-wide",
    dateRange: "15 Sep 2026 - 15 Nov 2026",
    teamsCount: 32,
    matchesCount: 96,
    status: "Ongoing",
    currentStage: "Round of 16"
  }
];
