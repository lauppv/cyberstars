Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Prefață {#preface}

## Pentru cine e cartea asta? {#who-is-this-book-for}

Dacă vrei să înveți să programezi, ai venit unde trebuie.
Python e unul dintre cele mai bune limbaje de programare pentru începători și, în același timp, una dintre cele mai căutate abilități.

Ai venit și la momentul potrivit, pentru că acum e probabil mai ușor ca oricând să înveți să programezi.
Cu asistenți virtuali ca ChatGPT, nu trebuie să înveți singur.
Pe tot parcursul cărții îți voi sugera moduri în care poți folosi aceste unelte ca să înveți mai repede.

Cartea e scrisă în primul rând pentru cei care n-au programat niciodată și pentru cei care au ceva experiență într-un alt limbaj de programare.
Dacă ai multă experiență în Python, s-ar putea ca primele capitole să ți se pară prea lente.

Una dintre greutățile învățării programării e că trebuie să înveți *două* limbaje: unul e limbajul de programare în sine; celălalt e vocabularul pe care îl folosim ca să vorbim despre programe.
Dacă înveți doar limbajul de programare, probabil vei avea probleme când trebuie să înțelegi un mesaj de eroare, să citești documentația, să vorbești cu altă persoană sau să folosești asistenți virtuali.
Dacă ai mai programat, dar n-ai învățat și acest al doilea limbaj, sper că îți va fi de folos cartea.

## Scopurile cărții {#goals-of-the-book}

Când am scris cartea, am încercat să am grijă la vocabular.
Definesc fiecare termen când apare prima dată.
Iar la finalul fiecărui capitol există un glosar care recapitulează termenii introduși.

Am încercat și să fiu concis.
Cu cât te costă mai puțin efort mental să citești cartea, cu atât îți rămâne mai multă energie pentru programare.

Dar nu poți învăța să programezi doar citind o carte. Trebuie să exersezi.
De aceea, cartea are exerciții la finalul fiecărui capitol, unde poți exersa ce ai învățat.

Dacă citești cu atenție și lucrezi constant la exerciții, vei face progrese.
Dar te avertizez de pe acum. Să înveți să programezi nu e ușor și poate fi frustrant chiar și pentru programatorii cu experiență.
Pe parcurs îți voi sugera strategii care te ajută să scrii programe corecte și să le repari pe cele greșite.

## Cum te descurci prin carte {#navigating-the-book}

Fiecare capitol se bazează pe cele dinainte, așa că ar trebui să le citești în ordine și să-ți faci timp pentru exerciții înainte să treci mai departe.

Primele șase capitole introduc elemente de bază precum aritmetica, instrucțiunile condiționale și buclele.
Tot ele introduc cel mai important concept din programare, funcțiile, și un mod foarte puternic de a le folosi, recursivitatea.

Capitolele 7 și 8 introduc string-urile, care pot reprezenta litere, cuvinte și propoziții, și algoritmi care lucrează cu ele.

Capitolele 9-12 introduc structurile de date de bază din Python (liste, dicționare și tupluri), unelte puternice pentru a scrie programe eficiente.
Capitolul 12 prezintă algoritmi care analizează text și generează text nou la întâmplare.
Algoritmi ca aceștia stau la baza modelelor mari de limbaj (LLM), așa că acest capitol îți va da o idee despre cum funcționează unelte ca ChatGPT.

Capitolul 13 e despre moduri de a păstra datele pe termen lung, în fișiere și baze de date.
Ca exercițiu, poți scrie un program care caută printr-un sistem de fișiere și găsește fișierele duplicate.

Capitolele 14-17 introduc programarea orientată pe obiecte (OOP), un mod de a organiza programele și datele cu care lucrează.
Multe biblioteci Python sunt scrise în stil orientat pe obiecte, așa că aceste capitole te vor ajuta să le înțelegi structura și să-ți definești propriile obiecte.

Scopul cărții nu e să acopere tot limbajul Python.
Mă concentrez, în schimb, pe o parte a limbajului care îți dă cele mai multe posibilități cu cele mai puține concepte.
Totuși, Python are multe funcționalități pe care le poți folosi ca să rezolvi eficient probleme obișnuite.
Capitolul 18 prezintă câteva dintre ele.

În final, Capitolul 19 cuprinde gândurile mele de încheiere și sugestii ca să-ți continui drumul în programare.

## Ce e nou în ediția a treia? {#whats-new-in-the-third-edition}

Cele mai mari schimbări din această ediție au venit din două tehnologii noi, notebook-urile Jupyter și asistenții virtuali.

Fiecare capitol al cărții e un notebook Jupyter, adică un document care conține atât text obișnuit, cât și cod.
Pentru mine, asta face mai ușor să scriu codul, să-l testez și să-l țin în acord cu textul.
Pentru tine, înseamnă că poți rula codul, îl poți modifica și poți lucra la exerciții, totul într-un singur loc.
Instrucțiunile pentru lucrul cu notebook-urile sunt în primul capitol.

Cealaltă schimbare mare e că am adăugat sfaturi despre lucrul cu asistenți virtuali ca ChatGPT și despre cum îi poți folosi ca să înveți mai repede.
Când a apărut ediția anterioară, în 2016, predecesorii acestor unelte erau mult mai puțin utili și majoritatea oamenilor nici nu știau de ei. 
Acum sunt o unealtă obișnuită în ingineria software și cred că vor schimba profund felul în care învățăm să programăm, și multe alte lucruri.

Celelalte schimbări din carte au pornit de la lucrurile pe care le regret la ediția a doua.

Primul e că n-am pus accent pe testarea software.
Era deja o omisiune regretabilă în 2016, dar odată cu apariția asistenților virtuali testarea automată a devenit și mai importantă.
Așa că ediția de față prezintă cele mai folosite unelte de testare din Python, `doctest` și `unittest`, și are mai multe exerciții în care poți exersa lucrul cu ele.

Celălalt regret e că exercițiile din ediția a doua erau inegale. Unele erau mai interesante decât altele, iar unele erau prea grele.
Trecerea la notebook-uri Jupyter m-a ajutat să construiesc și să testez o serie de exerciții mai captivantă și mai eficientă.

În această revizie, ordinea subiectelor e aproape aceeași, dar am rearanjat câteva capitole și am comprimat două capitole scurte într-unul singur.
Am extins și partea despre string-uri ca să includă expresiile regulate.

Câteva capitole folosesc grafica cu țestoasă (turtle graphics).
În edițiile anterioare foloseam modulul `turtle` din Python, dar din păcate nu merge în notebook-urile Jupyter.
Așa că l-am înlocuit cu un modul turtle nou, care ar trebui să fie mai ușor de folosit.

În sfârșit, am rescris o bună parte din text, am clarificat locurile care aveau nevoie și am tăiat unde nu fusesem atât de concis cât puteam fi.

Sunt foarte mândru de noua ediție. Sper să-ți placă!

## Primii pași {#getting-started}

Pentru majoritatea limbajelor de programare, inclusiv Python, există multe unelte cu care poți scrie și rula programe. 
Aceste unelte se numesc medii de dezvoltare integrate (IDE).
În general, există două feluri de IDE-uri:

* Unele lucrează cu fișiere care conțin cod, așa că îți dau unelte pentru a edita și a rula aceste fișiere.

* Altele lucrează în principal cu notebook-uri, adică documente care conțin text și cod.

Pentru începători, recomand să pornești cu un mediu de dezvoltare cu notebook-uri, ca Jupyter.

Notebook-urile cărții sunt disponibile într-un depozit online, la <https://allendowney.github.io/ThinkPython>.

Le poți folosi în două feluri:

* Poți descărca notebook-urile și le poți rula pe calculatorul tău. În cazul ăsta trebuie să instalezi Python și Jupyter, ceea ce nu e greu, dar dacă vrei să înveți Python poate fi frustrant să pierzi mult timp instalând programe.

* O alternativă e să rulezi notebook-urile pe Colab, un mediu Jupyter care rulează într-un browser web, așa că nu trebuie să instalezi nimic. Colab e oferit de Google și e gratuit.

Dacă abia începi, îți recomand cu tărie să pornești cu Colab.

## Resurse pentru profesori {#resources-for-teachers}

Dacă predai folosind cartea asta, iată câteva resurse care s-ar putea să-ți fie de folos.

* Găsești notebook-uri cu soluțiile exercițiilor la <https://allendowney.github.io/ThinkPython>, împreună cu linkuri spre resursele de mai jos.

* Teste pentru fiecare capitol și un test final pentru toată cartea sunt disponibile la cerere.

* *Teaching and Learning with Jupyter* (Să predai și să înveți cu Jupyter) e o carte online cu sugestii pentru a folosi Jupyter eficient la clasă. O poți citi la <https://jupyter4edu.github.io/jupyter-edu-book>

* Unul dintre cele mai bune moduri de a folosi notebook-urile e live coding-ul, în care profesorul scrie cod, iar elevii îl urmăresc în propriile notebook-uri. Ca să afli despre live coding și să primești și alte sfaturi foarte bune despre predarea programării, îți recomand cursul pentru instructori de la The Carpentries, la <https://carpentries.github.io/instructor-training>

## Mulțumiri {#acknowledgments}

Multe mulțumiri lui Jeff Elkner, care mi-a tradus cartea de Java în Python,
lucru care a pornit acest proiect și m-a făcut să cunosc ceea ce s-a dovedit
a fi limbajul meu preferat.
Mulțumesc și lui Chris Meyers, care a contribuit cu mai multe secțiuni la *How to Think Like a Computer Scientist*.

Mulțumesc Free Software Foundation pentru că a creat GNU Free Documentation License, care a făcut posibilă colaborarea mea cu Jeff și Chris, și mulțumesc Creative Commons pentru licența pe care o folosesc acum.

Mulțumesc dezvoltatorilor și celor care întrețin limbajul Python și bibliotecile pe care le-am folosit, inclusiv modulul de grafică Turtle; uneltelor cu care am scris cartea, inclusiv Jupyter și JupyterBook; și serviciilor pe care le-am folosit, inclusiv ChatGPT, Copilot, Colab și GitHub.

Mulțumesc editorilor de la Lulu care au lucrat la *How to Think Like a Computer Scientist* și editorilor de la O'Reilly Media care au lucrat la *Think Python*.

Mulțumiri speciale recenzenților tehnici ai ediției a doua, Melissa Lewis și Luciano Ramalho, și ai ediției a treia, Sam Lau și Luciano Ramalho (din nou!).
Îi sunt recunoscător lui Luciano și pentru că a creat modulul de grafică turtle pe care îl folosesc în mai multe capitole, numit `jupyturtle`.

Mulțumesc tuturor studenților care au lucrat cu versiunile mai vechi ale cărții și tuturor celor care au trimis corecturi și sugestii.
Peste 100 de cititori atenți și binevoitori au trimis sugestii și corecturi în ultimii ani. Contribuțiile și entuziasmul lor pentru acest proiect au fost un ajutor uriaș.

Dacă ai o sugestie sau o corectură, te rog trimite un email la `feedback@thinkpython.com`.
Dacă incluzi măcar o parte din propoziția în care apare greșeala,
îmi e ușor să o caut. Numerele de pagină și de secțiune sunt bune și ele,
dar nu chiar la fel de ușor de folosit. Mulțumesc!

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
