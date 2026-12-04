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
                        extra: ; nulpunten  ; snijpunten  ; toppen  ; raaklijn: 3
     getallenlijn: -3..6 ; punten: -2, 4 ; interval: -2..4
                        een getallenlijn met punten en een gekleurd stuk
     driehoek: ABC ; AC=6, BC=8, AB=? ; recht: C ; hoek: A=? ; licht: AB
                        een driehoek die zichzelf tekent: letters, zijden, rechte hoek,
                        hoeken en een zijde (of hoek) die oplicht.
                        Met punten kan ook: driehoek: A(0,0) B(6,0) C(2,4)
     hoek: 135          een hoek die openklapt, de graden tellen mee
     eenheidscirkel: 30 de eenheidscirkel met cos en sin bij 30 graden
     eenheidscirkel: rond   het punt blijft rondlopen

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
      'driehoek: ABC ; AC=6, BC=8, AB=? ; recht: C ; licht: AB',
      'AB^2 = AC^2 + BC^2',
      '& AB^2 = 6^2 + 8^2 = 36 + 64 = 100',
      'AB = sqrt(100)',
      'antwoord: AB = 10'
    ]
  },
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 3, htitel: 'Meetkunde', nr: '13',
    titel: 'Hoeken',
    vraag: 'Een hoek is 135°. Is dat een scherpe, een rechte of een stompe hoek?',
    stappen: [
      'hoek: 135',
      '135° = 90° + 45°: een rechte hoek en nog een halve rechte hoek.',
      'antwoord: een stompe hoek (tussen 90° en 180°)'
    ]
  },
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 2, htitel: 'Vergelijkingen en grafieken', nr: '47',
    titel: 'Snijpunten en raaklijn',
    vraag: 'Gegeven zijn f(x) = x^2 - 2x - 3 en g(x) = x + 1.\na. Bereken de snijpunten van de grafieken van f en g.\nb. Geef de vergelijking van de raaklijn aan de grafiek van f in x = 3.',
    stappen: [
      'grafiek: y=x^2-2x-3 ; y=x+1 ; x=-3..6 ; y=-5..10 ; snijpunten ; toppen',
      'a.  x^2 - 2x - 3 = x + 1',
      'x^2 - 3x - 4 = 0',
      '(x + 1)(x - 4) = 0  =>  x = -1  of  x = 4',
      'antwoord: de snijpunten zijn (-1, 0) en (4, 5)',
      'b.  f\'(x) = 2x - 2, dus f\'(3) = 4 en f(3) = 0',
      'grafiek: y=x^2-2x-3 ; x=-2..5 ; y=-5..8 ; raaklijn: 3',
      'antwoord: y = 4x - 12'
    ]
  },
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 4, htitel: 'Goniometrie', nr: '20',
    titel: 'De eenheidscirkel',
    vraag: 'Lees sin 30° en cos 30° af in de eenheidscirkel.',
    stappen: [
      'eenheidscirkel: 30',
      'De x-coördinaat van het punt is [blauw]cos 30°[/], de y-coördinaat is [rood]sin 30°[/].',
      'antwoord: cos 30° = {1/2}sqrt(3) ≈ 0,87  en  sin 30° = {1/2}',
      'Zo loopt het punt de hele cirkel rond:',
      'eenheidscirkel: rond'
    ]
  },
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 5, htitel: 'Cosinusregel', nr: '1',
    titel: 'BC berekenen via hoek D',
    vraag: 'In driehoek ABC ligt D op AB, met AC = 5, CD = 6, AD = 4 en DB = 3.\nBereken BC. Rond af op één decimaal.\ndriehoek: A(0,0) B(7,0) C(0.625,4.961) ; punt: D(4,0) ; lijn: CD ; AC=5, CD=6, AD=4, DB=3',
    stappen: [
      'Eerst hoek ADC, in driehoek ACD (cosinusregel).',
      'driehoek: A(0,0) B(7,0) C(0.625,4.961) ; punt: D(4,0) ; lijn: CD ; AC=5, CD=6, AD=4, DB=3 ; licht: AC CD AD ; hoek: ADC=?',
      'AC^2 = AD^2 + CD^2 - 2 * AD * CD * cos ∠ADC',
      '& 5^2 = 4^2 + 6^2 - 2 * 4 * 6 * cos ∠ADC',
      '25 = 52 - 48 cos ∠ADC  =>  cos ∠ADC = {27/48} = {9/16}',
      '∠BDC = 180° - ∠ADC, dus cos ∠BDC = -{9/16}',
      '& (∠ADC ≈ 55,8° en ∠BDC ≈ 124,2°)',
      'Nu BC, in driehoek BCD.',
      'driehoek: A(0,0) B(7,0) C(0.625,4.961) ; punt: D(4,0) ; lijn: CD ; AC=5, CD=6, AD=4, DB=3 ; licht: CD DB ; hoek: BDC=124,2° ; BC=?',
      'BC^2 = CD^2 + DB^2 - 2 * CD * DB * cos ∠BDC',
      '& BC^2 = 6^2 + 3^2 - 2 * 6 * 3 * (-{9/16}) = 45 + 20,25 = 65,25',
      'antwoord: BC = sqrt(65,25) ≈ 8,1'
    ]
  },
  {
    boek: 'Voorbeeld (Getal & Ruimte)', hoofdstuk: 5, htitel: 'Cosinusregel', nr: '2',
    titel: 'AC exact berekenen',
    vraag: 'In driehoek ABC ligt D op BC, met AB = 5, AD = 4, BD = 2 en CD = 4{1/2}.\nBereken exact AC.\ndriehoek: A(0,0) B(5,0) C(0.775,4.94) ; punt: D(3.7,1.52) ; lijn: AD ; AB=5, AD=4, BD=2, CD=4{1/2}',
    stappen: [
      'Eerst cos ∠B, in driehoek ABD (cosinusregel).',
      'driehoek: A(0,0) B(5,0) C(0.775,4.94) ; punt: D(3.7,1.52) ; lijn: AD ; AB=5, AD=4, BD=2, CD=4{1/2} ; licht: AB BD AD ; hoek: ABD=?',
      'AD^2 = AB^2 + BD^2 - 2 * AB * BD * cos ∠B',
      '& 4^2 = 5^2 + 2^2 - 2 * 5 * 2 * cos ∠B',
      '16 = 29 - 20 cos ∠B  =>  cos ∠B = {13/20}',
      'Nu AC, in driehoek ABC. Daarin is BC = BD + DC = 2 + 4{1/2} = 6{1/2}.',
      'driehoek: A(0,0) B(5,0) C(0.775,4.94) ; punt: D(3.7,1.52) ; lijn: AD ; AB=5, AD=4, BD=2, CD=4{1/2} ; licht: AB BC ; hoek: ABD=? ; AC=?',
      'AC^2 = AB^2 + BC^2 - 2 * AB * BC * cos ∠B',
      '& AC^2 = 5^2 + (6{1/2})^2 - 2 * 5 * 6{1/2} * {13/20}',
      '& AC^2 = 25 + 42{1/4} - 42{1/4} = 25',
      'antwoord: AC = sqrt(25) = 5'
    ]
  }
];
