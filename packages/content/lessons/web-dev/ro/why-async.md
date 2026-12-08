Comanzi o pizza la telefon. Stai nemișcat lângă ușă 30 de minute, fără să faci nimic, până vine? Nu. Pui masa, te joci ceva, iar când sună la ușă, deschizi. O pagină web face la fel când cere ceva de departe.

## Să ceri durează

Până acum, tot ce îi trebuia unui script era deja în pagină. Trackerul e diferit: navele lui sunt pe alt calculator, departe. Pagina trebuie să le ceară prin internet, iar răspunsul vine mai târziu: într-o zecime de secundă într-o zi bună, în câteva secunde pe un telefon lent.

Ce ar trebui să facă pagina cât așteaptă?

## O pagină care ar aștepta ar îngheța

Dacă scriptul s-ar opri să aștepte răspunsul, toată pagina ar aștepta cu el. Niciun click n-ar merge, niciun meniu nu s-ar deschide, niciun spinner nu s-ar învârti. Câteva secunde, pagina ar părea moartă.

Așa că JavaScript nu așteaptă niciodată așa. **Cere**, apoi merge imediat mai departe, la rândul următor. Când ajunge răspunsul, rulează o funcție pe care i-ai dat-o. Codul care merge așa se numește **asincron** (în engleză, async): nu se întâmplă în ordinea în care sunt scrise rândurile.

L-ai văzut deja, cu `setTimeout`:

```js
console.log("Comand o pizza");

setTimeout(() => {
  console.log("A venit pizza!");
}, 2000);

console.log("Pun masa");
```

```text
Comand o pizza
Pun masa
A venit pizza!
```

„Pun masa” vine înaintea pizzei, deși rândul lui e ultimul. `setTimeout` pornește cronometrul, iar scriptul merge mai departe. Două secunde mai târziu, funcția rulează.

Să ceri ceva de la un calculator îndepărtat merge la fel. În lecțiile următoare vei cere nave adevărate. Deocamdată, `setTimeout` joacă rolul răspunsului lent.

## Strică-l intenționat

Pune ultimul `console.log` în funcție, după „A venit pizza!”. Acum masa e pusă abia după ce a venit pizza: totul așteaptă partea lentă. Pe o pagină, asta ar fi pagina înghețată de mai sus. Apoi scrie `setTimeout(..., 2)`, cu 2 gândit ca secunde. Pizza vine imediat: timpul e în milisecunde.

---

## Misiune: Întrebi trackerul

**Ce vei vedea**: deschide trackerul. Consola arată primele două rânduri imediat, iar al treilea o secundă mai târziu:

```text
Asking for the starships
Waiting for the answer
The starships answered
```

Trackerul va cere în curând nave adevărate. Întâi, vezi cum merge pagina mai departe cât așteaptă.

- Trackerul primește propriul lui script, `tracker.js`, care rulează după ce e citită pagina. Nicio altă pagină nu-l încarcă.
- Când se deschide pagina, scrie `Asking for the starships` în consolă.
- O secundă mai târziu, un cronometru scrie `The starships answered`.
- Imediat după ce pornește cronometrul, fără să-l aștepte, pagina scrie `Waiting for the answer`.
