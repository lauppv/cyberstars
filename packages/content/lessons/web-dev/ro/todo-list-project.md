Nicio teorie nouă: proiectul ăsta folosește tot din primele șapte părți. Un formular, o listă construită dintr-un array de obiecte, `localStorage` cu JSON, focusul, o regiune live și un mod întunecat. Îți construiești propria pagină pornind de la un folder gol: o listă de sarcini care își ține minte sarcinile.

Proiectul ăsta e separat de site-ul stației. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul începe gol. Fă trei fișiere cu **New file**: `index.html`, `style.css` și `script.js`.

## Ce vei vedea

Vei folosi lista asta în fiecare zi, pe calculator și pe telefon, dimineața și noaptea târziu. Scrii o sarcină și o adaugi. O bifezi când e gata, o ștergi sau ștergi deodată toate sarcinile gata. Lista își ține minte sarcinile când revii.

## Pașii

Construiește-o în ordinea asta:

1. **Scheletul.** O pagină în engleză, care poate arăta orice literă și e făcută pentru lățimea unui telefon, cu o propoziție despre listă pentru motoarele de căutare. Se numește **My Tasks** pe tab-ul ei și în singurul ei titlu cel mai mare.
2. **Părțile.** Un formular cu id-ul `task-form` ține o căsuță cu id-ul `task-input`, cu eticheta ei, și un buton care trimite formularul. Sub formular: o listă goală cu id-ul `task-list`, un paragraf cu id-ul `task-count`, citit politicos cu voce tare când se schimbă, și un buton cu id-ul `clear-done`.
3. **Adaugi o sarcină.** Head-ul încarcă `script.js`, care așteaptă pagina. Ține sarcinile într-un array de obiecte, fiecare cu textul ei și dacă e gata. Trimiterea formularului adaugă o sarcină la finalul listei, fără să trimită formularul nicăieri. Apoi căsuța e din nou goală, iar focusul e în ea, gata pentru sarcina următoare. O căsuță goală, sau una doar cu spații, nu adaugă nimic.
4. **Ce arată o sarcină.** Fiecare sarcină din listă e un `li` cu, în ordinea asta: o căsuță de bifat, textul ei într-un `span` cu clasa `task-text` și un buton cu clasa `delete`. Pagina desenează din nou toată lista din array după fiecare schimbare.
5. **Gata.** Dacă bifezi căsuța unei sarcini, o marchezi ca gata: `li`-ul ei primește clasa `done`, iar textul ei e tăiat cu o linie. Dacă o debifezi, revine.
6. **Ștergere.** Butonul de ștergere al unei sarcini scoate sarcina aceea, și doar pe ea.
7. **Ce a rămas.** `#task-count` spune câte sarcini nu sunt încă gata: `2 tasks left`, `1 task left` sau `Nothing left to do`.
8. **Ținute minte.** După fiecare schimbare, sarcinile sunt salvate în browser ca JSON, sub cheia `tasks`. Când se deschide pagina, arată sarcinile salvate, gata sau nu.
9. **Curățenie.** Un click pe `#clear-done` scoate fiecare sarcină gata și salvează.
10. **Zi și noapte.** Culorile paginii sunt proprietăți personalizate. E deschisă implicit și întunecată când dispozitivul cere modul întunecat. Textul ei se citește mereu ușor, cu un contrast de cel puțin 4.5.
11. **Pe un telefon.** Lista rămâne pe o singură coloană, ușor de citit, lată de cel mult 600 de pixeli pe un calculator. Nimic nu iese în lateral pe un telefon, nici cu o sarcină lungă.

Testele îți încearcă pagina și cu sarcini salvate la o vizită anterioară. Așa că citește-le din browser cu cheia și forma date în pași.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
