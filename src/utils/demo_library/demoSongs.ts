import type { SongType } from '@/types/SongType';

// Sample library loaded from the empty state so visitors can explore the app
// without entering songs by hand. Fixed ids keep loading idempotent.
// Key, tempo and duration (seconds) are approximate.
export const DEMO_SONGS: SongType[] = [
  { id: 'demo-01', title: 'Mr. Brightside', artists: 'The Killers', key: 'C#', mode: 'major', tempo: 148, duration: 222 },
  { id: 'demo-02', title: "Don't Stop Believin'", artists: 'Journey', key: 'E', mode: 'major', tempo: 119, duration: 251 },
  { id: 'demo-03', title: 'Sweet Caroline', artists: 'Neil Diamond', key: 'B', mode: 'major', tempo: 128, duration: 203 },
  { id: 'demo-04', title: 'Valerie', artists: 'Mark Ronson, Amy Winehouse', key: 'D#', mode: 'major', tempo: 106, duration: 219 },
  { id: 'demo-05', title: 'Uptown Funk', artists: 'Mark Ronson, Bruno Mars', key: 'D', mode: 'minor', tempo: 115, duration: 270 },
  { id: 'demo-06', title: 'Wonderwall', artists: 'Oasis', key: 'F#', mode: 'minor', tempo: 87, duration: 258 },
  { id: 'demo-07', title: 'Brown Eyed Girl', artists: 'Van Morrison', key: 'G', mode: 'major', tempo: 150, duration: 183 },
  { id: 'demo-08', title: 'September', artists: 'Earth, Wind & Fire', key: 'A', mode: 'major', tempo: 126, duration: 215 },
  { id: 'demo-09', title: 'Billie Jean', artists: 'Michael Jackson', key: 'F#', mode: 'minor', tempo: 117, duration: 294 },
  { id: 'demo-10', title: "Livin' on a Prayer", artists: 'Bon Jovi', key: 'E', mode: 'minor', tempo: 123, duration: 249 },
  { id: 'demo-11', title: 'Superstition', artists: 'Stevie Wonder', key: 'D#', mode: 'minor', tempo: 100, duration: 266 },
  { id: 'demo-12', title: 'I Wanna Dance with Somebody', artists: 'Whitney Houston', key: 'F#', mode: 'major', tempo: 119, duration: 291 },
  { id: 'demo-13', title: 'Africa', artists: 'Toto', key: 'B', mode: 'major', tempo: 93, duration: 295 },
  { id: 'demo-14', title: 'Dancing Queen', artists: 'ABBA', key: 'A', mode: 'major', tempo: 101, duration: 231 },
  { id: 'demo-15', title: 'Hey Ya!', artists: 'OutKast', key: 'G', mode: 'major', tempo: 159, duration: 235 },
  { id: 'demo-16', title: 'Shut Up and Dance', artists: 'Walk the Moon', key: 'C#', mode: 'major', tempo: 128, duration: 199 },
  { id: 'demo-17', title: 'Take On Me', artists: 'a-ha', key: 'A', mode: 'major', tempo: 169, duration: 225 },
  { id: 'demo-18', title: 'Seven Nation Army', artists: 'The White Stripes', key: 'E', mode: 'minor', tempo: 124, duration: 232 },
  { id: 'demo-19', title: 'Come Together', artists: 'The Beatles', key: 'D', mode: 'minor', tempo: 82, duration: 259 },
  { id: 'demo-20', title: 'Proud Mary', artists: 'Creedence Clearwater Revival', key: 'D', mode: 'major', tempo: 121, duration: 187 },
  { id: 'demo-21', title: 'Johnny B. Goode', artists: 'Chuck Berry', key: 'A#', mode: 'major', tempo: 167, duration: 161 },
  { id: 'demo-22', title: 'Mustang Sally', artists: 'Wilson Pickett', key: 'C', mode: 'major', tempo: 98, duration: 183 },
];
