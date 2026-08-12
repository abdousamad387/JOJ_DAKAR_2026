/* ============================================================
   Donnees extraites de JOJ_Dakar2026_Donnees.xlsx
   Source unique reutilisee par dashboard.html, inventaire.html, carte.html
   ============================================================ */

const JOJ = {
  chiffresCles: [
    { label: "Athletes attendus", value: "≈ 2 700", note: "1 350 garcons + 1 350 filles" },
    { label: "Comites Nationaux Olympiques", value: "≈ 206", note: "nations attendues" },
    { label: "Sites de competition", value: "8", note: "+ 1 Village Olympique" },
    { label: "Poles geographiques", value: "3", note: "Dakar, Diamniadio, Saly" },
    { label: "Disciplines", value: "35", note: "25 competition + 10 engagement" },
    { label: "Epreuves medaillees", value: "151", note: "72 H + 72 F + 7 mixtes" },
    { label: "Duree", value: "14 jours", note: "31 oct. — 13 nov. 2026" },
    { label: "Tranche d'age", value: "15-18 ans", note: "parite stricte H/F" }
  ],

  poles: { Dakar: "#2a78d6", Diamniadio: "#eb6834", Saly: "#1baf7a" },

  sites: [
    { code: "CID", nom: "Complexe Iba Mar Diop", pole: "Dakar", disciplines: "Athletisme, Boxe, Futsal, Rugby a 7", nbDisc: 4, lat: 14.6708, lon: -17.4442, type: "Permanent renove", statut: "En rehabilitation" },
    { code: "CTO", nom: "Complexe Tour de l'Oeuf", pole: "Dakar", disciplines: "Natation, Basket 3x3, Breaking, Baseball5, Skateboard", nbDisc: 5, lat: 14.6937, lon: -17.4573, type: "Permanent renove", statut: "En rehabilitation" },
    { code: "COW", nom: "Corniche Ouest", pole: "Dakar", disciplines: "Cyclisme (depart/arrivee), 10 sports d'engagement", nbDisc: 2, lat: 14.687, lon: -17.472, type: "Site urbain / hub festif", statut: "Ouvert" },
    { code: "CED", nom: "Centre Equestre de Diamniadio", pole: "Diamniadio", disciplines: "Equitation (saut d'obstacles)", nbDisc: 1, lat: 14.728, lon: -17.184, type: "Permanent", statut: "Pret" },
    { code: "ARN", nom: "Dakar Arena", pole: "Diamniadio", disciplines: "Badminton, Futsal, Natation (partiel)", nbDisc: 3, lat: 14.734, lon: -17.179, type: "Permanent - 15 000 places", statut: "Pret" },
    { code: "SAW", nom: "Stade Abdoulaye Wade", pole: "Diamniadio", disciplines: "Tir a l'arc, Ceremonie d'ouverture", nbDisc: 2, lat: 14.742, lon: -17.172, type: "Grand stade national", statut: "Pret" },
    { code: "DEX", nom: "Centre des Expositions (Dakar Expo Center)", pole: "Diamniadio", disciplines: "Escrime, Tennis de table, Taekwondo, Wushu, Judo, Gymnastique, Boxe", nbDisc: 7, lat: 14.731, lon: -17.188, type: "Permanent polyvalent", statut: "Pret" },
    { code: "SBW", nom: "Saly Plage Ouest", pole: "Saly", disciplines: "Beach handball, Beach volley, Lutte de plage, Aviron cotier, Voile, Triathlon", nbDisc: 6, lat: 14.445, lon: -17.008, type: "Temporaire amenage", statut: "En amenagement" },
    { code: "VOJ", nom: "Village Olympique de la Jeunesse", pole: "Diamniadio", disciplines: "Hebergement des athletes", nbDisc: 0, lat: 14.736, lon: -17.185, type: "Campus universitaire", statut: "Noeud logistique" }
  ],

  sitesParPole: [
    { pole: "Dakar", sites: 3 },
    { pole: "Diamniadio", sites: 4 },
    { pole: "Saly", sites: 1 }
  ],

  disciplinesParPole: [
    { pole: "Dakar", disciplines: 11 },
    { pole: "Diamniadio", disciplines: 13 },
    { pole: "Saly", disciplines: 6 }
  ],

  epreuvesParGenre: [
    { genre: "Hommes", epreuves: 72 },
    { genre: "Femmes", epreuves: 72 },
    { genre: "Mixtes", epreuves: 7 }
  ],

  epreuvesParSport: [
    { sport: "Athletisme", h: 12, f: 12, mixte: 0, total: 24 },
    { sport: "Natation", h: 8, f: 8, mixte: 0, total: 16 },
    { sport: "Taekwondo", h: 4, f: 4, mixte: 0, total: 8 },
    { sport: "Gymnastique artistique", h: 4, f: 4, mixte: 0, total: 8 },
    { sport: "Boxe", h: 4, f: 4, mixte: 0, total: 8 },
    { sport: "Aviron de mer", h: 2, f: 2, mixte: 1, total: 5 },
    { sport: "Judo", h: 3, f: 3, mixte: 1, total: 7 },
    { sport: "Escrime", h: 3, f: 3, mixte: 0, total: 6 },
    { sport: "Lutte de plage", h: 3, f: 3, mixte: 0, total: 6 },
    { sport: "Wushu", h: 3, f: 3, mixte: 0, total: 6 },
    { sport: "Tir a l'arc", h: 1, f: 1, mixte: 1, total: 3 },
    { sport: "Badminton", h: 1, f: 1, mixte: 1, total: 3 },
    { sport: "Cyclisme sur route", h: 1, f: 1, mixte: 1, total: 3 },
    { sport: "Tennis de table", h: 1, f: 1, mixte: 1, total: 3 },
    { sport: "Basketball 3x3", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Breaking", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Futsal", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Beach handball", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Rugby a 7", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Voile", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Skateboard", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Triathlon", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Beach volleyball", h: 1, f: 1, mixte: 0, total: 2 },
    { sport: "Baseball5", h: 0, f: 0, mixte: 1, total: 1 },
    { sport: "Equitation", h: 0, f: 0, mixte: 1, total: 1 }
  ],

  disciplinesCompetition: [
    { n: 1, sport: "Athletisme", discipline: "Athletisme", site: "Complexe Iba Mar Diop", pole: "Dakar" },
    { n: 2, sport: "Aviron", discipline: "Aviron de mer (cotier)", site: "Saly Plage Ouest", pole: "Saly" },
    { n: 3, sport: "Badminton", discipline: "Badminton", site: "Dakar Arena", pole: "Diamniadio" },
    { n: 4, sport: "Baseball", discipline: "Baseball5", site: "Complexe Tour de l'Oeuf", pole: "Dakar" },
    { n: 5, sport: "Basketball", discipline: "Basketball 3x3", site: "Complexe Tour de l'Oeuf", pole: "Dakar" },
    { n: 6, sport: "Boxe", discipline: "Boxe", site: "Dakar Expo Center", pole: "Diamniadio" },
    { n: 7, sport: "Breaking", discipline: "Breaking", site: "Complexe Tour de l'Oeuf", pole: "Dakar" },
    { n: 8, sport: "Cyclisme", discipline: "Cyclisme sur route", site: "Corniche Ouest", pole: "Dakar" },
    { n: 9, sport: "Equitation", discipline: "Saut d'obstacles", site: "Centre Equestre", pole: "Diamniadio" },
    { n: 10, sport: "Escrime", discipline: "Escrime", site: "Dakar Expo Center", pole: "Diamniadio" },
    { n: 11, sport: "Football", discipline: "Futsal", site: "Iba Mar Diop / Dakar Arena", pole: "Dakar/Diamniadio" },
    { n: 12, sport: "Gymnastique", discipline: "Gymnastique artistique", site: "Dakar Expo Center", pole: "Diamniadio" },
    { n: 13, sport: "Handball", discipline: "Beach handball", site: "Saly Plage Ouest", pole: "Saly" },
    { n: 14, sport: "Judo", discipline: "Judo", site: "Dakar Expo Center", pole: "Diamniadio" },
    { n: 15, sport: "Lutte", discipline: "Lutte de plage", site: "Saly Plage Ouest", pole: "Saly" },
    { n: 16, sport: "Natation", discipline: "Natation", site: "Tour de l'Oeuf / Dakar Arena", pole: "Dakar/Diamniadio" },
    { n: 17, sport: "Rugby", discipline: "Rugby a 7", site: "Complexe Iba Mar Diop", pole: "Dakar" },
    { n: 18, sport: "Skateboard", discipline: "Skateboard (street)", site: "Complexe Tour de l'Oeuf", pole: "Dakar" },
    { n: 19, sport: "Taekwondo", discipline: "Taekwondo", site: "Dakar Expo Center", pole: "Diamniadio" },
    { n: 20, sport: "Tennis de table", discipline: "Tennis de table", site: "Dakar Expo Center", pole: "Diamniadio" },
    { n: 21, sport: "Tir a l'arc", discipline: "Tir a l'arc", site: "Stade Abdoulaye Wade", pole: "Diamniadio" },
    { n: 22, sport: "Triathlon", discipline: "Triathlon", site: "Saly Plage Ouest", pole: "Saly" },
    { n: 23, sport: "Volleyball", discipline: "Beach volleyball", site: "Saly Plage Ouest", pole: "Saly" },
    { n: 24, sport: "Voile", discipline: "Voile", site: "Saly Plage Ouest", pole: "Saly" },
    { n: 25, sport: "Wushu", discipline: "Wushu (nouveau)", site: "Dakar Expo Center", pole: "Diamniadio" }
  ],
  disciplinesEngagement: ["Canoe-kayak", "Golf", "Hockey", "Karate", "Pentathlon moderne", "Tir", "Escalade sportive", "Surf", "Tennis", "Halterophilie"],

  calendrier: [
    { discipline: "Aviron cotier", site: "Saly Plage Ouest", pole: "Saly", dates: "31 oct – 3 nov", debut: "10-31", fin: "11-03" },
    { discipline: "Tennis de table", site: "Dakar Expo Center", pole: "Diamniadio", dates: "31 oct – 5 nov", debut: "10-31", fin: "11-05" },
    { discipline: "Baseball5", site: "Tour de l'Oeuf", pole: "Dakar", dates: "30 oct – 3 nov", debut: "10-30", fin: "11-03" },
    { discipline: "Badminton", site: "Dakar Arena", pole: "Diamniadio", dates: "1 – 5 nov", debut: "11-01", fin: "11-05" },
    { discipline: "Futsal", site: "Iba Mar Diop / Dakar Arena", pole: "Dakar/Diamniadio", dates: "1 – 12 nov", debut: "11-01", fin: "11-12" },
    { discipline: "Natation", site: "Tour de l'Oeuf / Dakar Arena", pole: "Dakar/Diamniadio", dates: "1 – 6 nov", debut: "11-01", fin: "11-06" },
    { discipline: "Equitation", site: "Centre Equestre", pole: "Diamniadio", dates: "3 – 6 nov", debut: "11-03", fin: "11-06" },
    { discipline: "Gymnastique artistique", site: "Dakar Expo Center", pole: "Diamniadio", dates: "5 – 11 nov", debut: "11-05", fin: "11-11" },
    { discipline: "Basketball 3x3", site: "Tour de l'Oeuf", pole: "Dakar", dates: "6 – 9 nov", debut: "11-06", fin: "11-09" },
    { discipline: "Tir a l'arc", site: "Stade Abdoulaye Wade", pole: "Diamniadio", dates: "6 – 10 nov", debut: "11-06", fin: "11-10" },
    { discipline: "Boxe", site: "Dakar Expo Center", pole: "Diamniadio", dates: "7 – 12 nov", debut: "11-07", fin: "11-12" },
    { discipline: "Athletisme", site: "Complexe Iba Mar Diop", pole: "Dakar", dates: "8 – 10 nov", debut: "11-08", fin: "11-10" },
    { discipline: "Cyclisme sur route", site: "Corniche Ouest", pole: "Dakar", dates: "8 et 10 nov", debut: "11-08", fin: "11-10" },
    { discipline: "Escrime", site: "Dakar Expo Center", pole: "Diamniadio", dates: "8 – 13 nov", debut: "11-08", fin: "11-13" },
    { discipline: "Taekwondo", site: "Dakar Expo Center", pole: "Diamniadio", dates: "8 – 12 nov", debut: "11-08", fin: "11-12" },
    { discipline: "Beach handball", site: "Saly Plage Ouest", pole: "Saly", dates: "9 – 13 nov", debut: "11-09", fin: "11-13" },
    { discipline: "Beach volleyball", site: "Saly Plage Ouest", pole: "Saly", dates: "9 – 13 nov", debut: "11-09", fin: "11-13" },
    { discipline: "Breaking", site: "Tour de l'Oeuf", pole: "Dakar", dates: "12 – 13 nov", debut: "11-12", fin: "11-13" },
    { discipline: "Judo", site: "Dakar Expo Center", pole: "Diamniadio", dates: "Periode des Jeux", debut: null, fin: null },
    { discipline: "Lutte de plage", site: "Saly Plage Ouest", pole: "Saly", dates: "Periode des Jeux", debut: null, fin: null },
    { discipline: "Rugby a 7", site: "Complexe Iba Mar Diop", pole: "Dakar", dates: "Periode des Jeux", debut: null, fin: null },
    { discipline: "Skateboard", site: "Tour de l'Oeuf", pole: "Dakar", dates: "Periode des Jeux", debut: null, fin: null },
    { discipline: "Triathlon", site: "Saly Plage Ouest", pole: "Saly", dates: "Periode des Jeux", debut: null, fin: null },
    { discipline: "Voile", site: "Saly Plage Ouest", pole: "Saly", dates: "Periode des Jeux", debut: null, fin: null },
    { discipline: "Wushu", site: "Dakar Expo Center", pole: "Diamniadio", dates: "Periode des Jeux", debut: null, fin: null }
  ],

  transport: [
    { mode: "TER", desserte: "Dakar ↔ Diamniadio (36 km, 13 gares)", caracteristiques: "Train Express Regional, climatise, Wi-Fi. Extension AIBD prevue.", frequence: "Toutes les 10–20 min, 5h40–22h", pertinence: "Epine dorsale (Diamniadio)" },
    { mode: "BRT", desserte: "Guediawaye ↔ centre-ville Dakar", caracteristiques: "Bus Rapid Transit, voies reservees, mis en service 2024.", frequence: "Haute frequence", pertinence: "Desserte urbaine Dakar" },
    { mode: "Autoroute a peage", desserte: "Dakar ↔ Diamniadio ↔ AIBD", caracteristiques: "Eiffage/SECAA, equipee de cameras.", frequence: "Fluide (peage)", pertinence: "Liaisons routieres rapides" },
    { mode: "Dakar Dem Dikk", desserte: "Reseau bus, dont Diamniadio ↔ AIBD", caracteristiques: "Navettes express bus publiques.", frequence: "Regulier", pertinence: "Complement / navettes" },
    { mode: "Navettes dediees", desserte: "Vers Saly (≈ 80 km)", caracteristiques: "Navettes specifiques pour le pole sud eloigne.", frequence: "A renforcer", pertinence: "Critique pour Saly" },
    { mode: "VTC / Taxi", desserte: "Toute la region", caracteristiques: "Applications VTC (Wave/carte), taxis.", frequence: "24h/24", pertinence: "Dernier kilometre" }
  ],
  distances: [
    { trajet: "Dakar ↔ Diamniadio", distance: "≈ 30 km", mode: "TER / Autoroute", temps: "20–35 min" },
    { trajet: "Diamniadio ↔ Saly", distance: "≈ 50 km", mode: "Route / Navette", temps: "45–60 min" },
    { trajet: "Dakar ↔ Saly", distance: "≈ 80 km", mode: "Route / Navette", temps: "1h15–1h30" },
    { trajet: "Dakar ↔ AIBD (aeroport)", distance: "≈ 45 km", mode: "TER / Autoroute", temps: "30–40 min" }
  ],

  poleAnalyse: [
    { pole: "Dakar", nbSites: 3, sites: "Iba Mar Diop, Tour de l'Oeuf, Corniche Ouest", disciplines: 11, desserte: "BRT + voirie urbaine", enjeu: "Congestion urbaine, fermetures ponctuelles (cyclisme)" },
    { pole: "Diamniadio", nbSites: 4, sites: "Dakar Arena, Stade A. Wade, Expo Center, Centre Equestre", disciplines: 13, desserte: "TER + autoroute", enjeu: "Charge institutionnelle permanente (coeur des Jeux)" },
    { pole: "Saly", nbSites: 1, sites: "Saly Plage Ouest", disciplines: 6, desserte: "Route + navettes dediees", enjeu: "Eloignement 80 km, site temporaire, desserte a renforcer" }
  ],

  sources: [
    { donnee: "Dates, sites, disciplines", source: "CIO / olympics.com", fiabilite: "Officielle", lien: "olympics.com/fr/dakar-2026" },
    { donnee: "Programme sportif (25+10)", source: "CIO — programme sportif", fiabilite: "Officielle", lien: "olympics.com/cio/dakar-2026-programme-sportif" },
    { donnee: "151 epreuves (72/72/7)", source: "olympics.com / au-senegal.com", fiabilite: "Officielle", lien: "olympics.com/fr/infos" },
    { donnee: "Sites par ville", source: "CIO — venues Dakar 2026", fiabilite: "Officielle", lien: "olympics.com/ioc/dakar-2026-venues" },
    { donnee: "Calendrier detaille", source: "Calendrier officiel", fiabilite: "Officielle", lien: "au-senegal.com (PDF calendrier JOJ)" },
    { donnee: "2 700 athletes, 206 nations", source: "olympics.com / comite d'organisation", fiabilite: "Officielle", lien: "olympics.com/fr/infos (J-500)" },
    { donnee: "Transport (TER, BRT)", source: "CETUD / operateurs / presse", fiabilite: "Fiable", lien: "Sources publiques region de Dakar" },
    { donnee: "Coordonnees des sites", source: "Estimation sur imagerie", fiabilite: "Indicative", lien: "A relever precisement sur le terrain" },
    { donnee: "Repartition epreuves/sport", source: "Reconstitution", fiabilite: "Indicative", lien: "Total officiel = 151 ; ventilation a confirmer" },
    { donnee: "Capacites precises", source: "Sources variees", fiabilite: "Indicative", lien: "Dakar Arena 15 000 places confirme" }
  ]
};
