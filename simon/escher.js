/* Inhoud van het Escher-menu. De vlakvullingen en onmogelijke figuren zijn LOGO-programma's die Simon zelf tekent. */
const ESCHER = {
 "films": [
  {
   "yt": "4TG15bxuUBc",
   "titel": "Wie was Escher?",
   "wie": "Clipphanger",
   "duur": "1:35",
   "taal": "Nederlands",
   "tekst": "Een kort filmpje over wie Escher was en wat zijn kunst zo bijzonder maakt."
  },
  {
   "yt": "Ty1twivydVA",
   "titel": "Adventures in Perception (1971)",
   "wie": "film van Han van Gelder",
   "duur": "20 min",
   "taal": "Engels",
   "tekst": "Escher zelf aan het werk, een jaar voor zijn dood. Je ziet hoe hij een vlakvulling ontwerpt en een houtsnede maakt."
  },
  {
   "yt": "sx90YZt4X38",
   "titel": "Van Rossem vertelt: Escher in Baarn",
   "wie": "RTV Utrecht",
   "duur": "15 min",
   "taal": "Nederlands",
   "tekst": "Maarten van Rossem vertelt over het leven van Escher, die jarenlang in Baarn woonde."
  },
  {
   "yt": "ul7gtJWM2YU",
   "titel": "Escher: het oneindige zoeken",
   "wie": "Nederlands Film Festival",
   "duur": "2 min",
   "taal": "Nederlands",
   "tekst": "De trailer van de film over Escher (2018), met Eschers eigen woorden uit zijn brieven."
  }
 ],
 "vlak": [
  {
   "id": "vissen",
   "naam": "Vissen",
   "tekst": "De staart van de ene vis past precies om de kop van de volgende vis. Simon tekent steeds dezelfde vis en schuift hem op. Dat heet <b>verschuiven</b>.",
   "code": "' Vissen: een vlakvulling in de stijl van M.C. Escher.\n' De staart van de ene vis past precies om de kop van de volgende.\n' Simon tekent steeds dezelfde vis en schuift hem een stukje op.\n\nLEER vis $r, $g, $b\n  VULKLEUR $r, $g, $b\n  BEGINVORM\n    RS 95.1\n    VU 16.6\n    RS 10.5\n    VU 5.7\n    RS 21.9\n    VU 5.2\n    RS 12.9\n    VU 10.7\n    LS 22.8\n    VU 3.4\n    LS 59\n    VU 3.1\n    LS 30.5\n    VU 9.3\n    RS 11.9\n    VU 10.7\n    RS 9.2\n    VU 12.3\n    RS 18.8\n    VU 5.2\n    RS 27.4\n    VU 4.9\n    RS 19.9\n    VU 33.6\n    LS 11.2\n    VU 4.9\n    LS 17.3\n    VU 4.6\n    LS 15\n    VU 12\n    LS 152.8\n    VU 23.5\n    RS 16.8\n    VU 5.3\n    RS 48.3\n    VU 3.4\n    RS 36.7\n    VU 4.3\n    RS 23.1\n    VU 6\n    RS 14.7\n    VU 8.4\n    RS 14\n    VU 14.7\n    RS 3.5\n    VU 37.7\n    LS 17.8\n    VU 8.7\n    LS 116.7\n    VU 8.7\n    LS 17.7\n    VU 37.7\n    RS 3.5\n    VU 14.7\n    RS 14.1\n    VU 8.4\n    RS 14.8\n    VU 6\n    RS 22.7\n    VU 4.3\n    RS 36.3\n    VU 3.4\n    RS 49.1\n    VU 5.4\n    RS 16.7\n    VU 23.4\n    RS 170.7\n    VU 11.9\n    RS 15\n    VU 4.7\n    RS 21.6\n    VU 10.3\n    RS 7.5\n    VU 28.2\n    LS 20.8\n    VU 4.9\n    LS 27.3\n    VU 5.2\n    LS 15.3\n    VU 6\n    LS 7.5\n    VU 11.9\n    LS 14.1\n    VU 14.4\n    RS 27.1\n    VU 3.1\n    RS 60.3\n    VU 3.4\n    RS 22.1\n    VU 10.7\n    LS 13\n    VU 5.2\n    LS 21.7\n    VU 5.7\n    LS 10.6\n    VU 16.6\n    LS 14.1\n    VU 23.4\n    LS 16.7\n    VU 5.4\n    LS 48.7\n    VU 3.4\n    LS 36.5\n    VU 4.3\n    LS 23.1\n    VU 6\n    LS 14.6\n    VU 8.4\n    LS 14\n    VU 14.7\n    LS 3.5\n    VU 37.7\n    RS 17.8\n    VU 8.7\n    RS 116.8\n    VU 8.7\n    RS 17.5\n    VU 37.7\n    LS 3.2\n    VU 14.7\n    LS 14.2\n    VU 8.4\n    LS 14.9\n    VU 6\n    LS 22.8\n    VU 4.3\n    LS 36.2\n    VU 3.4\n    LS 49.1\n    VU 5.4\n  EINDVORM\n  PENOP\n  LS 36.6\n  VU 143.8\n  PENNEER\n  LS 45\n  VU 10.7\n  LS 67.5\n  VU 10.8\n  PENOP\n  LS 18\n  VU 69.1\n  PENNEER\n  LS 155.3\n  VU 13.4\n  PENOP\n  RS 143.3\n  VU 17.9\n  PENNEER\n  LS 147.6\n  VU 11.7\n  PENOP\n  RS 47.1\n  VU 87.4\n  PENNEER\n  LS 169.2\n  VU 13.5\n  PENOP\n  LS 110\n  VU 50.4\n  PENNEER\n  RS 132.1\n  VU 21.3\n  PENOP\n  LS 69.8\n  VU 44.9\n  PENNEER\n  RS 152\n  VU 21.2\n  PENOP\n  LS 36.8\n  VU 134.4\n  PENNEER\n  PENDIKTE 7\n  VU 0.1\n  PENDIKTE 2\nEIND\n\nPENKLEUR 40, 40, 40\nPENDIKTE 2\n$j = 0\nHERHAAL 4\n  $i = 0\n  HERHAAL 4\n    ZETTURTLE -240 + 120*$i, -160 + 80*$j, 0\n    $k = ($i + $j) % 2\n    ALS $k = 0\n      vis 232, 163, 61\n    EINDALS\n    ALS $k = 1\n      vis 63, 110, 154\n    EINDALS\n    $i = $i + 1\n  DOE\n  $j = $j + 1\nDOE\nTURTLEUIT"
  },
  {
   "id": "vogels",
   "naam": "Vogels",
   "tekst": "De vleugel van de ene vogel past in de buik van de vogel erboven. Escher maakte veel vlakvullingen met vogels, zoals in <i>Dag en nacht</i>.",
   "code": "' Vogels: een vlakvulling in de stijl van M.C. Escher.\n' De vleugel van de ene vogel past in de buik van de vogel erboven.\n' Simon tekent steeds dezelfde vogel en schuift hem een stukje op.\n\nLEER vogel $r, $g, $b\n  VULKLEUR $r, $g, $b\n  BEGINVORM\n    RS 9.6\n    VU 19.6\n    RS 25.7\n    VU 8.2\n    RS 66.1\n    VU 9.8\n    RS 17\n    VU 25.4\n    LS 12\n    VU 11.8\n    RS 64.8\n    VU 4.7\n    RS 38.6\n    VU 14.9\n    RS 4.8\n    VU 19.7\n    LS 13.6\n    VU 9.5\n    LS 135\n    VU 12.9\n    LS 8.1\n    VU 42.8\n    RS 11.1\n    VU 10.7\n    RS 10.7\n    VU 12.2\n    LS 67.6\n    VU 26.3\n    RS 7.8\n    VU 13.1\n    RS 29.8\n    VU 9.9\n    RS 16.8\n    VU 9.5\n    LS 21.7\n    VU 5.3\n    LS 98.8\n    VU 6.7\n    LS 15.2\n    VU 11\n    RS 15.8\n    VU 10.3\n    RS 35.5\n    VU 11.7\n    RS 11.8\n    VU 23\n    LS 94.1\n    VU 12.1\n    LS 10.7\n    VU 10.8\n    LS 11.2\n    VU 42.8\n    RS 8\n    VU 12.9\n    RS 135.3\n    VU 9.5\n    RS 13.3\n    VU 19.8\n    LS 4.6\n    VU 14.8\n    LS 38.8\n    VU 4.7\n    LS 64.4\n    VU 11.8\n    RS 11.7\n    VU 25.4\n    LS 17.2\n    VU 9.8\n    LS 65.8\n    VU 8.2\n    LS 25.8\n    VU 19.6\n    LS 15.7\n    VU 23\n    LS 11.7\n    VU 11.7\n    LS 35.7\n    VU 10.3\n    LS 15.6\n    VU 11\n    RS 15\n    VU 6.7\n    RS 98.9\n    VU 5.3\n    RS 21.6\n    VU 9.5\n    LS 16.9\n    VU 9.9\n    LS 29.6\n    VU 13.1\n  EINDVORM\n  PENOP\n  LS 173.7\n  VU 87.2\n  PENNEER\n  LS 87.5\n  VU 25.1\n  PENOP\n  LS 134.4\n  VU 118.4\n  PENNEER\n  RS 49.5\n  VU 28.9\n  PENOP\n  LS 170.7\n  VU 108.2\n  PENNEER\n  PENDIKTE 7\n  VU 0.1\n  PENDIKTE 2\nEIND\n\nPENKLEUR 40, 40, 40\nPENDIKTE 2\n$j = 0\nHERHAAL 3\n  $i = 0\n  HERHAAL 4\n    ZETTURTLE -200 + 100*$i, -150 + 100*$j, 0\n    $k = ($i + $j) % 2\n    ALS $k = 0\n      vogel 123, 158, 90\n    EINDALS\n    ALS $k = 1\n      vogel 233, 224, 200\n    EINDALS\n    $i = $i + 1\n  DOE\n  $j = $j + 1\nDOE\nTURTLEUIT"
  },
  {
   "id": "hagedissen",
   "naam": "Hagedissen",
   "tekst": "Een zeshoek waarvan de overstaande zijden precies even krom zijn. Zo passen kop, staart en poten van de hagedissen in elkaar.",
   "code": "' Hagedissen: een vlakvulling in de stijl van M.C. Escher.\n' Een zeshoek waarvan de overstaande zijden precies even krom zijn.\n' Zo passen kop, staart en poten precies in elkaar.\n\nLEER hagedis $r, $g, $b\n  VULKLEUR $r, $g, $b\n  BEGINVORM\n    RS 8.1\n    VU 7.1\n    RS 26.2\n    VU 18.5\n    LS 36.6\n    VU 6\n    LS 30.3\n    VU 2.7\n    LS 29.8\n    VU 2.6\n    LS 32.8\n    VU 3.8\n    LS 12.3\n    VU 15.1\n    RS 12.4\n    VU 5.7\n    RS 24.5\n    VU 4.8\n    RS 33.6\n    VU 15\n    LS 71.6\n    VU 3.9\n    RS 67.5\n    VU 1.7\n    RS 33.5\n    VU 18.2\n    RS 34.4\n    VU 8\n    LS 83.8\n    VU 4.6\n    LS 27\n    VU 2.7\n    LS 46.4\n    VU 2.4\n    LS 46.6\n    VU 23.5\n    RS 23.2\n    VU 2.7\n    RS 27.5\n    VU 6\n    LS 33.5\n    VU 3.5\n    LS 8.8\n    VU 11.9\n    LS 37.8\n    VU 8.1\n    RS 84.5\n    VU 4.7\n    RS 26.3\n    VU 2.6\n    RS 46.2\n    VU 2.4\n    RS 49.4\n    VU 23.4\n    LS 36.4\n    VU 2.3\n    LS 56.1\n    VU 4\n    RS 38.2\n    VU 2.3\n    RS 31.6\n    VU 4\n    RS 10\n    VU 14.7\n    RS 25.2\n    VU 2.7\n    RS 21.2\n    VU 5.4\n    LS 91\n    VU 4.7\n    LS 27.1\n    VU 2.7\n    LS 47.7\n    VU 2.3\n    LS 47.8\n    VU 23.4\n    RS 19.6\n    VU 2.7\n    RS 28.3\n    VU 5.2\n    LS 34.8\n    VU 7.6\n    LS 8.1\n    VU 7.6\n    LS 31.5\n    VU 8.1\n    RS 75.1\n    VU 1.9\n    RS 25.1\n    VU 5.4\n    RS 57.4\n    VU 2.4\n    RS 48.8\n    VU 23.4\n    LS 31.2\n    VU 3.5\n    LS 58.9\n    VU 1.8\n    LS 55.4\n    VU 10.8\n    RS 9.2\n    VU 12.3\n    RS 14\n    VU 4.3\n    RS 20.1\n    VU 5.2\n    RS 19.8\n    VU 8.8\n    RS 6.8\n    VU 21.6\n    LS 10\n    VU 4.6\n    LS 143.8\n    VU 4.5\n    LS 10.2\n    VU 29.2\n    RS 27.6\n    VU 3.4\n    RS 45.5\n    VU 2.3\n    RS 25\n    VU 3.7\n    LS 75.5\n    VU 15\n    LS 25.6\n    VU 2.6\n    LS 23.7\n    VU 4.8\n    LS 19.5\n    VU 18.2\n    RS 10.5\n    VU 3.8\n    RS 33\n    VU 2.6\n    RS 29.2\n    VU 2.7\n    RS 31\n    VU 6\n    RS 36.2\n    VU 18.5\n    LS 19.4\n    VU 4.6\n    LS 17.9\n    VU 2.6\n    LS 72.8\n    VU 3\n    RS 59\n    VU 2.3\n    RS 18.5\n    VU 18.9\n    LS 7.9\n    VU 4.6\n    LS 42.7\n    VU 2.4\n    LS 47.1\n    VU 2.6\n    LS 26\n    VU 4.7\n    LS 88.7\n    VU 5.5\n    RS 24.8\n    VU 5.9\n    RS 17.2\n    VU 11.8\n    RS 36.6\n    VU 5.2\n    LS 27.2\n    VU 2.7\n    LS 21.9\n    VU 18.9\n    RS 7.3\n    VU 4.5\n    RS 42.2\n    VU 2.4\n    RS 47.2\n    VU 2.7\n    RS 27.2\n    VU 4.7\n    RS 91.6\n    VU 5.4\n    LS 21.5\n    VU 2.8\n    LS 23.2\n    VU 9.4\n    LS 8.8\n    VU 9.3\n    LS 34.7\n    VU 2.2\n    LS 38.1\n    VU 4.1\n    RS 56.7\n    VU 2.3\n    RS 35.6\n    VU 23.4\n    LS 49.8\n    VU 2.4\n    LS 46.4\n    VU 2.6\n    LS 26\n    VU 4.7\n    LS 84.3\n    VU 8.1\n    RS 37.9\n    VU 11.9\n    RS 9.2\n    VU 3.5\n    RS 33.1\n    VU 5.9\n    LS 27.6\n    VU 2.8\n    LS 23.2\n    VU 23.5\n    RS 47.5\n    VU 2.4\n    RS 45\n    VU 2.6\n    RS 27.1\n    VU 4.7\n    RS 84.1\n    VU 8\n    LS 34.2\n    VU 18.2\n    LS 34.8\n    VU 1.7\n    LS 66.8\n    VU 3.9\n    LS 32.8\n    VU 3.7\n    LS 25.4\n    VU 2.3\n    LS 45.4\n    VU 3.4\n    LS 26.9\n    VU 29.2\n    RS 10.1\n    VU 4.5\n    RS 144.4\n    VU 4.6\n    RS 9.4\n    VU 21.7\n    LS 6.5\n    VU 8.7\n    LS 20\n    VU 5.2\n    LS 20\n    VU 4.4\n    LS 14.2\n    VU 12.2\n  EINDVORM\n  PENOP\n  LS 74.9\n  VU 15.1\n  PENNEER\n  LS 65\n  VU 36.2\n  RS 9.1\n  VU 40.1\n  LS 18.7\n  VU 29.1\n  PENOP\n  LS 175.4\n  VU 125.3\n  PENNEER\n  PENDIKTE 7\n  VU 0.1\n  PENDIKTE 2\n  PENOP\n  LS 104.4\n  VU 7.2\n  PENNEER\n  PENDIKTE 7\n  VU 0.1\n  PENDIKTE 2\nEIND\n\nPENKLEUR 40, 40, 40\nPENDIKTE 2\n$j = 0\nHERHAAL 4\n  $i = 0\n  HERHAAL 5\n    ZETTURTLE -120 + 90*$i, -150 + 80*$j + 40*($i % 2), 0\n    $k = ($i + 2*$j + int($i/2)) % 3\n    ALS $k = 0\n      hagedis 110, 139, 78\n    EINDALS\n    ALS $k = 1\n      hagedis 201, 120, 62\n    EINDALS\n    ALS $k = 2\n      hagedis 227, 197, 106\n    EINDALS\n    $i = $i + 1\n  DOE\n  $j = $j + 1\nDOE\nTURTLEUIT"
  },
  {
   "id": "schildpadden",
   "naam": "Schildpadden",
   "tekst": "Simon en zijn familie! Ook dit is een zeshoek met kromme zijden. Op het schild staat nog een zeshoek.",
   "code": "' Schildpadden: Simon en zijn familie, in de stijl van M.C. Escher.\n' Een zeshoek waarvan de overstaande zijden precies even krom zijn.\n\nLEER schildpad $r, $g, $b\n  VULKLEUR $r, $g, $b\n  BEGINVORM\n    RS 13.3\n    VU 7.8\n    RS 20.2\n    VU 14.9\n    LS 35.1\n    VU 4.8\n    LS 30.5\n    VU 2.2\n    LS 32.2\n    VU 2.1\n    LS 31.8\n    VU 3.2\n    LS 9.3\n    VU 15.8\n    RS 19.1\n    VU 4.6\n    RS 27.3\n    VU 2.8\n    RS 22.1\n    VU 19\n    LS 76.4\n    VU 3\n    RS 77.9\n    VU 1.5\n    RS 27.3\n    VU 16.9\n    LS 51.9\n    VU 5.6\n    LS 32.8\n    VU 2.8\n    LS 33.1\n    VU 2.4\n    LS 50.2\n    VU 18\n    RS 35\n    VU 1.5\n    RS 68.6\n    VU 2.8\n    LS 55.7\n    VU 1.5\n    LS 40.9\n    VU 12.6\n    RS 9.8\n    VU 3.4\n    RS 27.3\n    VU 2.7\n    RS 33.2\n    VU 4.8\n    RS 46.7\n    VU 2.1\n    RS 52.1\n    VU 16.8\n    LS 41.7\n    VU 1.4\n    LS 66\n    VU 2.9\n    RS 60.8\n    VU 1.5\n    RS 38.7\n    VU 17\n    LS 40.4\n    VU 2.8\n    LS 33.6\n    VU 5.6\n    LS 43.9\n    VU 2.4\n    LS 42.4\n    VU 3.7\n    LS 9.6\n    VU 14.4\n    RS 53\n    VU 2.2\n    RS 46.1\n    VU 6.7\n    LS 64.1\n    VU 25\n    RS 13.9\n    VU 10\n    RS 31.5\n    VU 6.2\n    RS 18.8\n    VU 9.1\n    LS 144.8\n    VU 12.2\n    RS 29.2\n    VU 1.8\n    RS 29.2\n    VU 4.2\n    LS 51.6\n    VU 19\n    LS 22.4\n    VU 2.8\n    LS 26.6\n    VU 4.6\n    LS 19.6\n    VU 15.8\n    RS 9.3\n    VU 3.2\n    RS 32.5\n    VU 2.2\n    RS 31.8\n    VU 2.1\n    RS 30.5\n    VU 4.8\n    RS 34.8\n    VU 14.9\n    LS 20.1\n    VU 7.8\n    LS 92.3\n    VU 6.7\n    LS 45.8\n    VU 2.2\n    LS 51.4\n    VU 18\n    RS 49.9\n    VU 2.5\n    RS 33.3\n    VU 2.7\n    RS 32.5\n    VU 5.6\n    RS 52.3\n    VU 17\n    LS 40.2\n    VU 1.5\n    LS 58.5\n    VU 2.9\n    RS 65.6\n    VU 1.4\n    RS 43.4\n    VU 13.5\n    LS 10.4\n    VU 3.3\n    LS 42.4\n    VU 2.1\n    LS 48.3\n    VU 4.9\n    LS 32.8\n    VU 2.6\n    LS 35.2\n    VU 16\n    RS 39.3\n    VU 1.5\n    RS 55.5\n    VU 2.8\n    LS 68.3\n    VU 1.5\n    LS 35.7\n    VU 18\n    RS 50\n    VU 2.5\n    RS 33.4\n    VU 2.7\n    RS 32.4\n    VU 5.6\n    RS 52.2\n    VU 17\n    LS 29.4\n    VU 1.5\n    LS 61\n    VU 1\n    LS 23.4\n    VU 2\n    LS 38.7\n    VU 2.5\n    LS 23.1\n    VU 3.4\n    LS 39.7\n    VU 12.2\n    RS 141.8\n    VU 12.5\n    LS 32.1\n    VU 5.5\n    LS 22.4\n    VU 13.2\n  EINDVORM\n  PENOP\n  LS 91.2\n  VU 22.8\n  PENNEER\n  RS 13.7\n  VU 28.8\n  LS 56.2\n  VU 36\n  LS 56.4\n  VU 28.9\n  LS 67.4\n  VU 28.8\n  LS 56.3\n  VU 36\n  LS 56.2\n  VU 28.8\n  PENOP\n  LS 123.7\n  VU 20\n  PENNEER\n  RS 51.3\n  VU 12.8\n  LS 51.4\n  VU 16\n  LS 51.3\n  VU 12.8\n  LS 77.4\n  VU 12.8\n  LS 51.3\n  VU 16\n  LS 51.3\n  VU 12.8\n  PENOP\n  LS 77.4\n  VU 12.8\n  PENNEER\n  RS 79.3\n  VU 18.4\n  PENOP\n  LS 157.1\n  VU 31.3\n  PENNEER\n  RS 86.9\n  VU 16.1\n  PENOP\n  LS 150.4\n  VU 24\n  PENNEER\n  RS 90\n  VU 16\n  PENOP\n  LS 157.4\n  VU 26\n  PENNEER\n  RS 97.2\n  VU 16.1\n  PENOP\n  LS 150\n  VU 27.8\n  PENNEER\n  RS 79.7\n  VU 18.4\n  PENOP\n  LS 148.9\n  VU 24.3\n  PENNEER\n  RS 99.4\n  VU 20\n  PENOP\n  LS 36.3\n  VU 37.2\n  PENNEER\n  PENDIKTE 7\n  VU 0.1\n  PENDIKTE 2\nEIND\n\nPENKLEUR 40, 40, 40\nPENDIKTE 2\n$j = 0\nHERHAAL 4\n  $i = 0\n  HERHAAL 5\n    ZETTURTLE -120 + 90*$i, -150 + 80*$j + 40*($i % 2), 0\n    $k = ($i + 2*$j + int($i/2)) % 3\n    ALS $k = 0\n      schildpad 127, 160, 90\n    EINDALS\n    ALS $k = 1\n      schildpad 201, 162, 74\n    EINDALS\n    ALS $k = 2\n      schildpad 94, 140, 122\n    EINDALS\n    $i = $i + 1\n  DOE\n  $j = $j + 1\nDOE\nTURTLEUIT"
  },
  {
   "id": "katten",
   "naam": "Katten",
   "tekst": "De oren van de ene kat passen in de kin van de kat erboven. Met drie kleuren raken twee katten met dezelfde kleur elkaar nooit.",
   "code": "' Katten: een vlakvulling in de stijl van M.C. Escher.\n' De oren van de ene kat passen in de kin van de kat erboven.\n\nLEER kat $r, $g, $b\n  VULKLEUR $r, $g, $b\n  BEGINVORM\n    RS 82.8\n    VU 7.5\n    LS 42.9\n    VU 4\n    LS 29.1\n    VU 27.6\n    RS 19.2\n    VU 5.6\n    RS 86.2\n    VU 4.7\n    RS 25.3\n    VU 25.4\n    LS 28.7\n    VU 9.4\n    LS 20.2\n    VU 8.3\n    LS 5.2\n    VU 8.4\n    LS 20.1\n    VU 9.4\n    LS 28.9\n    VU 25.4\n    RS 25.1\n    VU 4.7\n    RS 86.7\n    VU 5.6\n    RS 18.9\n    VU 27.6\n    LS 28.8\n    VU 4\n    LS 42.9\n    VU 7.5\n    LS 133.9\n    VU 12.1\n    RS 25.8\n    VU 4.3\n    RS 35.6\n    VU 5\n    RS 13.4\n    VU 12.9\n    LS 19\n    VU 5.7\n    LS 32.5\n    VU 6\n    LS 15.9\n    VU 14.1\n    RS 12.3\n    VU 6.1\n    RS 26.8\n    VU 5.6\n    RS 15.9\n    VU 16.1\n    LS 23.7\n    VU 3.9\n    LS 17.1\n    VU 8.4\n    LS 67.9\n    VU 7.5\n    RS 42.8\n    VU 4\n    RS 29.2\n    VU 27.6\n    LS 19.2\n    VU 5.6\n    LS 86.3\n    VU 4.7\n    LS 25.2\n    VU 25.4\n    RS 28.8\n    VU 9.4\n    RS 20.1\n    VU 8.3\n    RS 5.1\n    VU 8.3\n    RS 20.1\n    VU 9.5\n    RS 29\n    VU 25.3\n    LS 24.7\n    VU 4.8\n    LS 87.4\n    VU 5.6\n    LS 18.6\n    VU 27.6\n    RS 28.9\n    VU 4\n    RS 42.8\n    VU 7.5\n    LS 97.4\n    VU 8.4\n    RS 16.8\n    VU 3.9\n    RS 23.9\n    VU 16.1\n    LS 15.9\n    VU 5.6\n    LS 26.8\n    VU 6.1\n    LS 12.3\n    VU 14.1\n    RS 15.8\n    VU 6\n    RS 32.8\n    VU 5.7\n    RS 18.7\n    VU 12.9\n    LS 12.9\n    VU 5\n    LS 36.1\n    VU 4.3\n  EINDVORM\n  PENOP\n  LS 104.2\n  VU 62\n  PENNEER\n  RS 69.6\n  VU 8.5\n  LS 89.8\n  VU 8.5\n  PENOP\n  LS 179.8\n  VU 8.5\n  PENNEER\n  LS 45\n  VU 6\n  PENOP\n  RS 128.6\n  VU 12.8\n  PENNEER\n  LS 24.5\n  VU 24.7\n  PENOP\n  LS 171.4\n  VU 26\n  PENNEER\n  RS 152.2\n  VU 22.1\n  PENOP\n  RS 177\n  VU 42.4\n  PENNEER\n  LS 6\n  VU 24.7\n  PENOP\n  RS 171.4\n  VU 26\n  PENNEER\n  LS 152.2\n  VU 22.1\n  PENOP\n  LS 165.2\n  VU 38.3\n  PENNEER\n  LS 162.9\n  VU 5.1\n  LS 74.4\n  VU 5\n  PENOP\n  LS 104.9\n  VU 27.8\n  PENNEER\n  PENDIKTE 7\n  VU 0.1\n  PENDIKTE 2\n  PENOP\n  RS 142.4\n  VU 36.1\n  PENNEER\n  PENDIKTE 7\n  VU 0.1\n  PENDIKTE 2\nEIND\n\nPENKLEUR 40, 40, 40\nPENDIKTE 2\n$j = 0\nHERHAAL 4\n  $i = 0\n  HERHAAL 4\n    ZETTURTLE -220 + 110*$i, -180 + 90*$j, 0\n    $k = ($i + $j) % 3\n    ALS $k = 0\n      kat 227, 155, 79\n    EINDALS\n    ALS $k = 1\n      kat 154, 154, 154\n    EINDALS\n    ALS $k = 2\n      kat 241, 230, 204\n    EINDALS\n    $i = $i + 1\n  DOE\n  $j = $j + 1\nDOE\nTURTLEUIT"
  }
 ],
 "onmogelijk": [
  {
   "id": "penrose",
   "naam": "De driehoek van Penrose",
   "tekst": "Elke hoek ziet er goed uit, maar de driehoek als geheel kan niet bestaan. Escher gebruikte dit idee in zijn prent <i>Waterval</i>.",
   "code": "' De driehoek van Penrose: een onmogelijke figuur.\n' Elke hoek klopt, maar de driehoek als geheel kan niet bestaan.\n' Simon tekent drie balken. Met LOOPNAAR loopt hij van punt naar punt.\n\nPENKLEUR ZWART\nPENDIKTE 2\n' de lichte balk\nVULKLEUR WIT\nPENOP\nLOOPNAAR -26.2, 147.4\nPENNEER\nBEGINVORM\n  LOOPNAAR 88.8, -57.3\n  LOOPNAAR -39.1, -57.4\n  LOOPNAAR -63.6, -101.2\n  LOOPNAAR 162.8, -101.3\n  LOOPNAAR 24.7, 147.6\nEINDVORM\n\n' de grijze balk\nVULKLEUR GRIJS\nPENOP\nLOOPNAAR -26.2, 147.5\nPENNEER\nBEGINVORM\n  LOOPNAAR -162.9, -101.2\n  LOOPNAAR -137.8, -146.3\n  LOOPNAAR -24.5, 59.1\n  LOOPNAAR 38.8, -57.4\n  LOOPNAAR 88.9, -57.4\nEINDVORM\n\n' de donkere balk\nVULKLEUR 60, 60, 60\nPENOP\nLOOPNAAR -24.4, 59.1\nPENNEER\nBEGINVORM\n  LOOPNAAR 0.6, 13.1\n  LOOPNAAR -63.7, -101.3\n  LOOPNAAR 162.9, -101.4\n  LOOPNAAR 139, -147.6\n  LOOPNAAR -137.8, -146.3\nEINDVORM\nTURTLEUIT"
  },
  {
   "id": "trap",
   "naam": "De trap van Penrose",
   "tekst": "Loop je de trap rond, dan ga je steeds omhoog en kom je toch weer uit waar je begon. Escher tekende dit in <i>Klimmen en dalen</i>.",
   "code": "' De trap van Penrose: een onmogelijke trap.\n' Loop je de trap rond, dan ga je steeds omhoog\n' en kom je toch weer uit waar je begon.\n' Escher gebruikte dit idee in zijn prent Klimmen en dalen (1960).\n\nPENKLEUR ZWART\nPENDIKTE 1.5\nLEER trede $x, $y\n  PENOP\n  ZETTURTLE $x, $y, 0\n  PENNEER\n  VULKLEUR WIT\n  BEGINVORM\n    LOOPNAAR $x + 40.7, $y - 19.8\n    LOOPNAAR $x, $y - 39.6\n    LOOPNAAR $x - 40.7, $y - 19.8\n  EINDVORM\nEIND\n\ntrede 61.1, 137\ntrede 20.4, 126\ntrede -20.4, 115\ntrede -61.1, 104\ntrede -101.8, 93\ntrede -142.5, 82\nVULKLEUR GRIJS\nPENOP\nLOOPNAAR 101.8, 117.2\nPENNEER\nBEGINVORM\n  LOOPNAAR 61.1, 97.4\n  LOOPNAAR 61.1, 106.2\n  LOOPNAAR 20.4, 86.4\n  LOOPNAAR 20.4, 95.2\n  LOOPNAAR -20.4, 75.4\n  LOOPNAAR -20.4, 84.2\n  LOOPNAAR -61.1, 64.4\n  LOOPNAAR -61.1, 73.2\n  LOOPNAAR -101.8, 53.4\n  LOOPNAAR -101.8, -31.4\n  LOOPNAAR 101.8, -31.4\nEINDVORM\ntrede 101.8, 109.5\nVULKLEUR GRIJS\nPENOP\nLOOPNAAR 142.5, 89.7\nPENNEER\nBEGINVORM\n  LOOPNAAR 142.5, 82\n  LOOPNAAR 101.8, 62.2\n  LOOPNAAR 101.8, 69.9\nEINDVORM\nVULKLEUR 220, 220, 220\nPENOP\nLOOPNAAR 142.5, 42.4\nPENNEER\nBEGINVORM\n  LOOPNAAR 101.8, 62.2\n  LOOPNAAR 101.8, 69.9\n  LOOPNAAR 61.1, 89.7\n  LOOPNAAR 61.1, -19.2\n  LOOPNAAR 142.5, -19.2\nEINDVORM\ntrede -101.8, 71\ntrede -61.1, 60\ntrede -20.4, 49\ntrede 20.4, 38\ntrede 61.1, 27\ntrede 101.8, 54.5\ntrede 142.5, 82\nVULKLEUR GRIJS\nPENOP\nLOOPNAAR 183.2, 62.2\nPENNEER\nBEGINVORM\n  LOOPNAAR 142.5, 42.4\n  LOOPNAAR 142.5, 34.7\n  LOOPNAAR 101.8, 14.9\n  LOOPNAAR 101.8, 7.2\n  LOOPNAAR 61.1, -12.7\n  LOOPNAAR 61.1, -137\n  LOOPNAAR 183.2, -77.6\nEINDVORM\nVULKLEUR 220, 220, 220\nPENOP\nLOOPNAAR -183.2, -18.2\nPENNEER\nBEGINVORM\n  LOOPNAAR -183.2, 62.2\n  LOOPNAAR -142.5, 42.4\n  LOOPNAAR -142.5, 51.2\n  LOOPNAAR -101.8, 31.4\n  LOOPNAAR -101.8, 40.2\n  LOOPNAAR -61.1, 20.4\n  LOOPNAAR -61.1, 29.2\n  LOOPNAAR -20.4, 9.4\n  LOOPNAAR -20.4, 18.2\n  LOOPNAAR 20.4, -1.7\n  LOOPNAAR 20.4, 7.2\n  LOOPNAAR 61.1, -12.7\n  LOOPNAAR 61.1, -137\nEINDVORM\nTURTLEUIT"
  },
  {
   "id": "drietand",
   "naam": "De onmogelijke drietand",
   "tekst": "Links zie je drie ronde staven, rechts maar twee vierkante. Waar blijft de middelste?",
   "code": "' De onmogelijke drietand.\n' Links zie je drie ronde staven, rechts maar twee vierkante.\n' Waar gaat de middelste staaf heen?\n\nPENKLEUR ZWART\nPENDIKTE 2\nLEER ellips $x, $y\n  PENOP\n  ZETTURTLE $x + 7, $y, 0\n  PENNEER\n  $a = 0\n  HERHAAL 36\n    $a = $a + 10\n    LOOPNAAR $x + 7*cos(rad($a)), $y + 12*sin(rad($a))\n  DOE\nEIND\n\nellips -160, 48\nellips -160, 0\nellips -160, -48\n' de buitenste lijnen lopen door tot het eind\nPENOP\nLOOPNAAR -160, 60\nPENNEER\nLOOPNAAR 120, 60\nLOOPNAAR 150, 80\nLOOPNAAR 70, 80\nLOOPNAAR 40, 60\nPENOP\nLOOPNAAR -160, -60\nPENNEER\nLOOPNAAR 120, -60\nLOOPNAAR 120, 60\nPENOP\nLOOPNAAR 120, -60\nPENNEER\nLOOPNAAR 150, -40\nLOOPNAAR 150, 80\n' de binnenste lijnen\nPENOP\nLOOPNAAR -160, 36\nPENNEER\nLOOPNAAR 40, 36\nLOOPNAAR 40, -36\nLOOPNAAR -160, -36\nPENOP\nLOOPNAAR 40, 36\nPENNEER\nLOOPNAAR 70, 54\nLOOPNAAR 70, 80\n' de middelste staaf: waar blijft hij?\nPENOP\nLOOPNAAR -160, 12\nPENNEER\nLOOPNAAR 20, 12\nPENOP\nLOOPNAAR -160, -12\nPENNEER\nLOOPNAAR 20, -12\nTURTLEUIT"
  }
 ],
 "prenten": [
  {
   "naam": "Dag en nacht",
   "jaar": "1938",
   "soort": "houtsnede",
   "icoon": "&#128038;",
   "tekst": "Witte vogels vliegen naar de nacht, zwarte vogels naar de dag. Daartussen worden akkers langzaam vogels.",
   "url": "https://mcescher.com/gallery/switzerland-belgium/"
  },
  {
   "naam": "Hand met spiegelende bol",
   "jaar": "1935",
   "soort": "litho",
   "icoon": "&#128302;",
   "tekst": "Escher tekent zichzelf, gespiegeld in een glazen bol die hij in zijn hand houdt.",
   "url": "https://mcescher.com/gallery/lithograph/"
  },
  {
   "naam": "Tekenen",
   "jaar": "1948",
   "soort": "litho",
   "icoon": "&#9997;",
   "tekst": "Twee handen die elkaar tekenen. Welke hand was er het eerst?",
   "url": "https://mcescher.com/gallery/lithograph/"
  },
  {
   "naam": "Relativiteit",
   "jaar": "1953",
   "soort": "litho",
   "icoon": "&#129692;",
   "tekst": "Een gebouw met trappen in drie richtingen. Wat voor de een de vloer is, is voor de ander de muur.",
   "url": "https://mcescher.com/gallery/lithograph/"
  },
  {
   "naam": "Belvédère",
   "jaar": "1958",
   "soort": "litho",
   "icoon": "&#127984;",
   "tekst": "Een torentje waarvan de pilaren voor en achter tegelijk staan. Een onmogelijk gebouw.",
   "url": "https://mcescher.com/gallery/lithograph/"
  },
  {
   "naam": "Klimmen en dalen",
   "jaar": "1960",
   "soort": "litho",
   "icoon": "&#128694;",
   "tekst": "Monniken lopen eindeloos rond over de trap van Penrose.",
   "url": "https://mcescher.com/gallery/lithograph/"
  },
  {
   "naam": "Waterval",
   "jaar": "1961",
   "soort": "litho",
   "icoon": "&#127754;",
   "tekst": "Water stroomt omlaag en komt toch weer boven uit. Gebouwd met driehoeken van Penrose.",
   "url": "https://mcescher.com/gallery/lithograph/"
  }
 ]
};
