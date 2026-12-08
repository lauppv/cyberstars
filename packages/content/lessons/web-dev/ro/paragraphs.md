O pagină doar cu un titlu e ca o copertă de carte fără nicio carte înăuntru. Acum îți trebuie niște text.

Când scrii o compunere la școală, o împarți în **paragrafe**. Un paragraf e un bloc de text despre o idee. Ideea următoare începe un bloc nou. HTML are un tag pentru asta: `<p>`, de la paragraph.

## Tag-ul `<p>`

```html preview
<h1>Jocurile mele preferate</h1>
<p>Joc sah cu bunicul in fiecare duminica.</p>
```

Paragraful apare cu text de mărime normală. Browserul lasă puțin spațiu gol deasupra și dedesubt, ca paragraful și titlul să nu se atingă.

Acum adaugă un al doilea paragraf:

```html preview
<h1>Jocurile mele preferate</h1>
<p>Joc sah cu bunicul in fiecare duminica.</p>
<p>Cand ploua, jucam carti in loc de sah.</p>
```

Fiecare `<p>` începe pe un rând nou, cu puțin spațiu între ele. Nu trebuie să faci nimic pentru asta. Tag-ul face asta pentru tine.

Scrie asta în `index.html`, sub titlul tău, și uită-te la previzualizare.

## Strică-l intenționat

Ce se întâmplă dacă pui ambele propoziții în același paragraf?

```html preview
<p>Joc sah cu bunicul in fiecare duminica. Cand ploua, jucam carti in loc de sah.</p>
```

Vezi ambele propoziții pe același rând, una după alta. Browserul începe un bloc nou doar acolo unde începi un `<p>` nou.

Acum șterge `</p>` de la final și uită-te. De multe ori pagina arată la fel, pentru că browserul ghicește unde se termină paragraful. Dar browserul nu ghicește mereu bine. Închide mereu fiecare tag pe care îl deschizi.

---

## Misiune: Despre stație

**Ce vei vedea**: sub titlu, două sau mai multe paragrafe scurte despre stația ta. Pagina ta ar arăta cam așa, cu cuvintele tale, în engleză:

```text
Welcome to Orion Station        (mare si ingrosat)

The station goes round the Earth every 92 minutes.

Six people live here, with a garden full of tomatoes.
```

Deschide `index.html` din lecția trecută. Are deja titlul.

- Sub titlu, adaugă cel puțin două paragrafe.
- Fă fiecare paragraf cu propriul lui `<p>`.
- Scrie în fiecare paragraf o propoziție de-a ta.
