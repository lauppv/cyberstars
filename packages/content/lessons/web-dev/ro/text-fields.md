La gară, omul de la ghișeu te întreabă cum te cheamă și îți scrie numele pe bilet. Pe un site, nu te întreabă nimeni cu voce tare. Pagina îți dă o căsuță și îți scrii singur numele în ea.

## `<input>`

O căsuță în care scrii e un element `input`:

```html preview
<p>Numele tau:</p>
<input />
```

Dă click în căsuță și scrie. Literele apar în ea. Le poți șterge, te poți mișca cu săgețile și le poți selecta, ca în orice aplicație. Deocamdată pagina nu face nimic cu ele. Căsuța doar ține ce ai scris.

Ca `<img>` și `<br>`, `<input>` nu are tag de închidere. Ce intră în el scrie vizitatorul, nu tu.

## Un id pentru fiecare căsuță

Un formular are de obicei mai multe căsuțe: un nume, un email, o dată. Dă-i fiecărei căsuțe un `id`, cum ai făcut cu titlurile. Atunci lecțiile următoare și scriptul tău știu care căsuță e care:

```html preview
<p>Prenume:</p>
<input id="prenume" />
<p>Nume:</p>
<input id="nume" />
```

Vezi două căsuțe, una sub alta. Arată la fel, dar fiecare are id-ul ei în HTML.

## Strică-l intenționat

Încearcă să pui cuvintele în căsuță, între două tag-uri:

```html preview
<input>Numele tau</input>
```

Căsuța e goală, iar „Numele tau” apare lângă ea, ca text simplu. Un `input` nu are interior. Browserul îl închide imediat, iar tot ce vine după el e doar o parte în plus din pagină.

---

## Misiune: Pagina de îmbarcare

**Ce vei vedea**: o pagină nouă, `boarding.html`, pe albastrul de noapte al site-ului. Are un titlu și un rând scurt de genul „Your full name:”, iar sub el o căsuță goală în care să scrii.

Pasagerii vor să-și rezerve un loc într-un zbor fără să meargă la ghișeu. Site-ul tău primește o a patra pagină pentru asta: pagina de îmbarcare.

- `boarding.html` e o pagină întreagă: în engleză, poate arăta orice literă și are un nume pentru tab-ul ei.
- Are un singur titlu cel mai mare și folosește `style.css`-ul site-ului.
- Are o căsuță în care să scrii numele pasagerului, cu id-ul `passenger`.
- Deasupra căsuței, un rând spune ce să scrii.
- Meniul fiecărei pagini are un al patrulea link, spre `boarding.html`.
