export const initialLeagues = [
  { id: 1, name: "Premier League", country: "Angleterre", season: "2026-27 English Premier League", year: 2026, status: "active" },
  { id: 2, name: "La Liga", country: "Espagne", season: "2026-27 Spanish LALIGA", year: 2026, status: "active" },
  { id: 3, name: "Botola Pro", country: "Maroc", season: "2026-27 Botola", year: 2026, status: "active" },
  { id: 4, name: "Serie A", country: "Italie", season: "2026-27 Italian Serie A", year: 2026, status: "suspendu" }
];

export const initialClubs = [
  { id: 1, name: "Manchester City", shortName: "MCI", country: "Angleterre", city: "Manchester", leagueId: 1, color: "#6cabdd", logo: "M" },
  { id: 2, name: "Arsenal", shortName: "ARS", country: "Angleterre", city: "Londres", leagueId: 1, color: "#ef3340", logo: "A" },
  { id: 3, name: "Real Madrid", shortName: "RMA", country: "Espagne", city: "Madrid", leagueId: 2, color: "#e8e8ee", logo: "R" },
  { id: 4, name: "FC Barcelona", shortName: "FCB", country: "Espagne", city: "Barcelone", leagueId: 2, color: "#a50044", logo: "B" },
  { id: 5, name: "Wydad AC", shortName: "WAC", country: "Maroc", city: "Casablanca", leagueId: 3, color: "#e52b36", logo: "W" },
  { id: 6, name: "Raja CA", shortName: "RCA", country: "Maroc", city: "Casablanca", leagueId: 3, color: "#159b62", logo: "R" },
  { id: 7, name: "AC Milan", shortName: "MIL", country: "Italie", city: "Milan", leagueId: 4, color: "#ed1c24", logo: "M" }
];

export const initialPlayers = [
  { id: 1, name: "Erling Haaland", position: "Attaquant", clubId: 1, age: 25, number: 9, country: "Norvège", photo: "" },
  { id: 2, name: "Phil Foden", position: "Milieu", clubId: 1, age: 25, number: 47, country: "Angleterre", photo: "" },
  { id: 3, name: "Bukayo Saka", position: "Attaquant", clubId: 2, age: 24, number: 7, country: "Angleterre", photo: "" },
  { id: 4, name: "Jude Bellingham", position: "Milieu", clubId: 3, age: 22, number: 5, country: "Angleterre", photo: "" },
  { id: 5, name: "Lamine Yamal", position: "Attaquant", clubId: 4, age: 18, number: 19, country: "Espagne", photo: "" },
  { id: 6, name: "Yahia Attiyat Allah", position: "Défenseur", clubId: 5, age: 31, number: 3, country: "Maroc", photo: "" },
  { id: 7, name: "Rafael Leão", position: "Attaquant", clubId: 7, age: 26, number: 10, country: "Portugal", photo: "" }
];

export const initialMatches = [
  { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: "2026-12-04T19:00", homeScore: 2, awayScore: 1, status: "Terminé", stadium: "Etihad Stadium", duration: 90, homeScorers: [1, 1], awayScorers: [3] },
  { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: "2026-12-06T20:00", homeScore: 2, awayScore: 2, status: "Terminé", stadium: "Santiago Bernabéu", duration: 90, homeScorers: [4, 4], awayScorers: [5, 5] },
  { id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6, date: "2026-12-09T18:00", homeScore: null, awayScore: null, status: "À venir", stadium: "Stade Mohammed V", duration: 0, homeScorers: [], awayScorers: [] },
  { id: 4, leagueId: 4, homeClubId: 7, awayClubId: 3, date: "2026-12-12T20:45", homeScore: null, awayScore: null, status: "À venir", stadium: "San Siro", duration: 0, homeScorers: [], awayScorers: [] },
  { id: 5, leagueId: 1, homeClubId: 2, awayClubId: 1, date: "2026-12-15T17:30", homeScore: null, awayScore: null, status: "À venir", stadium: "Emirates Stadium", duration: 0, homeScorers: [], awayScorers: [] }
];
