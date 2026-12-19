# Prefață la edițiile interactive {#preface-to-the-interactive-editions}

## Pentru student {#to-the-student}

Din moment ce ai început să citești această carte, putem doar presupune că te interesează informatica. Poate te interesează și limbajul de programare Python și probabil ai mai programat, fie la un curs anterior de informatică, fie poate pe cont propriu. Oricum ar fi, speri să înveți mai mult.

Această carte este despre informatică. Este și despre Python. Însă cuprinde mult mai mult. Studiul algoritmilor și al structurilor de date este esențial pentru a înțelege despre ce este, de fapt, informatica.

A învăța informatică nu e foarte diferit de a învăța orice alt subiect dificil. Singurul mod de a reuși este să te expui atent și treptat la ideile fundamentale. Un începător în informatică are nevoie de exercițiu, ca să înțeleagă temeinic lucrurile înainte să treacă la părțile mai complexe ale programei. În plus, un începător trebuie să primească ocazia de a reuși și de a căpăta încredere.

Această carte este gândită ca manual pentru un prim curs de structuri de date și algoritmi, predat de obicei ca al doilea curs din programa de informatică. Chiar dacă al doilea curs e considerat mai avansat decât primul, presupunem în continuare că sunteți începători la acest nivel. Poate încă te lupți cu unele dintre ideile și abilitățile de bază din primul tău curs de informatică, și totuși ești pregătit să explorezi mai departe disciplina și să exersezi în continuare rezolvarea de probleme.

Cum spuneam mai devreme, această carte este despre informatică. Este despre tipuri abstracte de date și structuri de date. Este și despre scrierea de algoritmi și rezolvarea de probleme. În capitolele următoare vom studia o serie de structuri de date și vom rezolva probleme clasice care apar. Uneltele și tehnicile pe care le înveți în aceste capitole le vei aplica iar și iar pe măsură ce continui să studiezi informatica.

## Pentru profesor {#to-the-instructor}

Mulți studenți descoperă în acest punct că informatica înseamnă mult mai mult decât simpla scriere de programe. Structurile de date și algoritmii pot fi studiați și înțeleși la un nivel care nu depinde de scrierea de cod.

Presupunem că studenții au urmat un prim curs tradițional de informatică, de preferință, dar nu neapărat, în Python. Ei înțeleg construcțiile de bază ale programării, precum selecția, iterația și definirea funcțiilor. Au întâlnit programarea orientată pe obiecte, în sensul că pot construi și folosi clase simple. Studenții înțeleg și structurile de date de bază din Python, precum secvențele (liste și string-uri) și dicționarele.

Această carte are trei trăsături cheie:

- Accentul puternic pe rezolvarea de probleme îi introduce pe studenți în structurile de date și algoritmii fundamentali printr-un text foarte ușor de citit, fără să aducă o cantitate copleșitoare de sintaxă nouă.
- Analiza algoritmilor în termeni de timp de execuție Big-O este introdusă devreme și aplicată peste tot.
- Python este folosit ca să-i ajute pe studenții începători să reușească în folosirea și stăpânirea structurilor de date și a algoritmilor.

Începem studiul structurilor de date cu structurile liniare, în special stive, cozi, deque-uri și liste. Pentru implementare folosim atât listele din Python, cât și liste înlănțuite. Apoi trecem la structurile neliniare legate de arbori și introducem o serie de tehnici, inclusiv arhitecturi cu noduri legate și referințe (liste înlănțuite). Încheiem cu grafurile, implementate cu structuri înlănțuite, liste și dicționare Python. În fiecare caz am încercat să arătăm o varietate de tehnici de implementare, profitând totodată de colecțiile pe care Python le are deja. Acest amestec îi pune pe studenți în contact cu toate abordările majore de implementare, punând accent pe cât de ușor se folosește Python.

Python este un limbaj convingător pentru predarea algoritmilor. Are o sintaxă curată și simplă și un mediu de lucru intuitiv. Colecțiile de bază sunt foarte puternice și totuși ușor de folosit. Natura interactivă a limbajului oferă un loc evident în care să testezi componentele structurilor de date, fără să mai scrii cod în plus pentru funcții de test. În fine, Python oferă o notație ca de manual pentru reprezentarea algoritmilor, care face inutil un strat suplimentar de pseudocod. Asta permite ilustrarea multor probleme relevante, moderne și interesante, care folosesc ideile despre algoritmi și structuri de date.

Credem că e avantajos ca studenții începători să petreacă timp învățând ideile elementare legate de algoritmi și structuri de date. Credem și că Python este un limbaj excepțional pentru predarea informaticii studenților începători, atât la primul curs, cât și la al doilea. Multe limbaje îi obligă pe studenți să sară direct la concepte de programare mai avansate, care le încețoșează înțelegerea de bază de care au nevoie. Asta îi pregătește pentru un posibil eșec, nu din cauza informaticii, ci din cauza limbajului folosit ca vehicul. Scopul nostru este să oferim un manual croit pe materia pe care acești studenți trebuie să o înțeleagă, scris într-un mod pe care îl pot urmări, și care creează și întreține un mediu în care succesul e posibil.

## Organizare {#organization}

Am construit această carte în jurul rezolvării de probleme cu structuri de date și tehnici clasice. Organigrama arată moduri posibile de a folosi materialul.

![Figura](pictures/preface/roadmap3.png)

Capitolul 1 vrea să ofere material de bază, cu o recapitulare a informaticii, a rezolvării de probleme, a programării orientate pe obiecte și a limbajului Python. E foarte posibil ca studenții bine pregătiți să parcurgă în fugă acest capitol și să treacă repede la Capitolul 2. Totuși, noi credem că puțină recapitulare nu e niciodată timp pierdut.

Capitolul 2 introduce ideile din spatele analizei algoritmilor, cu accent pe notația Big-O. În plus, analizăm structurile de date cheie din Python folosite în toată cartea. Asta îi ajută pe studenți să înțeleagă compromisurile dintre diferitele implementări ale diverselor tipuri abstracte de date. Capitolul include și exemple de măsurare experimentală a operațiilor de bază din Python în timpul execuției.

Capitolele 3-7 oferă un amestec temeinic de algoritmi și structuri de date, prezentate adesea în contextul unei probleme clasice de informatică. Deși există o oarecare libertate în ce privește ordinea, multe dintre subiecte depind unele de altele și trebuie parcurse în ordinea dată. De exemplu, în Capitolul 3 introducem stivele. Folosim stivele ca să explicăm recursivitatea în Capitolul 4, apoi folosim recursivitatea ca să implementăm căutarea binară în Capitolul 5.

Capitolul 8, Subiecte suplimentare, este un capitol opțional, format din secțiuni separate, fiecare legată de un capitol anterior. Cum se vede în organigramă, aceste subiecte pot fi parcurse împreună după terminarea Capitolului 7. Secțiunile pot fi legate și de capitolele lor. De exemplu, profesorii care vor să introducă devreme array-urile pot trece la Secțiunea 8.1 imediat după Capitolul 3.

## Ce s-a schimbat față de ediția a doua {#changes-from-the-second-edition}

- Tot codul este scris acum în Python 3.6
- Capitolul 1 introduce acum mulțimile din Python și tratarea excepțiilor.
- Am renunțat la pachetul de grafică al unei terțe părți. Toată grafica se face acum cu modulul `turtle`, care vine cu Python.
- Accent pe analiza algoritmilor într-un Capitol 2 scris din nou. În plus, acest capitol include o analiză a structurilor de date cheie din Python folosite în toată cartea.
- Secțiune nouă despre implementarea listelor înlănțuite în Capitolul 3.
- Secțiunea despre programare dinamică s-a mutat la sfârșitul Capitolului 4.
- Introducere în array-urile în stil C și gestionarea lor în Capitolul 8.
- Mai mult accent pe algoritmii recursivi grafici, inclusiv desenarea recursivă a unui arbore și un program recursiv de căutare într-un labirint.
- Tot codul sursă pentru structurile de date a fost organizat într-un singur pachet Python, ca să poată fi inclus ușor în teme.
- Sursele exemplelor complete din fiecare capitol sunt incluse, ca să nu fie nevoie să asamblezi codul din fiecare listing.
- O versiune nouă, îmbunătățită, a arborilor binari de căutare în Capitolul 6.
- Secțiune nouă despre arborii binari echilibrați (arbori AVL), adăugată în Capitolul 6.

## Mulțumiri {#acknowledgements}

Mulți oameni ne-au ajutat să terminăm această carte. Mulțumim colegului nostru de la Informatică Steve Hubbard, care ne-a dat un feedback consistent pentru prima ediție și pentru materialul nou din această ediție. Mulțumim colegilor din toată țara care ne-au trimis emailuri utile, arătându-ne cu amabilitate greșelile din prima ediție și sugerând subiecte pentru această nouă ediție.

Mulțumim prietenilor noștri Mary, Bob și restului echipei de la Java John's din Decorah, care ne-au lăsat să devenim \`\`autori în rezidență'' în timpul anului sabatic al lui Brad. Cumva, David a reușit să treacă prin toate acele luni în cafenea fără să devină băutor de cafea. Și da, recunoaștem ironia de a scrie o carte despre Python în Java Johns.

Mulțumim echipei de la Franklin, Beedle, and Associates, în special lui Jim Leisy și Tom Sumner. A fost minunat să lucrăm cu ei. Și, în sfârșit, mulțumiri speciale soțiilor noastre, Jane Miller, Brenda Ranum și Nataliya Yasinovska. Dragostea și sprijinul lor au ajutat ca această carte să devină realitate.

Bradley N. Miller

David L. Ranum

Roman Yasinovskyy
