Nicio teorie nouă: proiectul ăsta folosește tot din partea 8 și dinainte. `fetch` și JSON, `async` și `await`, `try` și `catch`, destructurarea, butoane făcute de un script și o regiune live. Îți construiești propria pagină pornind de la un folder gol: un quiz care își încarcă întrebările dintr-un fișier.

Proiectul ăsta e separat de site-ul stației. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul începe gol. Fă patru fișiere cu **New file**: `index.html`, `style.css`, `quiz.js` și `questions.json`.

## Ce vei vedea

Pagina își încarcă întrebările, apoi le arată pe rând: `Question 1 of 3`, întrebarea și câte un buton pentru fiecare răspuns. Un clic pe un răspuns spune dacă e corect, iar un buton Next te duce mai departe. La final, pagina îți spune scorul.

## De ce sunt întrebările într-un fișier

Ai putea scrie întrebările în script. Dar atunci, ca să schimbi o întrebare, schimbi codul. Cu întrebările în fișierul lor, oricine poate adăuga una fără să atingă scriptul. Pagina le încarcă cu `fetch`, cum le-ar încărca de pe un server. O cale de pe propriul tău site merge cu `fetch` ca orice adresă: `fetch("questions.json")`.

## Pașii

Construiește-o în ordinea asta:

1. **Scheletul.** O pagină în engleză, care poate arăta orice literă și e făcută pentru lățimea unui telefon, cu o propoziție despre quiz pentru motoarele de căutare. Se numește **Space Quiz** pe tab-ul ei și în singurul ei titlu cel mai mare.
2. **Întrebările.** `questions.json` ține o listă de cel puțin trei întrebări despre spațiu. Fiecare e un obiect cu `question`, răspunsurile ei în `answers` (o listă de texte) și `correct`: locul răspunsului corect în lista aceea, numărat de la 0. Așa:

   ```json
   [{ "question": "Which star is the closest to Earth?", "answers": ["Sirius", "The Sun"], "correct": 1 }]
   ```

3. **Părțile.** Sub titlu: un paragraf cu id-ul `quiz-status`, un titlu cu id-ul `question`, o cutie cu id-ul `answers`, un paragraf cu id-ul `feedback` și un buton de tipul `button` cu id-ul `next`, ascuns. Un cititor de ecran citește politicos cu voce tare `#quiz-status` și `#feedback` când se schimbă.
4. **Încărcarea.** Head-ul încarcă `quiz.js`, care așteaptă pagina. Încarcă `questions.json` cu `fetch` când se deschide pagina. Când fișierul lipsește, sau nu e JSON, `#quiz-status` spune `Couldn't load the questions: `, apoi mesajul erorii, și nu e aruncat nimic.
5. **O întrebare.** Când întrebările s-au încărcat, apare prima întrebare. `#quiz-status` spune `Question 1 of 3` (cu numărul tău de întrebări), `#question` ține întrebarea, iar `#answers` ține câte un buton de tipul `button` pentru fiecare răspuns, în ordinea din fișier.
6. **Răspunsul.** Un clic pe un răspuns spune în `#feedback` `Right!`, sau `Not quite: the answer is ` și răspunsul corect. Apoi nimeni nu mai poate apăsa vreun răspuns al întrebării aceleia, iar `#next` apare.
7. **Întrebarea următoare.** Un clic pe `#next` arată la fel întrebarea următoare, cu `#feedback` gol și `#next` din nou ascuns.
8. **Scorul.** După ultima întrebare, `#next` arată în schimb scorul. `#quiz-status` spune `You got 2 of 3 right` (cu numerele adevărate), iar întrebarea, răspunsurile și `#next` au plecat.
9. **Pe un telefon.** Răspunsurile stau unul sub altul, ușor de citit, cu un contrast de cel puțin 4.5, și nimic nu iese în lateral.

Testele îți încearcă pagina și cu întrebările lor în `questions.json`. Așa că pagina trebuie să meargă cu orice întrebări scrise la fel.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
