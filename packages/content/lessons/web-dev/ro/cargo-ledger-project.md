Nicio teorie nouă: proiectul ăsta folosește tot din părțile 1 și 2. Liste, cutii și așezare în pagină, și scripturi care citesc pagina, numără, fac bucle, folosesc funcții și construiesc elemente. Îți construiești propria pagină pornind de la un folder gol: registrul magaziei, lista în care e scrisă fiecare ladă.

Proiectul ăsta e separat de site-ul stației. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul începe gol. Fă trei fișiere cu **New file**: `index.html`, `style.css` și `script.js`.

## Ce vei vedea

Șefa magaziei scrie fiecare ladă care urcă la bord și vrea o pagină care să facă socotelile în locul ei. Un registru terminat ar putea arăta cam așa:

```text
Cargo Ledger

• Water: 120 kg
• Seeds: 15 kg
• Tools: 230 kg
• Medicine: 85 kg

Total: 450 kg in 4 crates
Average: 113 kg

[New crate]
```

## Pașii

Construiește-l în ordinea asta:

1. **Scheletul.** `index.html` e în engleză și poate arăta orice literă. Se numește **Cargo Ledger** pe tab-ul lui și în singurul lui titlu cel mai mare.
2. **Lăzile.** O listă cu id-ul `cargo` are cel puțin patru lăzi. Fiecare ladă spune ce e în ea, într-un `span` cu clasa `item`. Are și greutatea în kilograme: doar numărul, într-un `span` cu clasa `weight`. De exemplu: **Water: 120 kg**.
3. **Scriptul.** Head-ul încarcă `script.js`, iar scriptul așteaptă toată pagina.
4. **Totalul.** Sub listă, un paragraf cu id-ul `total` spune ceva de genul `Total: 450 kg in 4 crates`. E calculat din greutățile de pe pagină.
5. **Media.** Un paragraf cu id-ul `average` arată greutatea medie, rotunjită la cel mai apropiat număr întreg: `Average: 113 kg`.
6. **O ladă nouă.** Un buton cu id-ul `new-crate` spune **New crate**. Adaugă la sfârșitul listei o ladă de `Spare parts` care cântărește `25` kg, construită cu `createElement`. Totalul și media se schimbă odată cu ea.
7. **O coloană.** În `style.css`, fiecare element își socotește bordura și padding-ul în lățime. Pagina stă într-o coloană la mijlocul ferestrei, lată de cel mult `640px`.
8. **Un panou.** Lista e un panou separat: un fundal pe care pagina nu-l are, spațiu înăuntru, o bordură și colțuri rotunde.
9. **Ușor de citit, și pe telefon.** Totul se citește ușor și nimic nu iese în lateral pe un telefon.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
