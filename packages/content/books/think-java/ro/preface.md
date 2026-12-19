# Prefață {#preface}

*Think Java* este o introducere în informatică și programare, gândită pentru cititori cu puțină experiență sau deloc. Pornim de la conceptele cele mai de bază și avem grijă să definim fiecare termen când îl folosim prima dată. Cartea prezintă fiecare idee nouă într-o ordine logică. Subiectele mai mari, cum ar fi instrucțiunile de control al fluxului și programarea orientată pe obiecte, sunt împărțite în exemple mai mici și introduse pe parcursul mai multor capitole.

Cartea este scurtă intenționat. Fiecare capitol are între 12 și 14 pagini și acoperă materia unei săptămâni dintr-un curs de facultate. Nu vrea să fie o prezentare completă a limbajului Java, ci mai degrabă un prim contact cu construcțiile și tehnicile de programare. Începem cu probleme mici și algoritmi de bază și urcăm treptat până la proiectarea orientată pe obiecte. În vocabularul pedagogiei informaticii, cartea aceasta folosește abordarea „obiectele mai târziu” („objects late”).

## Filozofia din spatele cărții {#the-philosophy-behind-the-book}

Iată principiile care au făcut cartea așa cum este:

**Un concept pe rând:** Împărțim subiectele care le dau bătăi de cap începătorilor într-o serie de pași mici, ca să poată exersa fiecare concept nou separat înainte să meargă mai departe.

**Echilibru între Java și concepte:** Cartea nu este în primul rând despre Java; folosește exemple de cod ca să arate ce este informatica. Majoritatea capitolelor încep cu elemente ale limbajului și se încheie cu concepte.

**Concizie:** Un scop important al cărții este să fie destul de mică încât studenții să poată citi și înțelege tot textul într-un curs de facultate de un semestru sau într-un curs AP.

**Accent pe vocabular:** Încercăm să introducem cât mai puțini termeni și să-i definim cu grijă când îi folosim prima dată. Îi adunăm apoi și în glosare, la sfârșitul fiecărui capitol.

**Dezvoltarea programelor:** Există multe strategii pentru scrierea programelor, printre care de jos în sus (bottom-up), de sus în jos (top-down) și altele. Arătăm mai multe tehnici de dezvoltare a programelor, ca cititorii să poată alege metodele care li se potrivesc cel mai bine.

**Mai multe curbe de învățare:** Ca să scrii un program, trebuie să înțelegi algoritmul, să cunoști limbajul de programare și să știi să depanezi erorile. Discutăm despre acestea și despre alte aspecte de-a lungul cărții și ne rezumăm sfaturile în Anexa [21](debugging.md).

## Programarea orientată pe obiecte {#object-oriented-programming}

Unele cărți de Java introduc clasele și obiectele imediat; altele încep cu programarea procedurală și trec mai treptat la cea orientată pe obiecte.

Multe dintre elementele orientate pe obiecte ale limbajului Java au apărut din cauza problemelor limbajelor de dinainte, iar felul în care sunt implementate poartă urmele acestei istorii. Unele dintre ele sunt greu de explicat când oamenii nu cunosc problemele pe care le rezolvă.

Ajungem la programarea orientată pe obiecte cât de repede putem (începând cu Capitolul [9](immutable-objects.md)). Dar introducem conceptele unul câte unul, cât mai clar, așa încât cititorii să poată exersa fiecare idee separat înainte să meargă mai departe. Așa că durează puțin până ajungem acolo.

Nu poți scrie programe Java (nici măcar Hello World) fără să dai peste elemente orientate pe obiecte. Uneori explicăm pe scurt un element când apare prima dată, iar mai târziu îl explicăm mai în profunzime.

Dacă citești toată cartea, vei vedea aproape toate subiectele cerute pentru certificarea Java SE Programmer I. Lecții suplimentare găsești în tutorialele oficiale Java de pe site-ul Oracle (<https://thinkjava.org/tutorial>).

Cartea este potrivită și ca pregătire a elevilor de liceu pentru examenul AP Computer Science A, care include proiectarea și implementarea orientată pe obiecte. (AP este marcă înregistrată a The College Board.) O corespondență între numerele secțiunilor din *Think Java* și cursul AP este disponibilă pe site-ul nostru: <https://thinkjava.org/>.

## Ce s-a schimbat în ediția a doua {#changes-to-the-second-edition}

Ediția aceasta nouă a fost scrisă de-a lungul mai multor ani, cu păreri de la zeci de profesori și sute de studenți. Istoria completă a tuturor schimbărilor este disponibilă pe GitHub. Iată câteva dintre cele mai importante:

**Capitolele de la 1 la 4:** Am reordonat materia din Capitolul 1 ca să ofere un echilibru mai interesant între teorie și practică. Capitolele 2 și 3 sunt și ele mult mai curate acum. Metodele sunt prezentate acum într-un singur capitol, împreună cu exemple suplimentare, mai detaliate.

**Capitolele de la 5 la 8:** Am rearanjat mult aceste capitole, am adăugat multe exemple și figuri noi și am scos detaliile inutile. Stringurile sunt prezentate mai devreme (înaintea array-urilor), ca cititorii să le poată folosi în problemele cu bucle. Recursivitatea are acum un capitol al ei și am adăugat secțiuni noi care explică numerele binare și *CodingBat*.

**Capitolele de la 9 la 12:** Scopul nostru principal pentru aceste capitole a fost să oferim explicații mai bune și mai multe diagrame. Capitolele 9 și 10 se concentrează mai mult pe obiectele imutabile față de cele mutabile și am adăugat secțiuni noi despre BigInteger și StringBuilder. Restul conținutului a rămas în mare același, dar ar trebui să fie mai ușor de înțeles acum.

**Capitolele de la 13 la 17:** Am echilibrat cantitatea de conținut din Capitolele 13 și 14 mutând ArrayList-urile mai devreme și implementăm jocul de cărți „Război” („War”) ca încă un exemplu. Capitolele de la 15 la 17 sunt complet noi în această ediție; ele acoperă subiecte mai avansate, printre care array-urile bidimensionale, grafica, excepțiile, clasele abstracte, interfețele și evenimentele.

**Anexele:** Am adăugat Anexa [19](javadoc.md) ca să explicăm mai în detaliu comentariile de documentație și Javadoc. Celelalte trei anexe, care existau și în prima ediție, au fost revizuite pentru claritate și așezare în pagină.

## Despre anexe {#about-the-appendixes}

Capitolele cărții sunt făcute să fie citite în ordine, pentru că fiecare se sprijină pe cel de dinainte. Includem și câteva anexe cu materie care poate fi citită oricând:

**Anexa A, „Unelte”** Anexa aceasta explică cum să descarci și să instalezi Java ca să poți compila programe pe calculatorul tău. Oferă și o scurtă introducere în DrJava (un mediu de dezvoltare integrat, gândit în primul rând pentru studenți) și în alte unelte de dezvoltare, printre care Checkstyle pentru calitatea codului și JUnit pentru testare.

**Anexa B, „Javadoc”** Este important să-ți documentezi clasele și metodele, ca alți programatori (inclusiv tu, în viitor) să știe cum să le folosească. Anexa aceasta explică cum să citești documentația, cum să scrii documentație și cum să folosești unealta Javadoc.

**Anexa C, „Grafică”** Java oferă biblioteci pentru lucrul cu grafică și animație, iar aceste subiecte îi pot captiva pe studenți. Bibliotecile cer elemente orientate pe obiecte pe care studenții nu le vor înțelege complet decât după Capitolul [10](mutable-objects.md), dar pot fi folosite mult mai devreme.

**Anexa D, „Depanare”** Dăm sugestii de depanare în toată cartea, dar anexa aceasta oferă mult mai multe sugestii despre cum să-ți depanezi programele. Îți recomandăm să revii des la ea pe măsură ce parcurgi cartea.

## Folosirea exemplelor de cod {#using-the-code-examples}

Majoritatea exemplelor de cod din carte sunt disponibile într-un repository Git, la <https://github.com/ChrisMayfield/ThinkJavaCode2>. Git este un „sistem de control al versiunilor” care te ajută să ții evidența fișierelor dintr-un proiect. O colecție de fișiere aflate sub controlul lui Git se numește „repository”.

GitHub este un serviciu de găzduire care oferă spațiu de stocare pentru repository-urile Git și o interfață web comodă. Îți dă mai multe feluri de a lucra cu codul:

- Poți face o copie a repository-ului pe GitHub apăsând butonul Fork. Dacă nu ai deja un cont GitHub, va trebui să-ți faci unul. După fork, vei avea propriul tău repository pe GitHub, pe care îl poți folosi ca să ții evidența codului pe care îl scrii. Apoi poți să „clonezi” repository-ul, adică să descarci o copie a fișierelor pe calculatorul tău.

- Sau poți clona repository-ul original fără să faci fork. Dacă alegi varianta asta, nu ai nevoie de cont GitHub, dar nu vei putea salva schimbările tale pe GitHub.

- Dacă nu vrei să folosești deloc Git, poți descărca codul într-o arhivă ZIP cu butonul Clone de pe pagina GitHub sau de la acest link: <https://thinkjava.org/code2zip>.

După ce clonezi repository-ul sau dezarhivezi fișierul ZIP, ar trebui să ai un folder numit *ThinkJavaCode2*, cu câte un subfolder pentru fiecare capitol al cărții.

Exemplele din carte au fost scrise și testate cu OpenJDK 11. Dacă folosești o versiune mai nouă, totul ar trebui să meargă în continuare. Dacă folosești o versiune mai veche, s-ar putea ca unele exemple să nu meargă.

## Mulțumiri {#acknowledgments}

De-a lungul anilor, mulți oameni ne-au trimis corecturi și sugestii, iar noi le prețuim părerile! Lista aceasta începe cu Versiunea 4.0 a ediției open source, așa că îi lasă deoparte pe cei care au contribuit la versiunile anterioare:

- Ellen Hildreth a folosit cartea ca să predea Structuri de date la Wellesley College și ne-a trimis un teanc întreg de corecturi și sugestii.

- Tania Passfield a observat că unele glosare aveau termeni rămași care nu mai apăreau în text.

- Elizabeth Wiethoff a observat că dezvoltarea în serie a lui $\exp(-x^2)$ era greșită. Ea a lucrat și la o versiune a cărții pentru Ruby.

- Matt Crawford ne-a trimis un fișier patch întreg, plin de corecturi.

- Chi-Yu Li a semnalat o greșeală de tipar și o eroare într-unul dintre exemplele de cod.

- Doan Thanh Nam a corectat un exemplu.

- Muhammad Saied a tradus cartea în arabă și a găsit pe parcurs mai multe erori.

- Marius Margowski a găsit o inconsecvență într-un exemplu de cod.

- Leslie Klein a descoperit încă o eroare în dezvoltarea în serie a lui $\exp(-x^2)$, a găsit greșeli de tipar în figurile cu array-uri de cărți și a ajutat la clarificarea mai multor exerciții.

- Micah Lindstrom a semnalat vreo șase greșeli de tipar și a trimis corecturile.

- James Riely a mutat sursa manualului din LaTeX în Sphinx.\
  <http://fpl.cs.depaul.edu/jriely/thinkapjava/>

- Peter Knaggs a adaptat cartea pentru C#.\
  <https://www.rigwit.co.uk/think/sharp/>

- Heidi Gentry-Kolen a înregistrat mai multe prelegeri video care urmează cartea.\
  <https://www.youtube.com/user/digipipeline>

- Waldo Ribeiro a trimis un pull request care a corectat vreo douăsprezece greșeli de tipar.

- Michael Stewart a făcut mai multe sugestii pentru îmbunătățirea primei jumătăți a cărții.

- Steven Richardson a adaptat cartea pentru un curs online și a contribuit cu multe idei pentru îmbunătățirea textului.

- Fazl Rahman ne-a dat păreri detaliate, capitol cu capitol, și ne-a oferit multe sugestii pentru îmbunătățirea textului.

Le suntem recunoscători mai ales recenzenților tehnici ai primei ediții de la O'Reilly Media: Blythe Samuels, David Wisneski și Stephen Rose. Ei au găsit erori, au făcut multe sugestii excelente și au ajutat ca această carte să fie mult mai bună.

La fel, îi mulțumim lui Marc Loy pentru recenzia sa amănunțită a celei de-a doua ediții de la O'Reilly Media. El a contribuit cu multe corecturi, observații și clarificări.

Mulți studenți ne-au dat păreri excepționale, printre care Ian Staton, Tanner Wernecke, Jacob Green, Rasha Abuhantash, Nick Duncan, Kylie Davidson, Shirley Jiang, Elena Trafton, Jennifer Gregorio și Azeem Mufti.

Alți colaboratori care au găsit una sau mai multe greșeli de tipar: Stijn Debrouwere, Guy Driesen, Andai Velican, Chris Kuszmaul, Daniel Kurikesu, Josh Donath, Rens Findhammer, Elisa Abedrapo, Yousef BaAfif, Bruce Hill, Matt Underwood, Isaac Sultan, Dan Rice, Robert Beard, Daniel Pierce, Michael Giftthaler, Chris Fox, Min Zeng, Markus Geuss, Mauricio Gonzalez, Enrico Sartirana, Kasem Satitwiwat, Jason Miller, Kevin Molloy, Cory Culbertson, Will Crawford, Shawn Brenneman, Tom Nguyen, Ala-Uddin Mohammad, Pascal Croizier și Kevin Spektor.

Dacă ai alte comentarii sau idei despre text, te rugăm să le trimiți la: [`feedback@greenteapress.com`](mailto:feedback@greenteapress.com).

Allen Downey și Chris Mayfield
