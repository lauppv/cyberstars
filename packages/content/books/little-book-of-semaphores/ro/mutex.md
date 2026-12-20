# 15 Mutex {#15-mutex}

A doua folosire obișnuită a semafoarelor este impunerea excluderii mutuale. Am văzut deja o folosire a excluderii mutuale: controlul accesului concurent la variabilele partajate. Mutex-ul garantează că un singur thread accesează variabila partajată la un moment dat.

Un mutex seamănă cu un jeton care trece de la un thread la altul și lasă câte un singur thread să continue. De exemplu, în *The Lord of the Flies* („Împăratul muștelor”), un grup de copii folosește o scoică drept mutex. Ca să vorbești, trebuie să ții scoica în mână. Cât timp un singur copil ține scoica, unul singur poate vorbi[^1].

La fel, ca un thread să acceseze o variabilă partajată, trebuie să „ia” mutex-ul; când a terminat, „eliberează” mutex-ul. Un singur thread poate ține mutex-ul la un moment dat.

Provocare: Adaugă semafoare în exemplul următor ca să impui excluderea mutuală pentru variabila partajată `count`.

```text numbers title="Thread A"
count = count + 1
```

```text numbers title="Thread B"
count = count + 1
```

## 15.1 Indiciu pentru excluderea mutuală {#151-mutual-exclusion-hint}

Creează un semafor numit `mutex`, inițializat cu 1. Valoarea unu înseamnă că un thread poate continua și poate accesa variabila partajată; valoarea zero înseamnă că trebuie să aștepte ca alt thread să elibereze mutex-ul.

## 15.2 Soluția pentru excluderea mutuală {#152-mutual-exclusion-solution}

Iată o soluție:

```text numbers title="Thread A"
mutex.wait()
    # critical section
    count = count + 1
mutex.signal()
```

```text numbers title="Thread B"
mutex.wait()
    # critical section
    count = count + 1
mutex.signal()
```

Pentru că `mutex` este inițial 1, oricare thread ajunge primul la `wait` va putea continua imediat. Desigur, faptul că așteaptă la semafor îl și decrementează, așa că al doilea thread care ajunge va trebui să aștepte până când primul semnalizează.

Am indentat operația de actualizare ca să arăt că se află în interiorul mutex-ului.

În acest exemplu, ambele thread-uri rulează același cod. O astfel de soluție se numește uneori **simetrică**. Dacă thread-urile trebuie să ruleze cod diferit, soluția este **asimetrică**. Soluțiile simetrice sunt adesea mai ușor de generalizat. În acest caz, soluția cu mutex poate face față oricâtor thread-uri concurente fără nicio modificare. Cât timp fiecare thread așteaptă înainte să facă o actualizare și semnalizează după, niciun thread nu va accesa `count` în același timp cu altul.

Adesea, codul care trebuie protejat se numește **secțiune critică**, presupun pentru că e de o importanță critică să împiedicăm accesul concurent la el.

În tradiția informaticii și a metaforelor amestecate, mai există câteva feluri în care oamenii vorbesc uneori despre mutex-uri. În metafora pe care am folosit-o până acum, mutex-ul este un jeton care trece de la un thread la altul.

Într-o metaforă alternativă, ne închipuim secțiunea critică drept o cameră în care are voie să fie un singur thread o dată. În această metaforă, mutex-urile se numesc lock-uri (încuietori), iar despre un thread se spune că blochează (lock) mutex-ul înainte să intre și îl deblochează (unlock) când iese. Uneori însă oamenii amestecă metaforele și vorbesc despre „luarea” sau „eliberarea” unui lock, ceea ce nu prea are sens.

Ambele metafore pot fi utile și ambele pot induce în eroare. Când lucrezi la următoarea problemă, încearcă ambele feluri de a gândi și vezi care te duce la o soluție.

[^1]: Deși această metaforă e utilă deocamdată, poate și să inducă în eroare, cum vei vedea în Secțiunea [33](building-ho.md)
