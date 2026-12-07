Nicio teorie nouă, doar o provocare care folosește module, `export` și `export default`, `import`, o clasă cu un constructor și o metodă, și destructurarea.

---

## Misiune: Rapoarte ordonate

**Ce vei vedea**: formularul de raportare merge exact ca înainte. Scrie `Comet Runner`, alege `Explorer`, apasă butonul și `Comet Runner Explorer` apare în rapoarte. Ține mouse-ul pe el și o căsuță mică spune `Report 6`, cu id-ul dat de API.

Formularul de raportare e ultima parte a trackerului care încă face totul în `tracker.js`. Trimite nava, apoi construiește singur elementul raportului. Dă-i fiecărei treburi locul ei.

- `reportShip` se mută din `tracker.js` în `api.js`, care o exportă.
- `tracker.js` importă `reportShip` din `api.js`.
- Un fișier nou, `report.js`, exportă implicit o clasă `Report`.
- Constructorul lui `Report` primește o navă, așa cum o dă API-ul în răspuns. Îi păstrează `id`-ul, `name`-ul și clasa ca `kind`.
- Metoda `toItem()` a lui `Report` întoarce o copie a șablonului `report-template`, cu numele și clasa completate.
- `title`-ul elementului e `Report `, apoi id-ul.
- Când e trimis formularul, `tracker.js` face un `Report` din răspunsul API-ului. Pune ce întoarce `toItem()` în lista cu id-ul `reports`.
- `tracker.js` nu mai completează singur șablonul.
- Un raport care dă greș spune în continuare de ce în `#report-status`.
- Restul trackerului merge ca înainte.

Raportul e făcut din răspunsul API-ului, nu din căsuțele formularului.
