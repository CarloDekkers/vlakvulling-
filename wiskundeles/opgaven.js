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
     paragraaf  (optioneel) kopje in de lijst, bijvoorbeeld '3.2 De sinusregel'
     volgorde   (optioneel) getal voor de volgorde in de lijst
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
     [[AB | BC // AP | PQ]]   verhoudingstabel (kolommen met |, rijen met //);
                        een ! voor een vakje laat het oplichten
     {{regel ;; regel}} △ABC ∼ △APQ    twee regels met een accolade erachter
     | BC = 5 sin(70°)  het =-teken komt recht onder dat van de regel erboven
     gelijkvormig: A(0,0) B(4,0) C(4,3) P(3,0) Q(3,2.25) ; ABC ~ APQ ; hoek: A ; recht: B
                        de twee driehoeken schuiven los en komen in dezelfde stand
     foto: A(16,70) B(87,70) P(48,35) ; hoek: A=88°
                        tekent over het plaatje van de opgave (punten in procenten)
     in driehoek: ook  cirkel: M 5 ; boog: M A B ; sector: M A B ; vlak: ABCD ;
                       gelijk: AD DB ; stippel: CD ; recht: ADC ;
                       letters: uit  (geen letters, bijv. als het plaatje ze al heeft) ;
                       paar: A BC, B AC  (hoek en overstaande zijde in dezelfde kleur)
     soort: 'theorie'  een uitleg in plaats van een opgave (eigen kleur in het menu)

   Zet hier geen tekst uit een lesboek: dit bestand staat online.
   Opgaven uit het boek lees je in met Opgaven → Importeren;
   die blijven alleen op je eigen apparaat.
*/
window.OPGAVEN = [];
