# Structura fișierelor {#file-structure}

Site-urile sunt făcute din fișiere (fișiere de cod, ca HTML și CSS, și fișiere media, ca poze, video și sunet). Ca totul să meargă cum trebuie, e important să fii atent la structura folderelor în care stau aceste fișiere.

## Folderul proiectului {#project-folder}

Orice proiect de site trebuie să aibă propriul folder de bază. Acesta se numește **directorul rădăcină** (root directory). (*Director* e un termen de jargon web pentru *folder*.)

![Directorul rădăcină într-o structură de fișiere](images/root-directory.png)

Când lucrezi la site local (pe calculatorul tău), directorul rădăcină îți ține fișierele împreună și bine organizate. Când muți site-ul pe un server, ca să fie folosit pe web, directorul rădăcină e și mai important, pentru că acolo caută browserul fișierele după ce găsește adresa IP a serverului.

Când ținem toate fișierele site-ului într-un director rădăcină comun, putem folosi [linkuri relative](links.md#relative-links) între paginile și fișierele site-ului. Altfel, browserul trebuie să caute fișierele pe drumul greu, întrebând DNS-ul și căutând o adresă [absolută](links.md#absolute-links). Așa paginile se încarcă mai repede și linkurile se scriu mai ușor.

## Pagina principală {#home-page}

Fișierul HTML pentru pagina principală a unui site trebuie să se numească **mereu** `index.html`. Asta pentru că un browser trimis la un server sau la un director caută mereu să arate un fișier cu numele ăsta, dacă nu i s-a spus anume alt fișier.

![Index.html într-o structură de fișiere](images/index-file.png)

De aceea, fișierul `index.html` trebuie pus mereu direct în directorul rădăcină, nu într-un subfolder.

O paranteză: orice folder poate avea propriul fișier `index.html`, iar un browser trimis la acel folder, fără să i se spună un fișier anume, va arăta `index.html`. De exemplu, dacă un browser ar fi trimis la `https://site.com/folder`, ar arăta `https://site.com/folder/index.html`, dacă există un fișier `index.html`.

## Subfoldere {#subfolders}

Un proiect de site poate avea oricâte subfoldere / subdirectoare vrea autorul. De exemplu, se obișnuiește să se folosească un subfolder pentru toate pozele proiectului. Dar orice grup de pagini sau de alte fișiere poate sta într-un subfolder, sau chiar în subfoldere puse unul în altul.

![Un subfolder într-o structură de fișiere](images/subfolder.png)

Ca să arăți spre un fișier dintr-un subfolder, **calea fișierului** (locul fișierului, scris) trebuie să conțină numele folderului, urmat de o bară: `subfolder/file.html`. Dacă sunt mai multe foldere, fiecare se scrie la fel: `subfolder/sub-subfolder/file.html`.

## Folderele părinte {#parent-folders}

Ca să arăți spre un folder care e *părintele* folderului în care se află fișierul curent, scrii în cale două puncte și o bară (`../`): asta înseamnă un pas în sus în arborele de fișiere. Așa că `../file.html` arată spre un fișier aflat cu un folder mai *sus* decât fișierul în care e scrisă calea.

Ca să urci mai multe foldere, repeți același tipar de câte ori e nevoie: `../../../file.html` arată spre un fișier aflat cu trei foldere mai sus decât fișierul în care e scris.

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-structure)
