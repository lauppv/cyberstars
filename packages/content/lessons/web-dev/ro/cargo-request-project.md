Nicio teorie nouă: proiectul ăsta folosește tot din primele patru părți. Căsuțe și etichetele lor, verificările browserului, aspectul unui formular și un script care citește ce e scris, răspunde imediat și oprește un formular care nu e bun. Îți construiești propria pagină pornind de la un folder gol: un formular de cereri pentru echipajul stației.

Proiectul ăsta e separat de site-ul stației. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul începe gol. Fă trei fișiere cu **New file**: `index.html`, `style.css` și `script.js`.

## Ce vei vedea

În fiecare săptămână urcă la stație o navă de aprovizionare. Cu formularul ăsta, un membru al echipajului cere ca ceva să urce cu nava următoare, iar biroul de aprovizionare de pe Pământ citește fiecare cerere. O cerere greșită irosește un loc pe navă, așa că formularul ajută echipajul s-o facă bine.

## Pașii

Construiește-o în ordinea asta:

1. **Scheletul.** O pagină în engleză, care poate arăta orice literă, numită **Cargo Request** pe tab-ul ei și în singurul ei titlu cel mai mare. Folosește `style.css` și `script.js`, încărcat din head și care așteaptă pagina.
2. **Formularul.** Un formular cu id-ul `request`. Merge la biroul de aprovizionare, la `https://supply.example.com/requests`, cu metoda `post`, ca răspunsurile să nu apară în adresă. Îl trimite un buton cu id-ul `send`.
3. **Cine și ce.** Trei căsuțe, fiecare cu eticheta ei, și niciuna nu poate fi lăsată goală:
   - numele membrului echipajului, cu id-ul și numele `crew`;
   - obiectul, cu id-ul și numele `item`, între 3 și 40 de caractere;
   - câte bucăți, cu id-ul și numele `quantity`: un număr întreg de la 1 la 20, scris pe o tastatură cu cifre.
4. **Codul din catalog.** O căsuță cu id-ul și numele `code`, cu eticheta ei. Nici ea nu poate fi lăsată goală. Un cod e două litere mari, o cratimă și patru cifre, ca `FD-2041`, iar browserul refuză orice alt cod.
5. **Unde merge.** O listă cu id-ul și numele `module`, cu eticheta ei, ca să alegi partea stației la care merge marfa. Valorile pe care le trimite sunt `hab`, `lab`, `dock` și `greenhouse`. Tu alegi cuvintele pe care le citește echipajul. La început nu e aleasă nicio parte și trebuie aleasă una.
6. **Cât de urgent.** Un grup de trei butoane rotunde numit `priority`, cu valorile `low`, `normal` și `urgent`, și o întrebare deasupra lor care spune la ce folosesc. La început e ales `normal`. Fiecare buton rotund vine chiar înaintea etichetei lui.
7. **Extra.** O căsuță de bifat, cu id-ul și numele `fragile` și valoarea `yes`, pentru marfa care se strică ușor. O căsuță pentru o notă mai lungă, cu id-ul și numele `notes`, care primește cel mult 200 de caractere. Amândouă au etichetele lor. Un al doilea buton, cu id-ul `clear`, golește tot formularul și nu trimite nimic.
8. **Aspectul.** În `style.css`, textul paginii e într-un font fără serife (picioarele mici), iar fiecare căsuță, listă și buton din formular folosește același font. Fiecare etichetă stă deasupra căsuței ei, câte o căsuță pe fiecare rând. Butoanele rotunde și căsuța de bifat sunt într-o culoare aleasă de tine. Butonul de trimitere iese mai mult în evidență decât butonul de golire. Totul se citește ușor și nimic nu iese în lateral pe un telefon.
9. **Ajutor pe parcurs.** O căsuță cu un răspuns greșit arată altfel decât celelalte, dar doar după ce membrul echipajului a scris în ea și a ieșit din ea. Un formular nou, gol, nu arată nimic ca greșit. Eticheta butonului rotund ales iese în evidență față de celelalte două.
10. **Felul mărfii.** Primele două litere ale unui cod spun felul mărfii: `FD` e mâncare, `MD` e medicamente, iar `TL` sunt unelte. Pe măsură ce membrul echipajului scrie codul, un paragraf cu id-ul `kind` spune felul: `Food`, `Medicine`, `Tools` sau `Unknown kind` pentru orice alte două litere. Un cod de un fel necunoscut oprește trimiterea formularului, iar browserul spune de ce.
11. **Un nume adevărat.** Un nume făcut doar din spații nu e un nume, dar browserul îl lasă să treacă. Când formularul e trimis cu un astfel de nume, rămâne pe pagină. Un paragraf cu id-ul `crew-error`, lângă căsuța pentru nume, spune `Write your name`. Pentru un cititor de ecran, căsuța e marcată ca greșită și citește paragraful ăsta odată cu ea. Când numele e bun, mesajul dispare, iar căsuța nu mai e marcată ca greșită.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
