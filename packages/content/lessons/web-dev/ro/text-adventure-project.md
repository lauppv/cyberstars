Nicio teorie nouă: proiectul ăsta folosește tot din partea 9 și din părțile dinainte. Module, `export default` și `import`, o clasă cu câmpuri private, un getter și o metodă, destructurarea și butoane făcute de un script. Îți construiești propriul joc pornind de la un folder gol: o aventură în text. Într-o aventură în text, îți găsești drumul printr-o stație spațială alegând încotro mergi.

Proiectul ăsta e separat de site-ul stației. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul începe gol. Fă patru fișiere cu **New file**: `index.html`, `style.css`, `rooms.js` și `game.js`.

## Harta și jocul, separat

Harta stației stă în modulul ei, `rooms.js`. Jocul stă în altul, `game.js`. Ca să facă o aventură nouă, cineva schimbă doar harta, iar același joc o joacă.

## Pașii

Construiește-l în ordinea asta:

1. **Scheletul.** O pagină în engleză, care poate arăta orice literă și e făcută pentru lățimea unui telefon. Are o propoziție despre joc pentru motoarele de căutare, un nume ales de tine pe tab-ul ei și un singur titlu cel mai mare.
2. **Părțile.** Sub titlu: un paragraf cu id-ul `room-text`, o cutie cu id-ul `exits`, un paragraf cu id-ul `moves`, un paragraf cu id-ul `game-status`, pe care un cititor de ecran îl citește politicos cu voce tare, și un buton de tipul `button` cu id-ul `restart`.
3. **Harta.** `rooms.js` exportă implicit un obiect cu două lucruri. `start` e numele primei camere. `rooms` e un obiect cu camerele, după numele lor. Fiecare cameră are `text`-ul ei și `exits`: un obiect ale cărui chei sunt direcțiile și ale cărui valori sunt numele camerelor în care duc. Ultima cameră n-are ieșiri și are `end: true`, așa:

   ```js
   export default {
     start: "kitchen",
     rooms: {
       kitchen: { text: "You're in the kitchen.", exits: { east: "garden" } },
       garden: { text: "The sun is out. You win!", exits: {}, end: true },
     },
   };
   ```

   Desenează-ți propria stație, cu cel puțin patru camere.

4. **Jocul.** Pagina încarcă `game.js` ca modul, iar `game.js` importă harta. O clasă păstrează două lucruri în câmpuri private: camera în care e jucătorul și numărul de mutări. Dă camera printr-un getter și are o metodă ca să mergi într-o direcție.
5. **O cameră.** Pagina arată camera în care e jucătorul. Textul ei merge în `#room-text`. În `#exits` e câte un buton de tipul `button` pentru fiecare ieșire a ei, în ordinea din hartă. Fiecare buton spune `Go ` și direcția, ca `Go north`. `#moves` spune `Moves: ` și numărul de mutări, 0 la început.
6. **Mutarea.** Un clic pe o ieșire îl duce pe jucător în camera în care duce ea, numără o mutare și arată camera nouă.
7. **Finalul.** Într-o cameră cu `end` nu sunt butoane de ieșire, iar `#game-status` spune `You made it in 4 moves!`, cu numărul adevărat de mutări.
8. **De la capăt.** `#restart` îl duce pe jucător înapoi în prima cameră, cu 0 mutări și `#game-status` gol.
9. **Pe un telefon.** Textul camerei și butoanele se citesc ușor, cu un contrast de cel puțin 4.5, și nimic nu iese în lateral.

Testele îți joacă pagina și cu o hartă a lor în `rooms.js`. Așa că jocul trebuie să meargă cu orice hartă scrisă la fel.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
