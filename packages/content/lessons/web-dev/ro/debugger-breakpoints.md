Când un video merge prea repede ca să vezi ce s-a întâmplat, îl pui pe pauză, te uiți la imagine, apoi îl pornești din nou. Codul rulează mult mai repede decât orice video: mii de rânduri cât clipești. Și browserul îl poate pune pe pauză, pe un rând ales de tine, și îți arată fiecare valoare din clipa aceea.

## Un număr greșit

Uneori pagina arată un număr care pare corect, dar e greșit. Nu e nicio eroare în consolă: codul a rulat, doar că a făcut ce nu trebuia. Să citești din nou codul nu ajută mereu, pentru că citești ce voiai să scrii. Trebuie să-l vezi rulând.

## DevTools-ul browserului

Fiecare browser are înăuntru unelte pentru programatori, numite **DevTools**. Apasă **F12**, sau dă clic dreapta pe pagină și alege **Inspect**. Se deschide un panou. Tab-ul **Console** îl știi deja. Tab-ul **Sources** arată codul pe care îl rulează pagina.

Site-ul tău rulează în previzualizare, o pagină din pagina lecției. În Sources, caută numele fișierului tău în lista din stânga, ca `crew-total.js`, și dă clic pe el.

Previzualizarea adaugă câteva cuvinte în buclele tale, ca `__cyberstars.t(3)`, ca să poată opri o buclă fără sfârșit. Nu le lua în seamă: rândurile tale sunt unde le-ai scris.

## Un breakpoint

Dă clic pe numărul unui rând în Sources: apare un semn albastru. Ăsta e un **breakpoint**: un loc în care codul se va opri. Acum desenează din nou pagina (apasă Ctrl+Enter în editorul lecției). Când codul ajunge la rândul acela, totul se oprește, înainte să ruleze rândul:

- Rândul e luminat.
- Ține mouse-ul pe o variabilă ca să-i vezi valoarea chiar acum.
- Partea **Scope** din dreapta arată fiecare variabilă pe care o vede codul, cu valoarea ei.

Apasă butonul **Resume** (▶, sau F8) ca să lași codul să meargă mai departe, până la următorul breakpoint sau până la final. Dă din nou clic pe semnul albastru ca să-l scoți.

Un breakpoint dintr-o buclă oprește la fiecare tură. Urmărește contorul buclei tură cu tură și vei vedea de unde pornește și unde se termină.

## Strică-l intenționat

Oprește-te într-o buclă, apoi așteaptă mai mult de două secunde înainte să apeși Resume. Previzualizarea oprește orice buclă care rulează mai mult de două secunde, iar timpul în care te-ai uitat se pune și el. Așa că consola spune că bucla a fost oprită. Scoate breakpoint-ul și apasă Ctrl+Enter ca să desenezi din nou pagina. Apoi pune un breakpoint pe un rând care nu rulează niciodată, ca într-un `if` care e fals. Codul nu se oprește niciodată, iar și asta îți spune ceva.

---

## Misiune: Echipajul lipsă

**Ce vei vedea**: sub navele andocate, un rând:

```text
People on all starships: 24
```

Aurora are 4 oameni, Comet Runner 6, Lunar Ferry 2, Red Horizon 5 și Silver Gull 7: asta face 24. Înainte de reparație, rândul spune mai puțin.

Lecția aduce un fișier, `crew-total.js`. Funcția lui adună echipajul fiecărei nave, dar are un bug. După ce e reparat, trackerul ar trebui să-l folosească.

- Între `#docked-now` și lista cu id-ul `ships`, adaugă un paragraf cu id-ul `crew-total`.
- După ce au ajuns navele, spune `People on all starships: `, apoi ce dă pentru ele funcția din `crew-total.js`.
- `crew-total.js` adună echipajul fiecărei nave, și al primei.
- Găsește bug-ul cu un breakpoint și repară-l în fișierul acela.

Urmărește prin ce locuri ale listei trece contorul buclei.
