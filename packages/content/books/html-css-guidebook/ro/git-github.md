# Git / Github {#git--github}

Când lucrezi cu cod, e ușor să pierzi șirul diferitelor schimbări pe care le-ai făcut și al diferitelor versiuni prin care a trecut proiectul. O soluție la problema asta este **controlul versiunilor** (version control), un sistem care ține minte toate versiunile anterioare ale codului și unde s-a schimbat, ceea ce te asigură că lucrezi mereu pe cea mai nouă versiune și că poți oricând să-ți anulezi schimbările dacă ceva merge prost. **Git** este cel mai popular protocol de control al versiunilor folosit astăzi, iar **Github** este o aplicație web care îți permite să stochezi și să gestionezi ușor și gratuit proiecte în Git.

## Repository-uri {#repositories}

Un **repository** este ceea ce numim un singur proiect în controlul versiunilor cu Git. Pentru ce ne trebuie nouă, probabil ar fi bine să faci un repository pentru fiecare site pe care îl creezi. Repository-ul ține toate fișierele de cod, folderele și alte fișiere, cum ar fi cele media, din care e făcut site-ul. Când faci un repository pe Github, el îți servește drept o copie online, în siguranță, a codului tău.

## Commituri {#commits}

Când ai făcut în proiect niște schimbări pe care crezi că ești gata să le păstrezi, faci un **commit** în repository-ul Git. Cum sugerează și numele (to commit, „a se angaja”), te poți gândi la asta ca la momentul în care îți „oficializezi” schimbările. Un alt fel de a te gândi la un commit este că seamănă cu apăsarea butonului *salvează* într-un editor de text. Schimbările sunt înregistrate și vor fi acolo când te întorci la repository în viitor. Dacă faci schimbări, dar nu le dai commit, ele încă nu sunt salvate în repository.

> Gândește-te la un commit ca la apăsarea butonului *salvează* într-un editor de text.

Un mod de lucru obișnuit este să ții o copie de lucru a proiectului pe calculatorul tău și apoi să dai commit schimbărilor care te mulțumesc într-un repository Git online, cum ar fi Github. Așa poți să te joci și să testezi cod la care încă lucrezi, liniștit că repository-ul e ferit de orice accident.

Când faci un commit, trebuie să adaugi un **mesaj de commit**, cu o scurtă descriere a schimbărilor pe care le-ai făcut. Așa e ușor să te uiți prin istoricul versiunilor și să înțelegi ce s-a întâmplat și când.

## Mod de lucru {#workflow}

Există multe feluri de a lucra cu Git și mult mai multe funcții și posibilități decât cele pomenite aici, dar pentru acest curs îți propunem următorul mod de lucru:

- Când începi un proiect nou, **creează un repository** pe site-ul Github.

  ![Cum începi un repository nou](images/new-repository.png "În meniul principal de navigare, dă clic pe „New Repository” în meniul care se deschide.")

  ![Cum creezi un repository nou](images/create-repository.png "Dă-i un nume repository-ului și dă clic pe „Create Repository”.")

- Creează un **commit inițial** cu fișierele tale, din linkul „uploading an existing file” de pe pagina repository-ului. Trage și plasează toate fișierele și subfolderele și adaugă un mesaj de commit.

  ![Cum faci prima încărcare](images/first-upload.png "Adaugă fișierele în repository dând clic pe linkul „Uploading an existing file”.")

  ![Cum faci primul commit](images/first-commit.png "Încarcă toate fișierele și subfolderele, scrie un mesaj de commit și dă clic pe butonul „Commit Changes”.")

- De fiecare dată când termini o etapă nouă sau o secțiune nouă a site-ului, creează un **commit nou** pe Github, din butonul „Upload Files” de pe pagina repository-ului. Ai grijă să tragi și să plasezi *toate* fișierele. Scrie un mesaj de commit care explică schimbările pe care le-ai făcut. De exemplu, ai putea scrie „Added project cards” sau „changed type colors”. Așa, când te uiți înapoi prin commituri, știi exact ce conține fiecare.

  ![Cum încarci schimbările noi](images/next-upload.png "Ca să faci un commit nou, dă clic pe butonul „Upload files” ca să-ți încarci schimbările.")

- Data viitoare când ești gata să lucrezi la site. Șterge orice versiuni locale ale site-ului de pe calculator și **descarcă o copie proaspătă** de pe Github, cu butonul „Clone or Download” de pe pagina repository-ului. Așa te asiguri că lucrezi mereu pe cea mai nouă versiune, la zi, a codului.

  ![Cum îți descarci fișierele](images/download-repository.png "Ca să descarci o copie pentru lucru nou, dă clic pe „Clone or download”, apoi pe „Download ZIP”.")

- **Repetă** commitul și descărcarea proaspătă de fiecare dată când lucrezi la site.

## Lecție video {#video-lesson}

## Resurse {#resource-links}

- [Ce e, de fapt, Github?](https://techcrunch.com/2012/07/14/what-exactly-is-github-anyway/)
