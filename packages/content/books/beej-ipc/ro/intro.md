# 1 Introducere {#1-intro}

Știi ce e ușor? `fork()` e ușor. Poți face procese noi cu fork toată ziua
și să le pui pe fiecare să se ocupe de o bucată dintr-o problemă, în
paralel. Bineînțeles, cel mai ușor e când procesele nu trebuie să
comunice între ele cât timp rulează și pot sta liniștite, fiecare cu
treaba lui.

Totuși, când începi să faci `fork()` la procese, te gândești imediat la
toate lucrurile grozave, cu mai mulți utilizatori, pe care le-ai putea
face dacă procesele ar putea vorbi ușor între ele. Așa că încerci să faci
un array global și apoi să dai `fork()`, ca să vezi dacă e împărțit. (Adică
să vezi dacă și procesul copil, și cel părinte folosesc același array.)
Curând, firește, descoperi că procesul copil are propria lui copie a
array-ului, iar părintele habar n-are de schimbările pe care copilul le
face în ea.

Cum îi faci pe tipii ăștia să vorbească între ei, să împartă structuri de
date și, în general, să se înțeleagă bine? Documentul ăsta prezintă mai
multe metode de *comunicare între procese* (Interprocess Communication,
IPC) care pot face asta, unele mai potrivite decât altele pentru anumite
sarcini.

## 1.1 Cui se adresează {#11-audience}

Dacă știi C sau C++ și te descurci destul de bine într-un mediu Unix (sau
în alt mediu de tip POSIX care are aceste apeluri de sistem), documentele
astea sunt pentru tine. Dacă nu te descurci chiar așa de bine, ei, nu-ți
face griji: o să te prinzi. Pornesc totuși de la ideea că ai ceva
experiență de programare în C.

La fel ca [Beej’s Guide to Network Programming Using Internet
Sockets](https://beej.us/guide/bgnet)[^1] (ghidul lui Beej despre
programarea în rețea cu socket-uri Internet), documentele astea vor să-l
arunce pe cititorul de mai sus în lumea IPC, cu o privire de ansamblu
scurtă asupra diferitelor tehnici IPC. Nu sunt, în niciun caz, colecția
definitivă de documente pe subiectul ăsta. Cum am zis, scopul lor e doar
să-ți dea un punct de sprijin în această lume, palpitanta lume a IPC.

## 1.2 Platformă și compilator {#12-platform-and-compiler}

Exemplele din documentul ăsta au fost compilate pe Linux, cu `gcc`. Ar
trebui să se compileze oriunde există un compilator Unix bun.

## 1.3 Pagina oficială {#13-official-homepage}

Locul oficial al acestui document este
[`https://beej.us/guide/bgipc/`](https://beej.us/guide/bgipc)[^2].

## 1.4 Regulile pentru email {#14-email-policy}

În general sunt disponibil să ajut cu întrebări pe email, așa că poți să-mi
scrii liniștit, dar nu pot garanta un răspuns. Am o viață destul de
aglomerată și sunt momente când pur și simplu nu pot răspunde la o
întrebare de-a ta. Când se întâmplă asta, de obicei șterg mesajul. Nu e
nimic personal; doar că n-o să am niciodată timp să-ți dau răspunsul
detaliat de care ai nevoie.

De regulă, cu cât întrebarea e mai complicată, cu atât e mai puțin
probabil să răspund. Dacă îți restrângi întrebarea înainte s-o trimiți și
ai grijă să pui toate informațiile importante (cum ar fi platforma,
compilatorul, mesajele de eroare pe care le primești și orice altceva
crezi că m-ar putea ajuta să găsesc problema), șansele să primești un
răspuns sunt mult mai mari.

Dacă nu primești răspuns, mai lucrează la ea, încearcă să găsești singur
răspunsul, iar dacă tot nu-l găsești, scrie-mi din nou cu ce ai aflat și
sper să fie destul ca să te pot ajuta.

Acum că te-am bătut la cap cu cum să-mi scrii și cum să nu-mi scrii, vreau
doar să-ți spun că apreciez *din plin* toate laudele pe care le-a primit
ghidul de-a lungul anilor. Chiar îmi ridică moralul și mă bucur să aud că
e folosit în scopuri bune! `:-)` Mulțumesc!

## 1.5 Copii ale site-ului {#15-mirroring}

Ești mai mult decât binevenit să faci o copie (mirror) a site-ului, fie
publică, fie privată. Dacă faci o copie publică și vrei să pun un link
spre ea de pe pagina principală, scrie-mi la
[`beej@beej.us`](mailto:beej@beej.us).

## 1.6 Notă pentru traducători {#16-note-for-translators}

Dacă vrei să traduci ghidul în altă limbă, scrie-mi la
\[`beej@beej.us`\] și pun un link spre traducerea ta de pe pagina
principală. Poți să-ți pui liniștit numele și datele de contact în
traducere.

Te rog să ții cont de restricțiile licenței din secțiunea „Drepturi de
autor și distribuire”, de mai jos.

## 1.7 Drepturi de autor și distribuire {#17-copyright-and-distribution}

Beej’s Guide to Network Programming este Copyright © 2021 Brian „Beej
Jorgensen” Hall.

Cu excepțiile specifice pentru codul sursă și traduceri, de mai jos,
această lucrare este licențiată sub licența Creative Commons
Attribution-Noncommercial-No Derivative Works 3.0. Ca să vezi o copie a
acestei licențe, vizitează
[`https://creativecommons.org/licenses/by-nc-nd/3.0/`](https://creativecommons.org/licenses/by-nc-nd/3.0/)
sau trimite o scrisoare la Creative Commons, 171 Second Street, Suite 300,
San Francisco, California, 94105, USA.

O excepție specifică de la partea „No Derivative Works” (fără lucrări
derivate) a licenței este următoarea: acest ghid poate fi tradus liber în
orice limbă, cu condiția ca traducerea să fie exactă și ghidul să fie
retipărit în întregime. Traducerii i se aplică aceleași restricții de
licență ca ghidului original. Traducerea poate include și numele și
datele de contact ale traducătorului.

Codul sursă C prezentat în acest document este dat în domeniul public și
este complet liber de orice restricție de licență.

Educatorii sunt încurajați să recomande sau să dea copii ale acestui ghid
elevilor și studenților lor.

Pentru mai multe informații, scrie la [`beej@beej.us`](mailto:beej@beej.us).

[^1]: <https://beej.us/guide/bgnet>

[^2]: <https://beej.us/guide/bgipc>
