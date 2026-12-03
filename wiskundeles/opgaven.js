/* Opgaven voor Wiskundeles
   ------------------------------------------------------------
   Elke opgave is één blokje hieronder. Opgaven die je in de app zelf
   maakt (knop "Nieuwe opgave") worden op het apparaat bewaard en kun je
   met "Exporteren" als bestand delen tussen iPad en computer.

   Velden:
     boek       bijvoorbeeld 'Havo 4 deel 1'
     hoofdstuk  nummer van het hoofdstuk
     htitel     titel van het hoofdstuk
     nr         nummer van de opgave (mag ook '44a' zijn)
     titel      korte titel (mag leeg)
     vraag      de opgave; elke regel wordt een regel op het bord
     afbeelding (optioneel) pad naar een plaatje, bijvoorbeeld 'plaatjes/h2-44.jpg'
     stappen    de uitwerking; elke regel is één stap (één tik op het bord)

   Schrijfwijze in vraag en stappen:
     x^2  x^(n+1)       machten
     {3/4}              breuk (teller boven noemer)
     sqrt(2x+1)         wortel
     **vet**            vetgedrukt
     [rood]tekst[/]     kleur: rood, blauw, groen, oranje, paars
     <=  >=  !=  =>  -> worden ≤ ≥ ≠ ⇒ →
     antwoord: ...      stap in een kader (het eindantwoord)
     & ...              hoort nog bij de stap erboven (twee regels in één tik)
     grafiek: y=x^2-4x+3 ; x=-1..5 ; y=-2..6 ; punten: (1,0) (3,0)
                        een grafiek die zichzelf tekent
     getallenlijn: -3..6 ; punten: -2, 4 ; interval: -2..4
                        een getallenlijn met punten en een gekleurd stuk

   De voorbeelden hieronder zijn zelf gemaakt (geen tekst uit het boek):
   vervang ze door je eigen opgaven.
*/
window.OPGAVEN = [
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 2, htitel: 'Vergelijkingen en grafieken', nr: '44',
    titel: 'Een kwadratische vergelijking',
    vraag: 'Los algebraïsch op: x^2 - 4x + 3 = 0.\nControleer je antwoord met de grafiek van y = x^2 - 4x + 3.',
    stappen: [
      'x^2 - 4x + 3 = 0',
      'Zoek twee getallen met **product 3** en **som −4**: dat zijn [blauw]−1[/] en [blauw]−3[/].',
      '(x - 1)(x - 3) = 0',
      'x - 1 = 0  of  x - 3 = 0',
      'antwoord: x = 1  of  x = 3',
      'grafiek: y=x^2-4x+3 ; x=-1..5 ; y=-2..6 ; punten: (1,0) (3,0)',
      'De grafiek snijdt de x-as bij [rood]x = 1[/] en [rood]x = 3[/]. Klopt!'
    ]
  },
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 2, htitel: 'Vergelijkingen en grafieken', nr: '45',
    titel: 'Ongelijkheid',
    vraag: 'Los op: x^2 - 2x - 8 < 0.',
    stappen: [
      'Eerst de vergelijking: x^2 - 2x - 8 = 0',
      '(x + 2)(x - 4) = 0',
      'x = -2  of  x = 4',
      'grafiek: y=x^2-2x-8 ; x=-4..6 ; y=-10..8 ; punten: (-2,0) (4,0)',
      'De grafiek ligt **onder** de x-as tussen −2 en 4.',
      'getallenlijn: -4..6 ; punten: -2, 4 ; interval: -2..4',
      'antwoord: -2 < x < 4'
    ]
  },
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 2, htitel: 'Vergelijkingen en grafieken', nr: '46',
    titel: 'Abc-formule',
    vraag: 'Los op met de abc-formule: 2x^2 + 3x - 2 = 0.',
    stappen: [
      'a = 2,  b = 3,  c = -2',
      'D = b^2 - 4ac = 3^2 - 4 * 2 * -2 = 9 + 16 = 25',
      'x = {-b - sqrt(D)/2a}  of  x = {-b + sqrt(D)/2a}',
      'x = {-3 - 5/4}  of  x = {-3 + 5/4}',
      'antwoord: x = -2  of  x = {1/2}'
    ]
  },
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 3, htitel: 'Meetkunde', nr: '12',
    titel: 'Stelling van Pythagoras',
    vraag: 'In driehoek ABC is hoek C recht, AC = 6 en BC = 8.\nBereken AB.',
    stappen: [
      'AB^2 = AC^2 + BC^2',
      '& AB^2 = 6^2 + 8^2 = 36 + 64 = 100',
      'AB = sqrt(100)',
      'antwoord: AB = 10'
    ]
  }
];
