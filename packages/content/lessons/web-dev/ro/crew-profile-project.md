Nicio teorie nouă: proiectul ăsta folosește tot ce ai învățat în prima parte, HTML și CSS. Ai construit o pagină principală întreagă, bucată cu bucată, cu o lecție lângă tine pentru fiecare bucată. Acum construiești singur o pagină, pornind de la un folder gol: profilul unui membru al echipajului.

Proiectul ăsta e separat de site-ul stației, așa că nimic de aici nu schimbă paginile pe care le-ai construit. Când nu ești sigur cum să faci un pas, deschide din nou lecția din care vine.

## Fișierele tale

Folderul pornește gol. Fă două fișiere cu **New file**: `index.html` pentru pagină și `style.css` pentru aspectul ei.

## Ce vei vedea

Membri noi ai echipajului vin în fiecare lună, iar ceilalți vor să știe cine sunt. Alege un membru al echipajului, adevărat sau inventat. Ca și restul stației, profilul e în engleză. Un profil terminat ar putea arăta cam așa:

```text
Ada Okafor                       (mare, centrat)
Chief engineer, Docking Ring B   (inclinat)

Skills
Fixes solar panels in the dark and speaks four languages.

Last Mission
Forty hours outside the station to replace a cracked antenna.   (prima parte ingrosata)

Write to Ada                     (un link)
```

## Pașii

Construiește profilul în ordinea asta:

1. **Scheletul.** `index.html` începe cu `<!DOCTYPE html>`. Spune că e în engleză și poate arăta orice literă. Tab-ul lui se numește **Crew Profile**.
2. **Numele.** Numele membrului echipajului e singurul cel mai mare titlu al paginii.
3. **Meseria.** Chiar sub nume, un paragraf spune ce face la bord. Are clasa `role`.
4. **Două părți.** Cel puțin două părți despre el sau ea, fiecare cu titlul ei, cu un nivel sub nume. De exemplu: ce știe să facă, ultima misiune, locul preferat din stație.
5. **Ceva important.** Undeva în părțile astea, un lucru pe care un vizitator nu trebuie să-l rateze e în `<strong>`.
6. **Un link de email.** Un link începe un email către el sau ea.
7. **Foaia de stil.** `head`-ul are link spre `style.css`, iar orice regulă pentru aspectul paginii e acolo.
8. **Centrat și înclinat.** Numele e centrat, iar meseria e înclinată (italic).
9. **Culori.** Culorile și fonturile le alegi tu. Orice paragraf are un contrast de cel puțin 4.5:1, iar orice titlu de cel puțin 3:1.
10. **Mărimi.** Mărimile textului sunt în `rem`, ca pagina să crească atunci când un vizitator face textul browserului mai mare.
11. **Un telefon.** Pe un telefon de 375 de pixeli lățime, nimic nu se derulează într-o parte.

Rulează testele când vrei. Îți spun ce pași mai lipsesc.
