# Git distribuit {#distributed-git}

Acum că ai un repository Git remote pus pe picioare ca punct central în care toți programatorii își pot pune codul în comun, și că te descurci cu comenzile Git de bază într-un flux de lucru local, o să vezi cum să folosești câteva dintre fluxurile de lucru distribuite pe care ți le oferă Git.

În capitolul acesta o să vezi cum se lucrează cu Git într-un mediu distribuit, atât ca cel care contribuie, cât și ca cel care integrează.
Adică o să înveți cum să contribui cu cod la un proiect cu succes și cât mai ușor pentru tine și pentru maintainer-ul proiectului, dar și cum să întreții cu succes un proiect la care contribuie mai mulți programatori.

## 5.1 Fluxuri de lucru distribuite {#51-distributed-workflows}

Spre deosebire de sistemele centralizate de control al versiunilor (CVCS), natura distribuită a lui Git îți dă mult mai multă libertate în felul în care programatorii colaborează la proiecte.
În sistemele centralizate, fiecare programator e un nod care lucrează, mai mult sau mai puțin la egalitate cu ceilalți, cu un centru comun.
În Git însă, fiecare programator poate fi în același timp și nod, și centru; adică fiecare programator poate să contribuie cu cod la alte repository-uri, dar și să întrețină un repository public pe care alții își pot baza munca și la care pot contribui.
Asta deschide o gamă uriașă de fluxuri de lucru posibile pentru proiectul și/sau echipa ta, așa că o să trecem prin câteva tipare des întâlnite care profită de această libertate.
O să vedem punctele tari și posibilele puncte slabe ale fiecăruia; poți alege unul singur pe care să-l folosești sau poți combina câte ceva din fiecare.

### Fluxul de lucru centralizat {#centralized-workflow}

În sistemele centralizate există de obicei un singur model de colaborare, fluxul de lucru centralizat.
Un singur centru comun, sau *repository*, poate primi cod, și toată lumea își sincronizează munca cu el.
Mai mulți programatori sunt noduri (consumatori ai acelui centru) și se sincronizează cu acel loc central.

![Flux de lucru centralizat](pictures/centralized_workflow.png "Figura 53. Flux de lucru centralizat")

Asta înseamnă că, dacă doi programatori clonează din centru și amândoi fac modificări, primul care își trimite modificările înapoi cu push o poate face fără probleme.
Al doilea programator trebuie să facă întâi merge cu munca primului înainte să dea push, ca să nu suprascrie modificările primului programator.
Ideea asta e la fel de valabilă în Git ca în Subversion (sau în orice CVCS), iar modelul acesta merge perfect în Git.

Dacă în firma sau echipa ta te-ai obișnuit deja cu un flux de lucru centralizat, poți continua liniștit să-l folosești și cu Git.
Pur și simplu faci un singur repository și le dai tuturor din echipă drept de push; Git nu-i va lăsa pe utilizatori să-și suprascrie munca unul altuia.

Să zicem că John și Jessica încep amândoi să lucreze în același timp.
John își termină modificarea și dă push pe server.
Apoi Jessica încearcă să-și dea push la modificări, dar serverul le respinge.
I se spune că încearcă să dea push unor modificări care nu sunt fast-forward și că nu va putea face asta până nu face fetch și merge.
Fluxul acesta de lucru îi atrage pe mulți pentru că e un tipar pe care mulți îl cunosc și cu care se simt în largul lor.

Și nu e limitat la echipele mici.
Cu modelul de branch-uri al lui Git, sute de programatori pot lucra cu succes la un singur proiect, pe zeci de branch-uri în același timp.

### Fluxul de lucru cu manager de integrare {#integration-manager-workflow}

Pentru că Git îți permite să ai mai multe repository-uri remote, poți avea un flux de lucru în care fiecare programator are drept de scriere în propriul repository public și drept de citire în ale tuturor celorlalți.
Scenariul acesta include adesea un repository canonic, care reprezintă proiectul „oficial”.
Ca să contribui la proiect, îți faci propria clonă publică a proiectului și dai push la modificările tale în ea.
Apoi poți să-i trimiți maintainer-ului proiectului principal o cerere să-ți preia modificările.
Maintainer-ul îți poate adăuga apoi repository-ul ca remote, îți poate testa modificările local, le poate face merge în branch-ul lui și poate da push înapoi în repository-ul lui.
Procesul merge așa (vezi [Flux de lucru cu manager de integrare](#integration-manager)):

1. Maintainer-ul proiectului dă push în repository-ul lui public.
2. Cel care contribuie clonează repository-ul acela și face modificări.
3. Cel care contribuie dă push în propria copie publică.
4. Cel care contribuie îi trimite maintainer-ului un email în care îi cere să-i preia modificările.
5. Maintainer-ul adaugă repository-ul celui care contribuie ca remote și face merge local.
6. Maintainer-ul dă push la modificările cu merge în repository-ul principal.

![Flux de lucru cu manager de integrare](pictures/integration-manager.png "Figura 54. Flux de lucru cu manager de integrare")

Acesta e un flux de lucru foarte des întâlnit la uneltele bazate pe un centru comun, ca GitHub sau GitLab, unde e ușor să faci fork unui proiect și să dai push la modificările tale în fork-ul tău, ca să le vadă toată lumea.
Unul dintre marile avantaje ale acestei abordări e că poți continua să lucrezi, iar maintainer-ul repository-ului principal îți poate prelua modificările oricând.
Cei care contribuie nu trebuie să aștepte ca proiectul să le includă modificările. Fiecare parte poate lucra în ritmul ei.

### Fluxul de lucru cu dictator și locotenenți {#dictator-and-lieutenants-workflow}

Aceasta e o variantă a unui flux de lucru cu mai multe repository-uri.
E folosit în general de proiectele uriașe, cu sute de colaboratori; un exemplu celebru e kernelul Linux.
Diverși manageri de integrare se ocupă de anumite părți ale repository-ului; ei se numesc *locotenenți*.
Toți locotenenții au un singur manager de integrare, cunoscut drept dictatorul binevoitor.
Dictatorul binevoitor dă push din folderul lui într-un repository de referință, din care toți colaboratorii trebuie să facă pull.
Procesul merge așa (vezi [Flux de lucru cu dictator binevoitor](#benevolent-dictator)):

1. Programatorii obișnuiți lucrează pe branch-ul lor tematic și își fac rebase la muncă peste `master`.
   Branch-ul `master` e cel al repository-ului de referință, în care dă push dictatorul.
2. Locotenenții fac merge la branch-urile tematice ale programatorilor în branch-ul lor `master`.
3. Dictatorul face merge la branch-urile `master` ale locotenenților în branch-ul `master` al dictatorului.
4. La final, dictatorul dă push la acel branch `master` în repository-ul de referință, ca ceilalți programatori să-și poată face rebase peste el.

![Flux de lucru cu dictator binevoitor](pictures/benevolent-dictator.png "Figura 55. Flux de lucru cu dictator binevoitor")

Genul acesta de flux de lucru nu e des întâlnit, dar poate fi util în proiectele foarte mari sau în medii foarte ierarhice.
Îi permite liderului proiectului (dictatorul) să delege mare parte din muncă și să adune bucăți mari de cod în mai multe puncte înainte să le integreze.

### Tipare pentru gestionarea branch-urilor de cod sursă {#patterns-for-managing-source-code-branches}

> [!NOTE]
> Martin Fowler a scris un ghid, „Patterns for Managing Source Code Branches” (Tipare pentru gestionarea branch-urilor de cod sursă).
> Ghidul acoperă toate fluxurile de lucru Git des întâlnite și explică cum și când să le folosești.
> Are și o secțiune care compară frecvențele mari și mici de integrare.
>
> <https://martinfowler.com/articles/branching-patterns.html>

### Fluxurile de lucru pe scurt {#workflows-summary}

Acestea sunt câteva fluxuri de lucru des folosite, posibile cu un sistem distribuit ca Git, dar vezi că sunt posibile multe variații, ca să se potrivească fluxului tău de lucru din lumea reală.
Acum că (sperăm) poți să-ți dai seama ce combinație de fluxuri de lucru ți s-ar potrivi, o să trecem prin câteva exemple mai concrete despre cum îndeplinești principalele roluri din care se compun diferitele fluxuri.
În secțiunea următoare o să afli câteva tipare des întâlnite de a contribui la un proiect.

## 5.2 Cum contribui la un proiect {#52-contributing-to-a-project}

Principala dificultate când descrii cum să contribui la un proiect e că există nenumărate variante de a o face.
Pentru că Git e foarte flexibil, oamenii pot lucra împreună, și chiar lucrează, în multe feluri, așa că e greu de descris cum ar trebui să contribui. Fiecare proiect e un pic diferit.
Câteva dintre variabilele în joc sunt numărul de contributori activi, fluxul de lucru ales, dreptul tău de commit și, eventual, metoda de contribuție din exterior.

Prima variabilă e numărul de contributori activi. Câți utilizatori contribuie activ cu cod la proiectul acesta și cât de des?
În multe cazuri o să ai doi sau trei programatori cu câteva commit-uri pe zi, sau poate mai puține la proiectele cam adormite.
La firmele sau proiectele mai mari, numărul programatorilor poate ajunge la mii, cu sute sau mii de commit-uri care vin în fiecare zi.
Asta contează pentru că, cu cât sunt mai mulți programatori, cu atât dai de mai multe probleme ca să te asiguri că modificările tale se aplică curat sau pot primi ușor merge.
Modificările pe care le trimiți pot ajunge depășite sau grav stricate de munca la care s-a făcut merge cât timp tu lucrai sau cât timp modificările tale așteptau să fie aprobate sau aplicate.
Cum îți poți păstra codul mereu la zi și commit-urile valide?

Următoarea variabilă e fluxul de lucru folosit în proiect.
E centralizat, cu fiecare programator având același drept de scriere pe linia principală de cod?
Are proiectul un maintainer sau un manager de integrare care verifică toate patch-urile?
Toate patch-urile trec prin review de la colegi și sunt aprobate?
Ești și tu implicat în procesul acesta?
Există un sistem cu locotenenți și trebuie să le trimiți lor munca ta mai întâi?

Următoarea variabilă e dreptul tău de commit.
Fluxul de lucru de care ai nevoie ca să contribui la un proiect e foarte diferit dacă ai drept de scriere în proiect față de cazul în care nu ai.
Dacă nu ai drept de scriere, cum preferă proiectul să primească munca la care contribuie alții?
Are măcar vreo regulă pentru asta?
Câtă muncă trimiți o dată?
Cât de des contribui?

Toate întrebările acestea pot influența cum contribui eficient la un proiect și ce fluxuri de lucru sunt preferate sau disponibile pentru tine.
O să trecem prin aspecte ale fiecăreia într-o serie de cazuri de utilizare, de la simplu la mai complex; din exemplele acestea ar trebui să-ți poți construi în practică fluxurile de lucru concrete de care ai nevoie.

### Reguli pentru commit-uri {#commit-guidelines}

Înainte să ne uităm la cazurile de utilizare concrete, o scurtă notă despre mesajele de commit.
Dacă ai un set bun de reguli pentru crearea commit-urilor și te ții de el, lucrul cu Git și colaborarea cu alții devin mult mai ușoare.
Proiectul Git are un document care adună o serie de sfaturi bune pentru crearea commit-urilor din care trimiți patch-uri. Îl poți citi în codul sursă al lui Git, în fișierul `Documentation/SubmittingPatches`.

În primul rând, ce trimiți n-ar trebui să conțină erori de spații albe (whitespace).
Git îți dă un mod ușor de a verifica asta. Înainte să faci commit, rulează `git diff --check`, care găsește posibilele erori de spații albe și ți le listează.

![Ieșirea lui \`git diff --check\`](pictures/git-diff-check.png "Figura 56. Ieșirea lui git diff --check")

Dacă rulezi comanda asta înainte să faci commit, îți poți da seama dacă ești pe cale să salvezi într-un commit probleme de spații albe care i-ar putea enerva pe ceilalți programatori.

Apoi, încearcă să faci din fiecare commit un set de modificări separat din punct de vedere logic.
Dacă poți, încearcă să-ți faci modificările ușor de digerat. Nu scrie cod un weekend întreg la cinci probleme diferite ca să le trimiți luni pe toate într-un singur commit uriaș.
Chiar dacă nu faci commit în weekend, folosește luni zona de staging ca să-ți împarți munca în cel puțin un commit pe problemă, cu un mesaj util la fiecare commit.
Dacă unele modificări ating același fișier, încearcă să folosești `git add --patch` ca să pui în staging doar o parte din fișiere (explicat pe larg în [Staging interactiv](git-tools.md#72-interactive-staging)).
Snapshot-ul proiectului din vârful branch-ului e identic fie că faci un commit, fie cinci, atâta timp cât toate modificările sunt adăugate la un moment dat, așa că încearcă să le faci viața mai ușoară colegilor programatori când trebuie să se uite peste modificările tale.

Abordarea asta face și mai ușor să scoți sau să anulezi (revert) unul dintre seturile de modificări, dacă ai nevoie mai târziu.
[Rescrierea istoricului](git-tools.md#76-rewriting-history) descrie o serie de trucuri Git utile pentru rescrierea istoricului și pentru pusul interactiv al fișierelor în staging. Folosește uneltele acestea ca să-ți construiești un istoric curat și ușor de înțeles înainte să trimiți munca altcuiva.

Ultimul lucru de ținut minte e mesajul de commit.
Dacă îți faci obiceiul să scrii mesaje de commit de calitate, folosirea lui Git și colaborarea prin el devin mult mai ușoare.
Ca regulă generală, mesajele tale ar trebui să înceapă cu un singur rând de cel mult vreo 50 de caractere, care descrie concis setul de modificări, urmat de un rând gol, urmat de o explicație mai detaliată.
Proiectul Git cere ca explicația mai detaliată să includă motivul modificării și să compare implementarea ei cu comportamentul de dinainte. E o regulă bună de urmat.
Scrie mesajul de commit la imperativ, ca pe o comandă: „Fix bug” și nu „Fixed bug” sau „Fixes bug.”
Iată un șablon pe care îl poți urma, pe care l-am adaptat puțin după unul [scris inițial de Tim Pope](https://tbaggery.com/2008/04/19/a-note-about-git-commit-messages.html):

```text
Capitalized, short (50 chars or less) summary

More detailed explanatory text, if necessary.  Wrap it to about 72
characters or so.  In some contexts, the first line is treated as the
subject of an email and the rest of the text as the body.  The blank
line separating the summary from the body is critical (unless you omit
the body entirely); tools like rebase will confuse you if you run the
two together.

Write your commit message in the imperative: "Fix bug" and not "Fixed bug"
or "Fixes bug."  This convention matches up with commit messages generated
by commands like git merge and git revert.

Further paragraphs come after blank lines.

- Bullet points are okay, too

- Typically a hyphen or asterisk is used for the bullet, followed by a
  single space, with blank lines in between, but conventions vary here

- Use a hanging indent
```

Dacă toate mesajele tale de commit urmează modelul acesta, lucrurile vor fi mult mai ușoare pentru tine și pentru programatorii cu care colaborezi.
Proiectul Git are mesaje de commit bine formatate. Încearcă să rulezi `git log --no-merges` acolo, ca să vezi cum arată un istoric de commit-uri al unui proiect, frumos formatat.

> [!NOTE] Fă ce zicem, nu ce facem.
> Ca să fim scurți, multe dintre exemplele din cartea asta nu au mesaje de commit frumos formatate ca acesta; în schimb, folosim pur și simplu opțiunea `-m` a lui `git commit`.
>
> Pe scurt, fă ce zicem, nu ce facem.

### Echipă mică privată {#private-small-team}

Cea mai simplă configurație de care probabil o să dai e un proiect privat cu încă unul sau doi programatori.
„Privat”, în contextul acesta, înseamnă cu sursă închisă, inaccesibil lumii din afară.
Tu și ceilalți programatori aveți toți drept de push în repository.

În mediul acesta poți urma un flux de lucru asemănător cu cel pe care l-ai folosi cu Subversion sau cu alt sistem centralizat.
Ai în continuare avantaje precum commit-urile fără conexiune și lucrul mult mai simplu cu branch-uri și merge-uri, dar fluxul de lucru poate fi foarte asemănător; principala diferență e că merge-urile se fac pe client, nu pe server, în momentul commit-ului.
Hai să vedem cum ar putea arăta asta când doi programatori încep să lucreze împreună cu un repository comun.
Primul programator, John, clonează repository-ul, face o modificare și face commit local.
În exemplele acestea, mesajele de protocol au fost înlocuite cu `...`, ca să fie ceva mai scurte.

```console
# John's Machine
$ git clone john@githost:simplegit.git
Cloning into 'simplegit'...
...
$ cd simplegit/
$ vim lib/simplegit.rb
$ git commit -am 'Remove invalid default value'
[master 738ee87] Remove invalid default value
 1 files changed, 1 insertions(+), 1 deletions(-)
```

Al doilea programator, Jessica, face același lucru: clonează repository-ul și face commit la o modificare:

```console
# Jessica's Machine
$ git clone jessica@githost:simplegit.git
Cloning into 'simplegit'...
...
$ cd simplegit/
$ vim TODO
$ git commit -am 'Add reset task'
[master fbff5bc] Add reset task
 1 files changed, 1 insertions(+), 0 deletions(-)
```

Acum Jessica dă push la munca ei pe server, și merge foarte bine:

```console
# Jessica's Machine
$ git push origin master
...
To jessica@githost:simplegit.git
   1edee6b..fbff5bc  master -> master
```

Ultimul rând din ieșirea de mai sus arată un mesaj util primit înapoi de la operația de push.
Formatul de bază e `<oldref>..<newref> fromref -> toref`, unde `oldref` înseamnă referința veche, `newref` înseamnă referința nouă, `fromref` e numele referinței locale căreia i se dă push, iar `toref` e numele referinței remote care se actualizează.
O să vezi mai jos, în discuții, ieșiri asemănătoare, așa că o idee de bază despre ce înseamnă te va ajuta să înțelegi diversele stări ale repository-urilor.
Mai multe detalii găsești în documentația pentru [git-push](https://git-scm.com/docs/git-push).

Continuând exemplul, puțin mai târziu John face niște modificări, le face commit în repository-ul lui local și încearcă să le dea push pe același server:

```console
# John's Machine
$ git push origin master
To john@githost:simplegit.git
 ! [rejected]        master -> master (non-fast forward)
error: failed to push some refs to 'john@githost:simplegit.git'
```

În cazul acesta, push-ul lui John eșuează din cauza push-ului făcut mai devreme de Jessica cu modificările *ei*.
E important mai ales să înțelegi asta dacă ești obișnuit cu Subversion, pentru că o să observi că cei doi programatori n-au modificat același fișier.
Deși Subversion face automat un astfel de merge pe server dacă se modifică fișiere diferite, în Git trebuie să faci *întâi* merge la commit-uri local.
Cu alte cuvinte, John trebuie întâi să facă fetch la modificările upstream ale Jessicăi și să le facă merge în repository-ul lui local, înainte să i se permită să dea push.

Ca prim pas, John face fetch la munca Jessicăi (asta doar *aduce* munca upstream a Jessicăi, nu-i face încă merge în munca lui John):

```console
$ git fetch origin
...
From john@githost:simplegit
 + 049d078...fbff5bc master     -> origin/master
```

În acest moment, repository-ul local al lui John arată cam așa:

![Istoricul divergent al lui John](pictures/small-team-1.png "Figura 57. Istoricul divergent al lui John")

Acum John poate face merge la munca Jessicăi, pe care a adus-o cu fetch, în propria lui muncă locală:

```console
$ git merge origin/master
Merge made by the 'recursive' strategy.
 TODO |    1 +
 1 files changed, 1 insertions(+), 0 deletions(-)
```

Atâta timp cât merge-ul local merge fără probleme, istoricul actualizat al lui John va arăta acum așa:

![Repository-ul lui John după merge cu \`origin/master\`](pictures/small-team-2.png "Figura 58. Repository-ul lui John după merge cu origin/master")

În acest moment, John poate vrea să testeze codul nou, ca să se asigure că nimic din munca Jessicăi nu-i afectează munca lui și, dacă totul pare în regulă, poate în sfârșit să dea push pe server la munca nouă, cu merge-ul făcut:

```console
$ git push origin master
...
To john@githost:simplegit.git
   fbff5bc..72bbc59  master -> master
```

La final, istoricul de commit-uri al lui John va arăta așa:

![Istoricul lui John după push pe serverul \`origin\`](pictures/small-team-3.png "Figura 59. Istoricul lui John după push pe serverul origin")

Între timp, Jessica a creat un branch tematic nou, numit `issue54`, și a făcut trei commit-uri pe el.
N-a făcut încă fetch la modificările lui John, așa că istoricul ei de commit-uri arată așa:

![Branch-ul tematic al Jessicăi](pictures/small-team-4.png "Figura 60. Branch-ul tematic al Jessicăi")

Deodată, Jessica află că John a dat push pe server la ceva muncă nouă și vrea să se uite la ea, așa că poate aduce de pe server tot conținutul nou pe care încă nu-l are cu:

```console
# Jessica's Machine
$ git fetch origin
...
From jessica@githost:simplegit
   fbff5bc..72bbc59  master     -> origin/master
```

Asta aduce munca la care John a dat push între timp.
Istoricul Jessicăi arată acum așa:

![Istoricul Jessicăi după fetch la modificările lui John](pictures/small-team-5.png "Figura 61. Istoricul Jessicăi după fetch la modificările lui John")

Jessica crede că branch-ul ei tematic e gata, dar vrea să știe ce parte din munca lui John, adusă cu fetch, trebuie să o facă merge în munca ei, ca să poată da push.
Rulează `git log` ca să afle:

```console
$ git log --no-merges issue54..origin/master
commit 738ee872852dfaa9d6634e0dea7a324040193016
Author: John Smith <jsmith@example.com>
Date:   Fri May 29 16:01:27 2009 -0700

   Remove invalid default value
```

Sintaxa `issue54..origin/master` e un filtru pentru log care îi cere lui Git să afișeze doar commit-urile care sunt pe al doilea branch (în cazul acesta `origin/master`) și care nu sunt pe primul branch (în cazul acesta `issue54`).
O să trecem pe larg prin sintaxa asta în [Intervale de commit-uri](git-tools.md#commit-ranges).

Din ieșirea de mai sus vedem că există un singur commit făcut de John căruia Jessica nu i-a făcut merge în munca ei locală.
Dacă face merge cu `origin/master`, acela e singurul commit care îi va modifica munca locală.

Acum Jessica poate face merge la munca ei tematică în branch-ul ei `master`, poate face merge la munca lui John (`origin/master`) în branch-ul ei `master` și apoi poate da din nou push pe server.

Mai întâi (după ce a făcut commit la toată munca de pe branch-ul ei tematic `issue54`), Jessica trece înapoi pe branch-ul ei `master`, ca să se pregătească să integreze toată munca asta:

```console
$ git checkout master
Switched to branch 'master'
Your branch is behind 'origin/master' by 2 commits, and can be fast-forwarded.
```

Jessica poate face merge întâi fie cu `origin/master`, fie cu `issue54`. Amândouă sunt upstream, așa că ordinea nu contează.
Snapshot-ul final ar trebui să fie identic indiferent de ordinea pe care o alege; doar istoricul va fi diferit.
Ea alege să facă merge întâi cu branch-ul `issue54`:

```console
$ git merge issue54
Updating fbff5bc..4af4298
Fast forward
 README           |    1 +
 lib/simplegit.rb |    6 +++++-
 2 files changed, 6 insertions(+), 1 deletions(-)
```

Nu apare nicio problemă; cum vezi, a fost un simplu merge fast-forward.
Acum Jessica încheie procesul de merge local făcând merge la munca lui John adusă mai devreme cu fetch, care stă în branch-ul `origin/master`:

```console
$ git merge origin/master
Auto-merging lib/simplegit.rb
Merge made by the 'recursive' strategy.
 lib/simplegit.rb |    2 +-
 1 files changed, 1 insertions(+), 1 deletions(-)
```

Totul primește merge curat, iar istoricul Jessicăi arată acum așa:

![Istoricul Jessicăi după merge cu modificările lui John](pictures/small-team-6.png "Figura 62. Istoricul Jessicăi după merge cu modificările lui John")

Acum `origin/master` poate fi atins din branch-ul `master` al Jessicăi, așa că ar trebui să poată da push cu succes (presupunând că John n-a mai dat push la și mai multe modificări între timp):

```console
$ git push origin master
...
To jessica@githost:simplegit.git
   72bbc59..8059c15  master -> master
```

Fiecare programator a făcut câteva commit-uri și a făcut cu succes merge la munca celuilalt.

![Istoricul Jessicăi după ce a dat push pe server la toate modificările](pictures/small-team-7.png "Figura 63. Istoricul Jessicăi după ce a dat push pe server la toate modificările")

Acesta e unul dintre cele mai simple fluxuri de lucru.
Lucrezi o vreme (în general pe un branch tematic) și faci merge la munca aceea în branch-ul tău `master` când e gata de integrat.
Când vrei să împarți munca aceea cu alții, faci fetch și merge cu `origin/master` în `master`-ul tău, dacă s-a schimbat, și la final dai push în branch-ul `master` de pe server.
Succesiunea generală arată cam așa:

![Succesiunea generală a pașilor într-un flux de lucru Git simplu, cu mai mulți programatori](pictures/small-team-flow.png "Figura 64. Succesiunea generală a pașilor într-un flux de lucru Git simplu, cu mai mulți programatori")

### Echipă privată, cu manager {#private-managed-team}

În scenariul următor o să te uiți la rolurile celor care contribuie într-un grup privat mai mare.
O să înveți cum să lucrezi într-un mediu în care grupuri mici colaborează la funcționalități, iar apoi contribuțiile acestor echipe sunt integrate de altcineva.

Să zicem că John și Jessica lucrează împreună la o funcționalitate (s-o numim „featureA”), în timp ce Jessica și un al treilea programator, Josie, lucrează la a doua (să zicem „featureB”).
În cazul acesta, firma folosește un fel de flux de lucru cu manager de integrare, în care munca grupurilor e integrată doar de anumiți ingineri, iar branch-ul `master` din repo-ul principal poate fi actualizat doar de acești ingineri.
În scenariul acesta, toată munca se face pe branch-uri ale echipelor și e adunată la un loc mai târziu de cei care integrează.

Hai să urmărim fluxul de lucru al Jessicăi în timp ce lucrează la cele două funcționalități ale ei, colaborând în paralel cu doi programatori diferiți în mediul acesta.
Presupunând că are deja repository-ul clonat, ea decide să lucreze întâi la `featureA`.
Își creează un branch nou pentru funcționalitate și lucrează puțin pe el:

```console
# Jessica's Machine
$ git checkout -b featureA
Switched to a new branch 'featureA'
$ vim lib/simplegit.rb
$ git commit -am 'Add limit to log function'
[featureA 3300904] Add limit to log function
 1 files changed, 1 insertions(+), 1 deletions(-)
```

În acest moment trebuie să-și împartă munca cu John, așa că dă push pe server la commit-urile de pe branch-ul ei `featureA`.
Jessica nu are drept de push pe branch-ul `master` (doar cei care integrează au), așa că trebuie să dea push pe alt branch ca să colaboreze cu John:

```console
$ git push -u origin featureA
...
To jessica@githost:simplegit.git
 * [new branch]      featureA -> featureA
```

Jessica îi trimite lui John un email ca să-i spună că a dat push la ceva muncă pe un branch numit `featureA` și că acum se poate uita la ea.
Cât așteaptă părerea lui John, Jessica decide să înceapă să lucreze la `featureB` cu Josie.
Pentru început, pornește un branch nou pentru funcționalitate, pe baza branch-ului `master` de pe server:

```console
# Jessica's Machine
$ git fetch origin
$ git checkout -b featureB origin/master
Switched to a new branch 'featureB'
```

Acum Jessica face câteva commit-uri pe branch-ul `featureB`:

```console
$ vim lib/simplegit.rb
$ git commit -am 'Make ls-tree function recursive'
[featureB e5b0fdc] Make ls-tree function recursive
 1 files changed, 1 insertions(+), 1 deletions(-)
$ vim lib/simplegit.rb
$ git commit -am 'Add ls-files'
[featureB 8512791] Add ls-files
 1 files changed, 5 insertions(+), 0 deletions(-)
```

Repository-ul Jessicăi arată acum așa:

![Istoricul inițial de commit-uri al Jessicăi](pictures/managed-team-1.png "Figura 65. Istoricul inițial de commit-uri al Jessicăi")

E gata să dea push la munca ei, dar primește un email de la Josie, care îi spune că un branch cu ceva muncă de început la „featureB” a primit deja push pe server, ca branch-ul `featureBee`.
Jessica trebuie să facă merge cu modificările acelea în ale ei înainte să-și poată da push la muncă pe server.
Mai întâi, Jessica face fetch la modificările lui Josie cu `git fetch`:

```console
$ git fetch origin
...
From jessica@githost:simplegit
 * [new branch]      featureBee -> origin/featureBee
```

Presupunând că Jessica e încă pe branch-ul `featureB` pe care a făcut checkout, acum poate face merge la munca lui Josie în branch-ul acesta cu `git merge`:

```console
$ git merge origin/featureBee
Auto-merging lib/simplegit.rb
Merge made by the 'recursive' strategy.
 lib/simplegit.rb |    4 ++++
 1 files changed, 4 insertions(+), 0 deletions(-)
```

În acest moment, Jessica vrea să dea push înapoi pe server la toată munca asta la „featureB”, cu merge-ul făcut, dar nu vrea pur și simplu să dea push la propriul ei branch `featureB`.
Mai degrabă, pentru că Josie a pornit deja un branch upstream `featureBee`, Jessica vrea să dea push pe *acel* branch, ceea ce face cu:

```console
$ git push -u origin featureB:featureBee
...
To jessica@githost:simplegit.git
   fba9af8..cd685d1  featureB -> featureBee
```

Asta se numește *refspec*.
Vezi [Refspec-ul](git-internals.md#105-the-refspec) pentru o discuție mai detaliată despre refspec-urile Git și despre diversele lucruri pe care le poți face cu ele.
Observă și flag-ul `-u`; e prescurtarea de la `--set-upstream`, care configurează branch-urile ca să-ți fie mai ușor să dai push și pull mai târziu.

Deodată, Jessica primește un email de la John, care îi spune că a dat push la niște modificări pe branch-ul `featureA` la care colaborează și o roagă pe Jessica să se uite la ele.
Din nou, Jessica rulează un simplu `git fetch` ca să aducă de pe server *tot* conținutul nou, inclusiv (bineînțeles) cea mai recentă muncă a lui John:

```console
$ git fetch origin
...
From jessica@githost:simplegit
   3300904..aad881d  featureA   -> origin/featureA
```

Jessica poate afișa log-ul cu munca nouă a lui John comparând conținutul branch-ului `featureA` abia adus cu fetch cu copia ei locală a aceluiași branch:

```console
$ git log featureA..origin/featureA
commit aad881d154acdaeb2b6b18ea0e827ed8a6d671e6
Author: John Smith <jsmith@example.com>
Date:   Fri May 29 19:57:33 2009 -0700

    Increase log output to 30 from 25
```

Dacă Jessicăi îi place ce vede, poate face merge la munca nouă a lui John în branch-ul ei local `featureA` cu:

```console
$ git checkout featureA
Switched to branch 'featureA'
$ git merge origin/featureA
Updating 3300904..aad881d
Fast forward
 lib/simplegit.rb |   10 +++++++++-
1 files changed, 9 insertions(+), 1 deletions(-)
```

La final, Jessica poate vrea să facă câteva mici modificări la tot conținutul acesta cu merge-ul făcut, așa că e liberă să le facă, să le facă commit pe branch-ul ei local `featureA` și să dea push înapoi pe server la rezultatul final:

```console
$ git commit -am 'Add small tweak to merged content'
[featureA 774b3ed] Add small tweak to merged content
 1 files changed, 1 insertions(+), 1 deletions(-)
$ git push
...
To jessica@githost:simplegit.git
   3300904..774b3ed  featureA -> featureA
```

Istoricul de commit-uri al Jessicăi arată acum cam așa:

![Istoricul Jessicăi după commit-uri pe un branch de funcționalitate](pictures/managed-team-2.png "Figura 66. Istoricul Jessicăi după commit-uri pe un branch de funcționalitate")

La un moment dat, Jessica, Josie și John îi anunță pe cei care integrează că branch-urile `featureA` și `featureBee` de pe server sunt gata de integrat în linia principală.
După ce cei care integrează fac merge la aceste branch-uri în linia principală, un fetch va aduce noul commit de merge, iar istoricul va arăta așa:

![Istoricul Jessicăi după merge-ul ambelor ei branch-uri tematice](pictures/managed-team-3.png "Figura 67. Istoricul Jessicăi după merge-ul ambelor ei branch-uri tematice")

Multe grupuri trec la Git pentru această posibilitate de a avea mai multe echipe care lucrează în paralel, cu merge la diferitele linii de lucru târziu în proces.
Faptul că grupuri mai mici dintr-o echipă pot colabora prin branch-uri remote fără să fie nevoie neapărat să implice sau să încurce toată echipa e un avantaj uriaș al lui Git.
Succesiunea fluxului de lucru pe care l-ai văzut aici arată cam așa:

![Succesiunea de bază a acestui flux de lucru cu echipă cu manager](pictures/managed-team-flow.png "Figura 68. Succesiunea de bază a acestui flux de lucru cu echipă cu manager")

### Proiect public cu fork {#forked-public-project}

Contribuția la proiectele publice e un pic diferită.
Pentru că nu ai permisiunea să actualizezi direct branch-urile proiectului, trebuie să le duci munca maintainer-ilor pe altă cale.
Primul exemplu descrie contribuția prin fork, pe serviciile de hosting Git care fac fork-ul ușor.
Multe site-uri de hosting au asta (printre ele GitHub, BitBucket, repo.or.cz și altele), iar mulți maintaineri de proiecte se așteaptă la stilul acesta de contribuție.
Secțiunea următoare se ocupă de proiectele care preferă să primească patch-urile prin email.

Mai întâi, probabil o să vrei să clonezi repository-ul principal, să creezi un branch tematic pentru patch-ul sau seria de patch-uri cu care plănuiești să contribui și să lucrezi acolo.
Succesiunea arată, în mare, așa:

```console
$ git clone <url>
$ cd project
$ git checkout -b featureA
  ... work ...
$ git commit
  ... work ...
$ git commit
```

> [!NOTE]
> Poate vrei să folosești `rebase -i` ca să-ți comprimi (squash) munca într-un singur commit sau ca să rearanjezi munca din commit-uri, ca maintainer-ului să-i fie mai ușor să se uite peste patch. Vezi [Rescrierea istoricului](git-tools.md#76-rewriting-history) pentru mai multe informații despre rebase-ul interactiv.

Când ai terminat munca pe branch și ești gata să le-o dai înapoi maintainer-ilor, mergi pe pagina proiectului original și apasă butonul „Fork”, ca să-ți creezi propriul fork al proiectului, în care poți scrie.
Apoi trebuie să adaugi URL-ul acestui repository ca remote nou al repository-ului tău local; în exemplul acesta, hai să-l numim `myfork`:

```console
$ git remote add myfork <url>
```

Apoi trebuie să dai push la munca ta nouă în acest repository.
Cel mai simplu e să dai push în repository-ul tău fork la branch-ul tematic la care lucrezi, în loc să faci merge la munca aceea în branch-ul tău `master` și să dai push la el.
Motivul e că, dacă munca ta nu e acceptată sau e preluată cu cherry-pick, nu trebuie să-ți dai înapoi branch-ul `master` (operația `cherry-pick` a lui Git e explicată mai pe larg în [Fluxuri de lucru cu rebase și cherry-pick](#rebasing-and-cherry-picking-workflows)).
Dacă maintainerii îți preiau munca cu `merge`, `rebase` sau `cherry-pick`, până la urmă o s-o primești oricum înapoi când faci pull din repository-ul lor.

Oricum ar fi, poți să dai push la munca ta cu:

```console
$ git push -u myfork featureA
```

După ce munca ta a primit push în fork-ul tău al repository-ului, trebuie să-i anunți pe maintainerii proiectului original că ai muncă la care ai vrea să facă merge.
Asta se numește adesea *pull request*, iar o astfel de cerere o generezi de obicei fie prin site (GitHub are propriul mecanism de „Pull Request”, prin care o să trecem în [GitHub](github.md)), fie poți rula comanda `git request-pull` și să-i trimiți manual pe email maintainer-ului proiectului ieșirea ei.

Comanda `git request-pull` primește branch-ul de bază în care vrei să ți se preia branch-ul tematic și URL-ul repository-ului Git din care vrei să-l preia, și produce un rezumat al tuturor modificărilor pe care ceri să fie preluate.
De exemplu, dacă Jessica vrea să-i trimită lui John un pull request și a făcut două commit-uri pe branch-ul tematic la care tocmai a dat push, poate rula asta:

```console
$ git request-pull origin/master myfork
The following changes since commit 1edee6b1d61823a2de3b09c160d7080b8d1b3a40:
Jessica Smith (1):
        Create new function

are available in the git repository at:

  https://githost/simplegit.git featureA

Jessica Smith (2):
      Add limit to log function
      Increase log output to 30 from 25

 lib/simplegit.rb |   10 +++++++++-
 1 files changed, 9 insertions(+), 1 deletions(-)
```

Ieșirea asta i se poate trimite maintainer-ului. Îi spune din ce punct s-a desprins munca, rezumă commit-urile și arată de unde trebuie preluată munca nouă.

La un proiect al cărui maintainer nu ești, e în general mai simplu să ai un branch ca `master` care urmărește mereu `origin/master` și să lucrezi pe branch-uri tematice, pe care le poți arunca ușor dacă sunt respinse.
Dacă ții temele de lucru separate pe branch-uri tematice, îți e și mai ușor să-ți faci rebase la muncă dacă vârful repository-ului principal s-a mutat între timp și commit-urile tale nu se mai aplică curat.
De exemplu, dacă vrei să trimiți proiectului o a doua temă de lucru, nu continua să lucrezi pe branch-ul tematic la care tocmai ai dat push. Pornește din nou de la branch-ul `master` al repository-ului principal:

```console
$ git checkout -b featureB origin/master
  ... work ...
$ git commit
$ git push myfork featureB
$ git request-pull origin/master myfork
  ... email generated request pull to maintainer ...
$ git fetch origin
```

Acum fiecare dintre temele tale stă în propriul compartiment (asemănător unei cozi de patch-uri), pe care îl poți rescrie, îi poți face rebase și îl poți modifica fără ca temele să se încurce sau să depindă una de alta, așa:

![Istoricul inițial de commit-uri, cu munca la \`featureB\`](pictures/public-small-1.png "Figura 69. Istoricul inițial de commit-uri, cu munca la featureB")

Să zicem că maintainer-ul proiectului a preluat o grămadă de alte patch-uri și ți-a încercat primul branch, dar acesta nu mai primește merge curat.
În cazul acesta, poți încerca să faci rebase la branch-ul acela peste `origin/master`, să rezolvi conflictele în locul maintainer-ului și apoi să-ți retrimiți modificările:

```console
$ git checkout featureA
$ git rebase origin/master
$ git push -f myfork featureA
```

Asta îți rescrie istoricul, care arată acum ca în [Istoricul de commit-uri după munca la `featureA`](#public-small-2).

![Istoricul de commit-uri după munca la \`featureA\`](pictures/public-small-2.png "Figura 70. Istoricul de commit-uri după munca la featureA")

Pentru că ai făcut rebase la branch, trebuie să dai `-f` comenzii push, ca să poți înlocui branch-ul `featureA` de pe server cu un commit care nu e un descendent al lui.
O alternativă ar fi să dai push la munca asta nouă pe un alt branch de pe server (numit poate `featureAv2`).

Hai să ne uităm la încă un scenariu posibil: maintainer-ul s-a uitat la munca de pe al doilea branch al tău și îi place ideea, dar ar vrea să schimbi un detaliu de implementare.
Profiți de ocazie și ca să muți munca astfel încât să pornească de la branch-ul `master` actual al proiectului.
Pornești un branch nou pe baza branch-ului `origin/master` actual, comprimi (squash) acolo modificările din `featureB`, rezolvi eventualele conflicte, faci schimbarea de implementare și apoi dai push la toate astea ca branch nou:

```console
$ git checkout -b featureBv2 origin/master
$ git merge --squash featureB
  ... change implementation ...
$ git commit
$ git push myfork featureBv2
```

Opțiunea `--squash` ia toată munca de pe branch-ul cu care faci merge și o comprimă într-un singur set de modificări, producând starea repository-ului ca și cum ar fi avut loc un merge adevărat, dar fără să facă de fapt un commit de merge.
Asta înseamnă că viitorul tău commit va avea un singur părinte și îți permite să aduci toate modificările de pe alt branch, apoi să mai faci modificări înainte să înregistrezi commit-ul nou.
Și opțiunea `--no-commit` poate fi utilă ca să amâni commit-ul de merge, în cazul procesului de merge obișnuit.

În acest moment îl poți anunța pe maintainer că ai făcut modificările cerute și că le poate găsi pe branch-ul tău `featureBv2`.

![Istoricul de commit-uri după munca la \`featureBv2\`](pictures/public-small-3.png "Figura 71. Istoricul de commit-uri după munca la featureBv2")

### Proiect public prin email {#public-project-over-email}

Multe proiecte au proceduri stabilite pentru primirea patch-urilor. Va trebui să verifici regulile fiecărui proiect, pentru că diferă.
Pentru că există câteva proiecte mai vechi și mai mari care primesc patch-uri printr-o listă de email a programatorilor (mailing list), o să trecem acum printr-un exemplu de felul acesta.

Fluxul de lucru e asemănător cu cazul de utilizare anterior. Creezi branch-uri tematice pentru fiecare serie de patch-uri la care lucrezi.
Diferența e felul în care le trimiți proiectului.
În loc să faci fork proiectului și să dai push în propria versiune în care poți scrie, generezi versiuni de email ale fiecărei serii de commit-uri și le trimiți pe email listei programatorilor:

```console
$ git checkout -b topicA
  ... work ...
$ git commit
  ... work ...
$ git commit
```

Acum ai două commit-uri pe care vrei să le trimiți pe listă.
Folosești `git format-patch` ca să generezi fișierele în format mbox pe care le poți trimite pe email listei. Comanda transformă fiecare commit într-un mesaj de email, cu primul rând din mesajul de commit drept subiect și restul mesajului, plus patch-ul pe care îl aduce commit-ul, drept conținut.
Partea bună e că aplicarea unui patch dintr-un email generat cu `format-patch` păstrează corect toate informațiile commit-ului.

```console
$ git format-patch -M origin/master
0001-add-limit-to-log-function.patch
0002-increase-log-output-to-30-from-25.patch
```

Comanda `format-patch` afișează numele fișierelor patch pe care le creează.
Opțiunea `-M` îi spune lui Git să caute redenumiri.
Fișierele ajung să arate așa:

```console
$ cat 0001-add-limit-to-log-function.patch
From 330090432754092d704da8e76ca5c05c198e71a8 Mon Sep 17 00:00:00 2001
From: Jessica Smith <jessica@example.com>
Date: Sun, 6 Apr 2008 10:17:23 -0700
Subject: [PATCH 1/2] Add limit to log function

Limit log functionality to the first 20

---
 lib/simplegit.rb |    2 +-
 1 files changed, 1 insertions(+), 1 deletions(-)

diff --git a/lib/simplegit.rb b/lib/simplegit.rb
index 76f47bc..f9815f1 100644
--- a/lib/simplegit.rb
+++ b/lib/simplegit.rb
@@ -14,7 +14,7 @@ class SimpleGit
   end

   def log(treeish = 'master')
-    command("git log #{treeish}")
+    command("git log -n 20 #{treeish}")
   end

   def ls_tree(treeish = 'master')
--
2.1.0
```

Poți și să modifici fișierele patch, ca să adaugi pentru lista de email mai multe informații pe care nu vrei să le vezi în mesajul de commit.
Dacă adaugi text între rândul `---` și începutul patch-ului (rândul `diff --git`), programatorii îl pot citi, dar conținutul acela e ignorat de procesul de aplicare a patch-ului.

Ca să trimiți asta pe email unei liste, poți fie să lipești fișierul în programul tău de email, fie să-l trimiți printr-un program din linia de comandă.
Lipirea textului cauzează adesea probleme de formatare, mai ales cu clienții „mai deștepți”, care nu păstrează cum trebuie sfârșiturile de linie și alte spații albe.
Din fericire, Git îți dă o unealtă care te ajută să trimiți patch-uri formatate corect prin IMAP, ceea ce s-ar putea să-ți fie mai ușor.
O să-ți arătăm cum trimiți un patch prin Gmail, care se întâmplă să fie clientul de email pe care îl cunoaștem cel mai bine; poți citi instrucțiuni detaliate pentru mai multe programe de email la sfârșitul fișierului `Documentation/SubmittingPatches` pomenit mai devreme, din codul sursă al lui Git.

Mai întâi trebuie să configurezi secțiunea imap din fișierul tău `~/.gitconfig`.
Poți seta fiecare valoare separat, cu o serie de comenzi `git config`, sau le poți adăuga de mână, dar la final fișierul tău de configurare ar trebui să arate cam așa:

```ini
[imap]
  folder = "[Gmail]/Drafts"
  host = imaps://imap.gmail.com
  user = user@gmail.com
  pass = YX]8g76G_2^sFbd
  port = 993
  sslverify = false
```

Dacă serverul tău IMAP nu folosește SSL, ultimele două rânduri probabil nu sunt necesare, iar valoarea pentru host va fi `imap://` în loc de `imaps://`.
După ce ai configurat asta, poți folosi `git imap-send` ca să pui seria de patch-uri în folderul Drafts (ciorne) al serverului IMAP indicat:

```console
$ cat *.patch |git imap-send
Resolving imap.gmail.com... ok
Connecting to [74.125.142.109]:993... ok
Logging in...
sending 2 messages
100% (2/2) done
```

În acest moment ar trebui să poți intra în folderul Drafts, să schimbi câmpul To cu lista de email căreia îi trimiți patch-ul, eventual să-l pui în CC pe maintainer sau pe cel care răspunde de secțiunea aceea, și să-l trimiți.

Poți trimite patch-urile și printr-un server SMTP.
Ca înainte, poți seta fiecare valoare separat, cu o serie de comenzi `git config`, sau le poți adăuga de mână în secțiunea sendemail din fișierul tău `~/.gitconfig`:

```ini
[sendemail]
  smtpencryption = tls
  smtpserver = smtp.gmail.com
  smtpuser = user@gmail.com
  smtpserverport = 587
```

După ce ai făcut asta, poți folosi `git send-email` ca să-ți trimiți patch-urile:

```console
$ git send-email *.patch
0001-add-limit-to-log-function.patch
0002-increase-log-output-to-30-from-25.patch
Who should the emails appear to be from? [Jessica Smith <jessica@example.com>]
Emails will be sent from: Jessica Smith <jessica@example.com>
Who should the emails be sent to? jessica@example.com
Message-ID to be used as In-Reply-To for the first email? y
```

Apoi Git varsă o grămadă de informații de log care arată cam așa, pentru fiecare patch pe care îl trimiți:

```text
(mbox) Adding cc: Jessica Smith <jessica@example.com> from
  \line 'From: Jessica Smith <jessica@example.com>'
OK. Log says:
Sendmail: /usr/sbin/sendmail -i jessica@example.com
From: Jessica Smith <jessica@example.com>
To: jessica@example.com
Subject: [PATCH 1/2] Add limit to log function
Date: Sat, 30 May 2009 13:29:15 -0700
Message-Id: <1243715356-61726-1-git-send-email-jessica@example.com>
X-Mailer: git-send-email 1.6.2.rc1.20.g8c5b.dirty
In-Reply-To: <y>
References: <y>

Result: OK
```

> [!TIP]
> Pentru ajutor la configurarea sistemului și a emailului, mai multe sfaturi și trucuri și un loc de joacă (sandbox) unde să trimiți pe email un patch de probă, intră pe [git-send-email.io](https://git-send-email.io).

### Rezumat {#summary}

În secțiunea aceasta am trecut prin mai multe fluxuri de lucru și am vorbit despre diferențele dintre a lucra ca parte dintr-o echipă mică la proiecte cu sursă închisă și a contribui la un proiect public mare.
Știi să verifici erorile de spații albe înainte să faci commit și poți scrie un mesaj de commit excelent.
Ai învățat cum să formatezi patch-uri și cum să le trimiți pe email unei liste a programatorilor.
Am vorbit și despre cum te descurci cu merge-urile în contextul diferitelor fluxuri de lucru.
Acum ești bine pregătit să colaborezi la orice proiect.

Mai departe o să vezi cum se lucrează pe cealaltă față a monedei: întreținerea unui proiect Git.
O să înveți cum să fii un dictator binevoitor sau un manager de integrare.

## 5.3 Cum întreții un proiect {#53-maintaining-a-project}

Pe lângă faptul că știi cum să contribui eficient la un proiect, probabil o să ai nevoie să știi și cum să întreții unul.
Asta poate însemna să primești și să aplici patch-uri generate cu `format-patch` și trimise ție pe email, sau să integrezi modificări de pe branch-urile remote ale repository-urilor pe care le-ai adăugat ca remote-uri în proiectul tău.
Fie că întreții un repository canonic, fie că vrei să ajuți verificând sau aprobând patch-uri, trebuie să știi cum să primești munca într-un mod cât mai limpede pentru ceilalți care contribuie și pe care să-l poți susține pe termen lung.

### Lucrul pe branch-uri tematice {#working-in-topic-branches}

Când te gândești să integrezi muncă nouă, e în general o idee bună s-o încerci pe un *branch tematic*, un branch temporar făcut special ca să încerci munca aceea nouă.
Așa, e ușor să ajustezi un patch separat și să-l lași deoparte dacă nu merge, până ai timp să revii la el.
Dacă dai branch-ului un nume simplu, după tema muncii pe care o încerci, cum ar fi `ruby_client` sau ceva la fel de descriptiv, ți-l poți aminti ușor dacă trebuie să-l abandonezi o vreme și să revii mai târziu.
Maintainer-ul proiectului Git obișnuiește să pună și un spațiu de nume (namespace) acestor branch-uri, ca `sc/ruby_client`, unde `sc` e prescurtarea persoanei care a contribuit cu munca.
Cum îți amintești, poți crea branch-ul pe baza branch-ului tău `master` așa:

```console
$ git branch sc/ruby_client master
```

Sau, dacă vrei să și treci imediat pe el, poți folosi opțiunea `checkout -b`:

```console
$ git checkout -b sc/ruby_client master
```

Acum ești gata să adaugi pe acest branch tematic munca primită și să decizi dacă vrei să-i faci merge în branch-urile tale pe termen mai lung.

### Aplicarea patch-urilor primite pe email {#applying-patches-from-email}

Dacă primești pe email un patch pe care trebuie să-l integrezi în proiect, trebuie să-l aplici pe branch-ul tău tematic ca să-l evaluezi.
Există două feluri de a aplica un patch primit pe email: cu `git apply` sau cu `git am`.

#### Aplicarea unui patch cu `apply` {#applying-a-patch-with-apply}

Dacă ai primit patch-ul de la cineva care l-a generat cu `git diff` sau cu o variantă a comenzii Unix `diff` (lucru nerecomandat; vezi secțiunea următoare), îl poți aplica cu comanda `git apply`.
Presupunând că ai salvat patch-ul în `/tmp/patch-ruby-client.patch`, îl poți aplica așa:

```console
$ git apply /tmp/patch-ruby-client.patch
```

Asta modifică fișierele din folderul tău de lucru.
E aproape identic cu rularea comenzii `patch -p1` ca să aplici patch-ul, deși e mai paranoic și acceptă mai puține potriviri aproximative decât patch.
Se descurcă și cu adăugări, ștergeri și redenumiri de fișiere, dacă sunt descrise în formatul `git diff`, lucru pe care `patch` nu-l face.
În sfârșit, `git apply` merge pe modelul „aplici tot sau renunți la tot”, în care fie se aplică tot, fie nimic, pe când `patch` poate aplica parțial fișierele patch, lăsându-ți folderul de lucru într-o stare ciudată.
`git apply` e, per total, mult mai prudent decât `patch`.
Nu-ți creează un commit. După ce îl rulezi, trebuie să pui în staging și să faci commit de mână la modificările aduse.

Poți folosi `git apply` și ca să vezi dacă un patch se aplică curat, înainte să încerci să-l aplici de-adevăratelea. Poți rula `git apply --check` cu patch-ul:

```console
$ git apply --check 0001-see-if-this-helps-the-gem.patch
error: patch failed: ticgit.gemspec:1
error: ticgit.gemspec: patch does not apply
```

Dacă nu apare nimic, patch-ul ar trebui să se aplice curat.
Comanda se termină și cu un cod de ieșire diferit de zero dacă verificarea eșuează, așa că o poți folosi în scripturi, dacă vrei.

#### Aplicarea unui patch cu `am` {#applying-a-patch-with-am}

Dacă cel care contribuie folosește Git și a fost destul de amabil să folosească comanda `format-patch` ca să-și genereze patch-ul, atunci treaba ta e mai ușoară, pentru că patch-ul conține pentru tine informațiile despre autor și un mesaj de commit.
Dacă poți, încurajează-i pe cei care contribuie să folosească `format-patch` în loc de `diff` ca să-ți genereze patch-uri.
Ar trebui să ai nevoie de `git apply` doar pentru patch-uri vechi și lucruri de felul acesta.

Ca să aplici un patch generat cu `format-patch`, folosești `git am` (comanda se numește `am` pentru că e folosită ca să „aplici o serie de patch-uri dintr-o căsuță poștală”, în engleză „apply a series of patches from a mailbox”).
Tehnic, `git am` e făcut să citească un fișier mbox, un format simplu, de text, pentru stocarea unuia sau mai multor mesaje de email într-un singur fișier text.
Arată cam așa:

```console
From 330090432754092d704da8e76ca5c05c198e71a8 Mon Sep 17 00:00:00 2001
From: Jessica Smith <jessica@example.com>
Date: Sun, 6 Apr 2008 10:17:23 -0700
Subject: [PATCH 1/2] Add limit to log function

Limit log functionality to the first 20
```

Acesta e începutul ieșirii comenzii `git format-patch` pe care ai văzut-o în secțiunea anterioară; e totodată un format de email mbox valid.
Dacă cineva ți-a trimis corect patch-ul pe email folosind `git send-email` și îl descarci în format mbox, poți să-i dai lui `git am` fișierul mbox acela, iar el va începe să aplice toate patch-urile pe care le vede.
Dacă folosești un client de email care poate salva mai multe emailuri în format mbox, poți salva serii întregi de patch-uri într-un fișier și apoi să folosești `git am` ca să le aplici unul câte unul.

Totuși, dacă cineva a urcat un fișier patch generat cu `git format-patch` într-un sistem de tichete sau ceva asemănător, poți salva fișierul local și apoi să-i dai lui `git am` fișierul salvat pe disc, ca să-l aplice:

```console
$ git am 0001-limit-log-function.patch
Applying: Add limit to log function
```

Vezi că s-a aplicat curat și ți-a creat automat commit-ul nou.
Informațiile despre autor sunt luate din antetele `From` și `Date` ale emailului, iar mesajul commit-ului e luat din `Subject` și din conținutul (de dinaintea patch-ului) emailului.
De exemplu, dacă patch-ul acesta ar fi fost aplicat din exemplul mbox de mai sus, commit-ul generat ar arăta cam așa:

```console
$ git log --pretty=fuller -1
commit 6c5e70b984a60b3cecd395edd5b48a7575bf58e0
Author:     Jessica Smith <jessica@example.com>
AuthorDate: Sun Apr 6 10:17:23 2008 -0700
Commit:     Scott Chacon <schacon@gmail.com>
CommitDate: Thu Apr 9 09:19:06 2009 -0700

   Add limit to log function

   Limit log functionality to the first 20
```

Informația `Commit` arată persoana care a aplicat patch-ul și momentul în care a fost aplicat.
Informația `Author` arată persoana care a creat inițial patch-ul și momentul în care a fost creat.

Dar se poate ca patch-ul să nu se aplice curat.
Poate branch-ul tău principal s-a îndepărtat prea mult de branch-ul din care a fost construit patch-ul, sau patch-ul depinde de alt patch pe care încă nu l-ai aplicat.
În cazul acesta, procesul `git am` va eșua și te va întreba ce vrei să faci:

```console
$ git am 0001-see-if-this-helps-the-gem.patch
Applying: See if this helps the gem
error: patch failed: ticgit.gemspec:1
error: ticgit.gemspec: patch does not apply
Patch failed at 0001.
When you have resolved this problem run "git am --resolved".
If you would prefer to skip this patch, instead run "git am --skip".
To restore the original branch and stop patching run "git am --abort".
```

Comanda pune marcaje de conflict în toate fișierele cu care are probleme, cam ca la un merge sau un rebase cu conflicte.
Rezolvi problema cam în același fel. Modifici fișierul ca să rezolvi conflictul, pui fișierul nou în staging și apoi rulezi `git am --resolved` ca să treci la următorul patch:

```console
$ (fix the file)
$ git add ticgit.gemspec
$ git am --resolved
Applying: See if this helps the gem
```

Dacă vrei ca Git să încerce un pic mai inteligent să rezolve conflictul, îi poți da opțiunea `-3`, care îl face pe Git să încerce un merge în trei direcții (three-way merge).
Opțiunea asta nu e pornită implicit, pentru că nu merge dacă commit-ul pe care patch-ul spune că se bazează nu e în repository-ul tău.
Dacă ai commit-ul acela (dacă patch-ul s-a bazat pe un commit public), atunci opțiunea `-3` e în general mult mai deșteaptă la aplicarea unui patch cu conflicte:

```console
$ git am -3 0001-see-if-this-helps-the-gem.patch
Applying: See if this helps the gem
error: patch failed: ticgit.gemspec:1
error: ticgit.gemspec: patch does not apply
Using index info to reconstruct a base tree...
Falling back to patching base and 3-way merge...
No changes -- Patch already applied.
```

În cazul acesta, fără opțiunea `-3`, patch-ul ar fi fost considerat un conflict.
Pentru că s-a folosit opțiunea `-3`, patch-ul s-a aplicat curat.

Dacă aplici mai multe patch-uri dintr-un mbox, poți rula comanda `am` și în mod interactiv, care se oprește la fiecare patch pe care îl găsește și te întreabă dacă vrei să-l aplici:

```console
$ git am -3 -i mbox
Commit Body is:
--------------------------
See if this helps the gem
--------------------------
Apply? [y]es/[n]o/[e]dit/[v]iew patch/[a]ccept all
```

E util dacă ai mai multe patch-uri salvate, pentru că poți vedea întâi patch-ul, dacă nu-ți amintești ce e, sau poți să nu-l aplici, dacă l-ai aplicat deja.

Când toate patch-urile pentru tema ta sunt aplicate și au intrat cu commit în branch-ul tău, poți alege dacă și cum le integrezi într-un branch de mai lungă durată.

### Checkout pe branch-uri remote {#checking-out-remote-branches}

Dacă munca primită vine de la cineva care folosește Git, care și-a făcut propriul repository, a dat push în el la mai multe modificări și apoi ți-a trimis URL-ul repository-ului și numele branch-ului remote pe care sunt modificările, îl poți adăuga ca remote și poți face merge-urile local.

De exemplu, dacă Jessica îți trimite un email în care spune că are o funcționalitate nouă grozavă pe branch-ul `ruby-client` din repository-ul ei, o poți testa adăugând remote-ul și făcând checkout local pe branch-ul acela:

```console
$ git remote add jessica https://github.com/jessica/myproject.git
$ git fetch jessica
$ git checkout -b rubyclient jessica/ruby-client
```

Dacă mai târziu îți scrie din nou, cu alt branch care are altă funcționalitate grozavă, ai putea face direct `fetch` și `checkout`, pentru că ai deja remote-ul configurat.

Asta e cel mai util dacă lucrezi constant cu o persoană.
Dacă cineva are doar câte un patch cu care să contribuie din când în când, s-ar putea să-ți ia mai puțin timp să-l primești pe email decât să ceri tuturor să-și țină propriul server și să tot adaugi și scoți remote-uri ca să primești câteva patch-uri.
E puțin probabil și să vrei să ai sute de remote-uri, fiecare pentru cineva care contribuie doar cu un patch sau două.
Totuși, scripturile și serviciile găzduite pot face asta mai ușor. Depinde mult de felul în care dezvolți tu și de felul în care dezvoltă cei care contribuie.

Celălalt avantaj al abordării acesteia e că primești și istoricul commit-urilor.
Chiar dacă poți avea probleme reale de merge, știi pe ce punct din istoricul tău se bazează munca lor; un merge în trei direcții ca lumea e varianta implicită, în loc să trebuiască să dai `-3` și să speri că patch-ul a fost generat dintr-un commit public la care ai acces.

Dacă nu lucrezi constant cu o persoană, dar tot vrei să faci pull de la ea în felul acesta, poți da URL-ul repository-ului remote comenzii `git pull`.
Asta face un pull o singură dată și nu salvează URL-ul ca referință remote:

```console
$ git pull https://github.com/onetimeguy/project
From https://github.com/onetimeguy/project
 * branch            HEAD       -> FETCH_HEAD
Merge made by the 'recursive' strategy.
```

### Cum afli ce aduce nou un branch {#determining-what-is-introduced}

Acum ai un branch tematic care conține munca primită.
În acest moment poți decide ce vrei să faci cu ea.
Secțiunea aceasta reia câteva comenzi, ca să vezi cum le poți folosi ca să te uiți exact la ce vei introduce dacă faci merge la asta în branch-ul tău principal.

E adesea util să treci în revistă toate commit-urile care sunt pe branch-ul acesta, dar nu sunt pe branch-ul tău `master`.
Poți exclude commit-urile de pe branch-ul `master` adăugând opțiunea `--not` înaintea numelui branch-ului.
Asta face același lucru ca formatul `master..contrib` pe care l-am folosit mai devreme.
De exemplu, dacă cel care contribuie îți trimite două patch-uri, iar tu creezi un branch numit `contrib` și aplici patch-urile acolo, poți rula asta:

```console
$ git log contrib --not master
commit 5b6235bd297351589efc4d73316f0a68d484f118
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri Oct 24 09:53:59 2008 -0700

    See if this helps the gem

commit 7482e0d16d04bea79d0dba8988cc78df655f16a0
Author: Scott Chacon <schacon@gmail.com>
Date:   Mon Oct 22 19:38:36 2008 -0700

    Update gemspec to hopefully work better
```

Ca să vezi ce modificări aduce fiecare commit, ține minte că îi poți da lui `git log` opțiunea `-p`, iar el va adăuga la fiecare commit diff-ul pe care îl aduce.

Ca să vezi un diff complet cu ce s-ar întâmpla dacă ai face merge între branch-ul tematic și alt branch, s-ar putea să trebuiască să folosești un truc ciudat ca să obții rezultatele corecte.
Te-ai putea gândi să rulezi asta:

```console
$ git diff master
```

Comanda asta îți dă un diff, dar poate fi înșelător.
Dacă branch-ul tău `master` a mers înainte de când ai creat din el branch-ul tematic, o să primești rezultate aparent ciudate.
Asta se întâmplă pentru că Git compară direct snapshot-ul ultimului commit de pe branch-ul tematic pe care ești cu snapshot-ul ultimului commit de pe branch-ul `master`.
De exemplu, dacă ai adăugat un rând într-un fișier pe branch-ul `master`, o comparație directă a snapshot-urilor va arăta ca și cum branch-ul tematic ar urma să șteargă rândul acela.

Dacă `master` e un strămoș direct al branch-ului tău tematic, asta nu e o problemă; dar dacă cele două istorice s-au despărțit, diff-ul va arăta ca și cum ai adăuga toate lucrurile noi de pe branch-ul tematic și ai șterge tot ce e doar pe branch-ul `master`.

Ce vrei de fapt să vezi sunt modificările adăugate pe branch-ul tematic, munca pe care o vei introduce dacă faci merge între branch-ul acesta și `master`.
Faci asta punându-l pe Git să compare ultimul commit de pe branch-ul tău tematic cu primul strămoș comun pe care îl are cu branch-ul `master`.

Tehnic, poți face asta aflând explicit strămoșul comun și apoi rulând diff-ul pe el:

```console
$ git merge-base contrib master
36c7dba2c95e6bbb78dfa822519ecfec6e1ca649
$ git diff 36c7db
```

sau, mai concis:

```console
$ git diff $(git merge-base contrib master)
```

Totuși, niciuna dintre variante nu e prea comodă, așa că Git îți dă încă o scurtătură pentru același lucru: sintaxa cu trei puncte.
În contextul comenzii `git diff`, poți pune trei puncte după alt branch, ca să faci un `diff` între ultimul commit al branch-ului pe care ești și strămoșul lui comun cu alt branch:

```console
$ git diff master...contrib
```

Comanda asta îți arată doar munca pe care branch-ul tău tematic curent a introdus-o de la strămoșul lui comun cu `master`.
E o sintaxă foarte utilă de ținut minte.

### Integrarea muncii primite {#integrating-contributed-work}

Când toată munca de pe branch-ul tău tematic e gata să fie integrată într-un branch mai apropiat de linia principală, întrebarea e cum să faci asta.
Și, mai mult, ce flux de lucru general vrei să folosești ca să-ți întreții proiectul?
Ai mai multe variante, așa că o să trecem prin câteva dintre ele.

#### Fluxuri de lucru cu merge {#merging-workflows}

Un flux de lucru de bază e să faci pur și simplu merge la toată munca aceea direct în branch-ul tău `master`.
În scenariul acesta ai un branch `master` care conține cod, în principiu, stabil.
Când ai pe un branch tematic muncă pe care crezi că ai terminat-o, sau muncă la care a contribuit altcineva și pe care ai verificat-o, îi faci merge în branch-ul tău master, ștergi branch-ul tematic cu care tocmai ai făcut merge și o iei de la capăt.

De exemplu, dacă avem un repository cu muncă pe două branch-uri, numite `ruby_client` și `php_client`, care arată ca în [Istoric cu mai multe branch-uri tematice](#merging-workflows-1), și facem merge întâi la `ruby_client`, apoi la `php_client`, istoricul tău va ajunge să arate ca în [După merge-ul unui branch tematic](#merging-workflows-2).

![Istoric cu mai multe branch-uri tematice](pictures/merging-workflows-1.png "Figura 72. Istoric cu mai multe branch-uri tematice")

![După merge-ul unui branch tematic](pictures/merging-workflows-2.png "Figura 73. După merge-ul unui branch tematic")

Acesta e probabil cel mai simplu flux de lucru, dar poate crea probleme dacă ai de-a face cu proiecte mai mari sau mai stabile, în care vrei să fii foarte atent la ce introduci.

Dacă ai un proiect mai important, poate vrei să folosești un ciclu de merge în două faze.
În scenariul acesta ai două branch-uri de lungă durată, `master` și `develop`, și stabilești că `master` se actualizează doar când scoți o versiune foarte stabilă, iar tot codul nou e integrat în branch-ul `develop`.
Dai push regulat la amândouă branch-urile în repository-ul public.
De fiecare dată când ai un branch tematic nou cu care să faci merge ([Înainte de merge-ul unui branch tematic](#merging-workflows-3)), îi faci merge în `develop` ([După merge-ul unui branch tematic](#merging-workflows-4)); apoi, când pui un tag pe o versiune, faci fast-forward la `master` până unde se află branch-ul `develop`, acum stabil ([După lansarea unei versiuni a proiectului](#merging-workflows-5)).

![Înainte de merge-ul unui branch tematic](pictures/merging-workflows-3.png "Figura 74. Înainte de merge-ul unui branch tematic")

![După merge-ul unui branch tematic](pictures/merging-workflows-4.png "Figura 75. După merge-ul unui branch tematic")

![După lansarea unei versiuni a proiectului](pictures/merging-workflows-5.png "Figura 76. După lansarea unei versiuni a proiectului")

Așa, când cineva clonează repository-ul proiectului tău, poate fie să facă checkout pe `master` ca să construiască ultima versiune stabilă și să fie ușor la zi cu ea, fie să facă checkout pe `develop`, unde e conținutul de ultimă oră.
Poți extinde ideea asta și cu un branch `integrate`, în care se face merge la toată munca la un loc.
Apoi, când codul de pe branch-ul acela e stabil și trece testele, îi faci merge într-un branch `develop`; iar când acesta s-a dovedit stabil o vreme, faci fast-forward la branch-ul tău `master`.

#### Fluxuri de lucru cu merge-uri mari {#large-merging-workflows}

Proiectul Git are patru branch-uri de lungă durată: `master`, `next` și `seen` (fostul 'pu', proposed updates, adică actualizări propuse) pentru muncă nouă, și `maint` pentru backport-urile de întreținere.
Când cei care contribuie aduc muncă nouă, ea e adunată pe branch-uri tematice în repository-ul maintainer-ului, într-un fel asemănător cu cel descris de noi (vezi [Gestionarea unei serii complexe de branch-uri tematice primite în paralel](#large-merges-1)).
În acest moment, temele sunt evaluate ca să se vadă dacă sunt sigure și gata de folosit sau dacă mai au nevoie de muncă.
Dacă sunt sigure, li se face merge în `next`, iar branch-ul acesta primește push, ca toată lumea să poată încerca temele integrate împreună.

![Gestionarea unei serii complexe de branch-uri tematice primite în paralel](pictures/large-merges-1.png "Figura 77. Gestionarea unei serii complexe de branch-uri tematice primite în paralel")

Dacă temele mai au nevoie de muncă, li se face merge în schimb în `seen`.
Când se stabilește că sunt complet stabile, temelor li se face din nou merge, în `master`.
Branch-urile `next` și `seen` sunt apoi reconstruite pornind de la `master`.
Asta înseamnă că `master` merge aproape mereu înainte, `next` primește rebase din când în când, iar `seen` primește rebase și mai des:

![Merge-ul branch-urilor tematice primite în branch-urile de integrare de lungă durată](pictures/large-merges-2.png "Figura 78. Merge-ul branch-urilor tematice primite în branch-urile de integrare de lungă durată")

Când un branch tematic a primit în sfârșit merge în `master`, e scos din repository.
Proiectul Git are și un branch `maint`, desprins din ultima versiune lansată, ca să ofere patch-uri aduse înapoi (backport) în caz că e nevoie de o versiune de întreținere.
Așa că, atunci când clonezi repository-ul Git, ai patru branch-uri pe care poți face checkout ca să evaluezi proiectul în diferite stadii de dezvoltare, după cât de la zi vrei să fii sau după cum vrei să contribui; iar maintainer-ul are un flux de lucru structurat care îl ajută să verifice contribuțiile noi.
Fluxul de lucru al proiectului Git e unul specializat.
Ca să-l înțelegi clar, poți să te uiți în [Ghidul maintainer-ului Git](https://github.com/git/git/blob/master/Documentation/howto/maintain-git.txt).

#### Fluxuri de lucru cu rebase și cherry-pick {#rebasing-and-cherry-picking-workflows}

Alți maintaineri preferă să facă rebase sau cherry-pick la munca primită peste branch-ul lor `master`, în loc să-i facă merge, ca să păstreze un istoric în mare parte liniar.
Când ai muncă pe un branch tematic și ai hotărât că vrei s-o integrezi, treci pe branch-ul acela și rulezi comanda rebase ca să reconstruiești modificările peste branch-ul tău `master` (sau `develop` și așa mai departe) curent.
Dacă merge bine, poți face fast-forward la branch-ul tău `master` și o să ajungi la un istoric liniar al proiectului.

Celălalt fel de a muta munca adusă de pe un branch pe altul e cherry-pick-ul.
Un cherry-pick în Git e ca un rebase pentru un singur commit.
Ia patch-ul adus de un commit și încearcă să-l aplice din nou pe branch-ul pe care ești acum.
E util dacă ai mai multe commit-uri pe un branch tematic și vrei să integrezi doar unul dintre ele, sau dacă ai un singur commit pe un branch tematic și preferi să-i faci cherry-pick în loc să rulezi rebase.
De exemplu, să presupunem că ai un proiect care arată așa:

![Exemplu de istoric înainte de un cherry-pick](pictures/rebasing-1.png "Figura 79. Exemplu de istoric înainte de un cherry-pick")

Dacă vrei să aduci commit-ul `e43a6` în branch-ul tău `master`, poți rula:

```console
$ git cherry-pick e43a6
Finished one cherry-pick.
[master]: created a0a41a9: "More friendly message when locking the index fails."
 3 files changed, 17 insertions(+), 3 deletions(-)
```

Asta aduce aceeași modificare introdusă în `e43a6`, dar primești o valoare SHA-1 nouă pentru commit, pentru că data aplicării e diferită.
Acum istoricul tău arată așa:

![Istoricul după cherry-pick la un commit de pe un branch tematic](pictures/rebasing-2.png "Figura 80. Istoricul după cherry-pick la un commit de pe un branch tematic")

Acum poți șterge branch-ul tematic și poți renunța la commit-urile pe care n-ai vrut să le aduci.

#### Rerere {#rerere}

Dacă faci multe merge-uri și rebase-uri sau întreții un branch tematic de lungă durată, Git are o funcționalitate numită „rerere” care te poate ajuta.

Rerere vine de la „reuse recorded resolution” (refolosește rezolvarea înregistrată). E o scurtătură pentru rezolvarea manuală a conflictelor.
Când rerere e activat, Git păstrează un set de imagini de dinainte și de după, din merge-urile reușite, iar dacă observă un conflict care arată exact ca unul pe care l-ai rezolvat deja, folosește pur și simplu rezolvarea de data trecută, fără să te mai deranjeze.

Funcționalitatea are două părți: o setare de configurare și o comandă.
Setarea de configurare e `rerere.enabled` și e destul de utilă încât s-o pui în configurarea ta globală:

```console
$ git config --global rerere.enabled true
```

Acum, de fiecare dată când faci un merge în care rezolvi conflicte, rezolvarea va fi înregistrată în cache, în caz că ai nevoie de ea în viitor.

Dacă ai nevoie, poți lucra cu cache-ul rerere folosind comanda `git rerere`.
Când e rulată singură, Git își verifică baza de date de rezolvări și încearcă să găsească o potrivire cu conflictele de merge curente și să le rezolve (deși asta se face automat dacă `rerere.enabled` e setat la `true`).
Există și subcomenzi ca să vezi ce se va înregistra, ca să ștergi o anumită rezolvare din cache și ca să golești tot cache-ul.
O să vorbim mai pe larg despre rerere în [Rerere](git-tools.md#79-rerere).

### Cum pui tag-uri pe versiunile tale {#tagging-your-releases}

Când ai hotărât să scoți o versiune, probabil o să vrei să-i pui un tag, ca să poți recrea versiunea aceea oricând de acum înainte.
Poți crea un tag nou cum am discutat în [Bazele Git](git-basics.md).
Dacă decizi să semnezi tag-ul ca maintainer, punerea tag-ului poate arăta cam așa:

```console
$ git tag -s v1.5 -m 'my signed 1.5 tag'
You need a passphrase to unlock the secret key for
user: "Scott Chacon <schacon@gmail.com>"
1024-bit DSA key, ID F721C45A, created 2009-02-09
```

Dacă îți semnezi tag-urile, s-ar putea să ai problema distribuirii cheii PGP publice folosite ca să le semnezi.
Maintainer-ul proiectului Git a rezolvat problema asta incluzându-și cheia publică ca blob în repository și adăugând apoi un tag care arată direct spre conținutul acela.
Ca să faci asta, poți afla ce cheie vrei rulând `gpg --list-keys`:

```console
$ gpg --list-keys
/Users/schacon/.gnupg/pubring.gpg
---------------------------------
pub   1024D/F721C45A 2009-02-09 [expires: 2010-02-09]
uid                  Scott Chacon <schacon@gmail.com>
sub   2048g/45D02282 2009-02-09 [expires: 2010-02-09]
```

Apoi poți importa direct cheia în baza de date Git exportând-o și trimițând-o prin pipe la `git hash-object`, care scrie în Git un blob nou cu conținutul acela și îți dă înapoi SHA-1-ul blob-ului:

```console
$ gpg -a --export F721C45A | git hash-object -w --stdin
659ef797d181633c87ec71ac3f9ba29fe5775b92
```

Acum că ai conținutul cheii în Git, poți crea un tag care arată direct spre ea, dându-i valoarea SHA-1 nouă pe care ți-a dat-o comanda `hash-object`:

```console
$ git tag -a maintainer-pgp-pub 659ef797d181633c87ec71ac3f9ba29fe5775b92
```

Dacă rulezi `git push --tags`, tag-ul `maintainer-pgp-pub` va fi împărțit cu toată lumea.
Dacă cineva vrea să verifice un tag, îți poate importa direct cheia PGP scoțând blob-ul direct din baza de date și importându-l în GPG:

```console
$ git show maintainer-pgp-pub | gpg --import
```

Poate folosi cheia aceea ca să-ți verifice toate tag-urile semnate.
Și, dacă incluzi instrucțiuni în mesajul tag-ului, rularea `git show <tag>` îți va permite să-i dai utilizatorului final instrucțiuni mai precise despre verificarea tag-ului.

### Cum generezi un număr de build {#generating-a-build-number}

Pentru că Git nu are numere care cresc monoton, ca 'v123' sau ceva echivalent, care să meargă cu fiecare commit, dacă vrei un nume ușor de citit de oameni pentru un commit, poți rula `git describe` pe commit-ul acela.
Ca răspuns, Git generează un șir format din numele celui mai recent tag dinaintea commit-ului, urmat de numărul de commit-uri de la acel tag, urmat la final de o parte din valoarea SHA-1 a commit-ului descris (cu litera "g" în față, care înseamnă Git):

```console
$ git describe master
v1.6.2-rc1-20-g8c5b85c
```

Așa poți exporta un snapshot sau un build și îi poți da un nume pe care oamenii îl înțeleg.
De fapt, dacă îți construiești Git din codul sursă clonat din repository-ul Git, `git --version` îți dă ceva care arată la fel.
Dacă descrii un commit pe care ai pus direct un tag, îți dă pur și simplu numele tag-ului.

Implicit, comanda `git describe` cere tag-uri adnotate (tag-uri create cu flag-ul `-a` sau `-s`); dacă vrei să folosești și tag-urile lightweight (neadnotate), adaugă comenzii opțiunea `--tags`.
Poți folosi șirul acesta și ca țintă pentru o comandă `git checkout` sau `git show`, deși se bazează pe valoarea SHA-1 prescurtată de la final, așa că s-ar putea să nu fie valabil pentru totdeauna.
De exemplu, kernelul Linux a sărit de curând de la 8 la 10 caractere ca să se asigure că obiectele au SHA-1 unic, așa că numele mai vechi date de `git describe` au devenit invalide.

### Cum pregătești o versiune {#preparing-a-release}

Acum vrei să lansezi un build.
Unul dintre lucrurile pe care o să vrei să le faci e să creezi o arhivă cu cel mai recent snapshot al codului tău, pentru bieții oameni care nu folosesc Git.
Comanda pentru asta e `git archive`:

```console
$ git archive master --prefix='project/' | gzip > `git describe master`.tar.gz
$ ls *.tar.gz
v1.6.2-rc1-20-g8c5b85c.tar.gz
```

Dacă cineva deschide arhiva tar (tarball), primește cel mai recent snapshot al proiectului tău într-un folder `project`.
Poți crea și o arhivă zip cam în același fel, dar dându-i lui `git archive` opțiunea `--format=zip`:

```console
$ git archive master --prefix='project/' --format=zip > `git describe master`.zip
```

Acum ai o arhivă tar și o arhivă zip frumoase cu versiunea proiectului tău, pe care le poți urca pe site-ul tău sau le poți trimite oamenilor pe email.

### Shortlog-ul {#the-shortlog}

E momentul să trimiți un email pe lista ta, oamenilor care vor să știe ce se întâmplă în proiectul tău.
Un mod drăguț de a obține repede un fel de jurnal al modificărilor (changelog) cu ce s-a adăugat în proiect de la ultima versiune sau de la ultimul email e să folosești comanda `git shortlog`.
Ea rezumă toate commit-urile din intervalul pe care i-l dai; de exemplu, comanda următoare îți dă un rezumat al tuturor commit-urilor de la ultima versiune, dacă ultima ta versiune s-a numit `v1.0.1`:

```console
$ git shortlog --no-merges master --not v1.0.1
Chris Wanstrath (6):
      Add support for annotated tags to Grit::Tag
      Add packed-refs annotated tag support.
      Add Grit::Commit#to_patch
      Update version and History.txt
      Remove stray `puts`
      Make ls_tree ignore nils

Tom Preston-Werner (4):
      fix dates in history
      dynamic version method
      Version bump to 1.0.2
      Regenerated gemspec for version 1.0.2
```

Primești un rezumat curat al tuturor commit-urilor de la `v1.0.1`, grupate după autor, pe care îl poți trimite pe email listei tale.

## 5.4 Rezumat {#54-summary}

Acum ar trebui să te simți destul de în largul tău atât când contribui la un proiect în Git, cât și când îți întreții propriul proiect sau integrezi contribuțiile altor utilizatori.
Felicitări, ai devenit un programator eficient cu Git!
În capitolul următor o să afli cum să folosești cel mai mare și mai popular serviciu de hosting Git, GitHub.
