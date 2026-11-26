export interface VideogameRow {
  id: number;
  title: string;
  developer: string;
  year: number;
  playtime_hours: number;
  [key: string]: unknown;
}

export const videogamesColumns = ['id', 'title', 'developer', 'year', 'playtime_hours'];

export const videogamesFixture: VideogameRow[] = [
  { id: 1, title: 'The Legend of Zelda', developer: 'Nintendo', year: 1986, playtime_hours: 20 },
  { id: 2, title: 'Super Mario Bros.', developer: 'Nintendo', year: 1985, playtime_hours: 10 },
  { id: 3, title: 'Final Fantasy VII', developer: 'Square Enix', year: 1997, playtime_hours: 40 },
  { id: 4, title: 'The Witcher 3', developer: 'CD Projekt Red', year: 2015, playtime_hours: 100 },
  { id: 5, title: 'Minecraft', developer: 'Mojang Studios', year: 2011, playtime_hours: 9999 },
  { id: 6, title: 'Grand Theft Auto V', developer: 'Rockstar Games', year: 2013, playtime_hours: 80 },
  { id: 7, title: 'Dark Souls', developer: 'FromSoftware', year: 2011, playtime_hours: 60 },
  { id: 8, title: 'Portal 2', developer: 'Valve', year: 2011, playtime_hours: 8 },
  { id: 9, title: 'Red Dead Redemption 2', developer: 'Rockstar Games', year: 2018, playtime_hours: 70 },
  { id: 10, title: 'The Last of Us', developer: 'Naughty Dog', year: 2013, playtime_hours: 15 },
  { id: 11, title: 'Halo: Combat Evolved', developer: 'Bungie', year: 2001, playtime_hours: 10 },
  { id: 12, title: 'God of War', developer: 'Santa Monica Studio', year: 2018, playtime_hours: 25 },
];
