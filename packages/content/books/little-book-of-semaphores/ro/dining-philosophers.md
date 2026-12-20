# 25 Filozofii la masă {#25-dining-philosophers}

Problema filozofilor la masă a fost propusă de Dijkstra în 1965, pe vremea când dinozaurii stăpâneau pământul ([Dijkstra 1965](references.md)). Apare în mai multe variante, dar elementele standard sunt o masă cu cinci farfurii, cinci furculițe (sau bețișoare) și un castron mare cu spaghete. Cinci filozofi, care reprezintă thread-uri care interacționează, vin la masă și execută bucla următoare:

```text numbers title="Basic philosopher loop"
while True:
   think()
   get_forks()
   eat()
   put_forks()
```

Furculițele reprezintă resurse pe care thread-urile trebuie să le țină în mod exclusiv ca să poată progresa. Ce face problema interesantă, nerealistă și neigienică este faptul că filozofii au nevoie de *două* furculițe ca să mănânce, așa că un filozof flămând s-ar putea să trebuiască să aștepte ca un vecin să lase jos o furculiță.

Presupune că filozofii au o variabilă locală `i` care identifică fiecare filozof cu o valoare din $(0..4)$. La fel, furculițele sunt numerotate de la 0 la 4, astfel încât Filozoful $i$ are furculița $i$ în dreapta și furculița $i+1$ în stânga. Iată o diagramă a situației:

![Cinci filozofi, numerotați de la 0 la 4, în jurul unei mese rotunde cu un castron de spaghete la mijloc; fiecare are o farfurie, iar între fiecare două farfurii se află o furculiță, numerotată și ea de la 0 la 4](pictures/table.svg)

Presupunând că filozofii știu să gândească (`think`) și să mănânce (`eat`), treaba noastră este să scriem o versiune a lui `get_forks` și `put_forks` care respectă următoarele constrângeri:

- Doar un filozof poate ține o furculiță la un moment dat.

- Trebuie să fie imposibil să apară un deadlock.

- Trebuie să fie imposibil ca un filozof să fie înfometat așteptând o furculiță.

- Trebuie să fie posibil ca mai mult de un filozof să mănânce în același timp.

Ultima cerință este un mod de a spune că soluția trebuie să fie eficientă; adică ar trebui să permită cât mai multă concurență.

Nu facem nicio presupunere despre cât durează `eat` și `think`, în afară de faptul că `eat` trebuie să se termine până la urmă. Altfel, a treia constrângere este imposibilă. Dacă un filozof ține una dintre furculițe la nesfârșit, nimic nu-i poate împiedica pe vecinii lui să fie înfometați.

Ca să le fie ușor filozofilor să se refere la furculițele lor, putem folosi funcțiile `left` și `right`:

```text numbers title="Which fork?"
def left(i): return i
def right(i): return (i + 1) % 5
```

Operatorul `%` o ia de la capăt când ajunge la 5, așa că `(4 + 1) % 5 = 0`.

Pentru că trebuie să impunem accesul exclusiv la furculițe, e firesc să folosim o listă de semafoare, câte unul pentru fiecare furculiță. Inițial, toate furculițele sunt disponibile.

```text numbers title="Variables for dining philosophers"
forks = [Semaphore(1) for i in range(5)]
```

Această notație pentru inițializarea unei liste s-ar putea să nu le fie cunoscută cititorilor care nu folosesc Python. Funcția `range` returnează o listă cu 5 elemente; pentru fiecare element al acestei liste, Python creează un semafor cu valoarea inițială 1 și strânge rezultatul într-o listă numită `forks`.

Iată o primă încercare pentru `get_fork` și `put_fork`:

```text numbers title="Dining philosophers non-solution"
def get_forks(i):
    fork[right(i)].wait()
    fork[left(i)].wait()

def put_forks(i):
    fork[right(i)].signal()
    fork[left(i)].signal()
```

E clar că această soluție respectă prima constrângere, dar putem fi destul de siguri că nu le respectă pe celelalte două, pentru că, dacă le-ar respecta, aceasta nu ar fi o problemă interesantă și ai citi acum Secțiunea [28](the-dining-savages-problem.md).

Provocare: ce nu e în regulă?

## 25.1 Deadlock \#5 {#251-deadlock-5}

Problema este că masa este rotundă. Prin urmare, fiecare filozof poate lua o furculiță și apoi poate aștepta la nesfârșit după cealaltă. Deadlock!

Provocare: scrie o soluție la această problemă care împiedică deadlock-ul.

Indiciu: un mod de a evita deadlock-ul este să te gândești la condițiile care fac deadlock-ul posibil și apoi să schimbi una dintre ele. În acest caz, deadlock-ul este destul de fragil. O schimbare foarte mică îl strică.

## 25.2 Indiciul \#1 pentru filozofii la masă {#252-dining-philosophers-hint-1}

Dacă la masă au voie să stea doar patru filozofi în același timp, deadlock-ul este imposibil.

Mai întâi, convinge-te că această afirmație este adevărată, apoi scrie cod care limitează numărul de filozofi de la masă.

## 25.3 Soluția \#1 pentru filozofii la masă {#253-dining-philosophers-solution-1}

Dacă la masă sunt doar patru filozofi, atunci în cel mai rău caz fiecare dintre ei ia o furculiță. Chiar și așa, pe masă rămâne o furculiță, iar furculița aceea are doi vecini, fiecare dintre ei ținând o altă furculiță. Prin urmare, oricare dintre acești vecini poate lua furculița rămasă și poate mânca.

Putem controla numărul de filozofi de la masă cu un multiplex numit `footman` (lacheul), inițializat cu 4. Atunci soluția arată așa:

```text numbers title="Dining philosophers solution #1"
def get_forks(i):
    footman.wait()
    fork[right(i)].wait()
    fork[left(i)].wait()

def put_forks(i):
    fork[right(i)].signal()
    fork[left(i)].signal()
    footman.signal()
```

Pe lângă faptul că evită deadlock-ul, această soluție garantează și că niciun filozof nu este înfometat. Imaginează-ți că stai la masă și ambii tăi vecini mănâncă. Ești blocat așteptând furculița din dreapta. Până la urmă, vecinul tău din dreapta o va lăsa jos, pentru că `eat` nu poate rula la nesfârșit. Pentru că ești singurul thread care așteaptă acea furculiță, o vei primi neapărat tu următorul. Printr-un argument asemănător, nu poți fi înfometat nici așteptând furculița din stânga.

Prin urmare, timpul pe care un filozof îl poate petrece la masă este limitat. Asta înseamnă că și timpul de așteptare ca să intre în cameră este limitat, cât timp `footman` are Proprietatea 4 (vezi Secțiunea [24](no-starve-mutex.md)).

Această soluție arată că, dacă controlăm numărul de filozofi, putem evita deadlock-ul. Un alt mod de a evita deadlock-ul este să schimbăm ordinea în care filozofii iau furculițele. În non-soluția originală, filozofii sunt „dreptaci”; adică iau mai întâi furculița din dreapta. Dar ce se întâmplă dacă Filozoful 0 este stângaci?

Provocare: demonstrează că, dacă există cel puțin un stângaci și cel puțin un dreptaci, atunci deadlock-ul nu este posibil.

Indiciu: deadlock-ul poate apărea doar când toți cei 5 filozofi țin câte o furculiță și așteaptă la nesfârșit după cealaltă. Altfel, unul dintre ei ar putea lua ambele furculițe, ar putea mânca și ar putea pleca.

Demonstrația se face prin reducere la absurd. Mai întâi, presupune că deadlock-ul este posibil. Apoi alege unul dintre filozofii care ar fi în deadlock. Dacă e stângaci, poți demonstra că toți filozofii sunt stângaci, ceea ce este o contradicție. La fel, dacă e dreptaci, poți demonstra că toți sunt dreptaci. În ambele cazuri ajungi la o contradicție; prin urmare, deadlock-ul nu este posibil.

## 25.4 Soluția \#2 pentru filozofii la masă {#254-dining-philosophers-solution-2}

În soluția asimetrică a problemei filozofilor la masă, trebuie să existe la masă cel puțin un stângaci și cel puțin un dreptaci. În acest caz, deadlock-ul este imposibil. Indiciul anterior schițează demonstrația. Iată detaliile.

Din nou, dacă deadlock-ul este posibil, el apare când toți cei 5 filozofi țin câte o furculiță și o așteaptă pe cealaltă. Dacă presupunem că Filozoful $j$ este stângaci, atunci trebuie să țină furculița sa din stânga și să o aștepte pe cea din dreapta. Prin urmare, vecinul său din dreapta, Filozoful $k$, trebuie să țină furculița sa din stânga și să-și aștepte vecinul din dreapta; cu alte cuvinte, Filozoful $k$ trebuie să fie stângaci. Repetând același argument, putem demonstra că toți filozofii sunt stângaci, ceea ce contrazice afirmația inițială că există cel puțin un dreptaci. Prin urmare, deadlock-ul nu este posibil.

Același argument pe care l-am folosit pentru soluția anterioară demonstrează și că în această soluție înfometarea este imposibilă.

## 25.5 Soluția lui Tanenbaum {#255-tanenbaums-solution}

Soluțiile anterioare nu au nicio problemă, dar, doar ca să fim compleți, hai să ne uităm la câteva alternative. Una dintre cele mai cunoscute este cea care apare în popularul manual de sisteme de operare al lui Tanenbaum ([Tanenbaum 2001](references.md)). Pentru fiecare filozof există o variabilă de stare care arată dacă filozoful gândește, mănâncă sau așteaptă să mănânce („flămând”) și un semafor care arată dacă filozoful poate începe să mănânce. Iată variabilele:

```text numbers title="Variables for Tanenbaum's solution"
state = ['thinking'] * 5
sem = [Semaphore(0) for i in range(5)]
mutex = Semaphore(1)
```

Valoarea inițială a lui `state` este o listă cu 5 copii ale lui `’thinking’`. `sem` este o listă de 5 semafoare cu valoarea inițială 0. Iată codul:

```text numbers title="Tanenbaum's solution"
def get_fork(i):
    mutex.wait()
    state[i] = 'hungry'
    test(i)
    mutex.signal()
    sem[i].wait()

def put_fork(i):
    mutex.wait()
    state[i] = 'thinking'
    test(right(i))
    test(left(i))
    mutex.signal()

def test(i):
    if state[i] == 'hungry' and
    state[left (i)]  != 'eating' and
    state[right (i)] != 'eating':
        state[i] = 'eating'
        sem[i].signal()
```

Funcția `test` verifică dacă al $i$-lea filozof poate începe să mănânce, ceea ce poate face dacă e flămând și niciunul dintre vecinii lui nu mănâncă. Dacă da, `test` semnalizează semaforul $i$.

Un filozof poate ajunge să mănânce în două feluri. În primul caz, filozoful execută `get_forks`, găsește furculițele disponibile și merge imediat mai departe. În al doilea caz, unul dintre vecini mănâncă și filozoful se blochează la propriul semafor. Până la urmă, unul dintre vecini va termina, moment în care execută `test` pentru ambii săi vecini. Este posibil ca ambele teste să reușească, caz în care vecinii pot rula în mod concurent. Ordinea celor două teste nu contează.

Ca să acceseze `state` sau să apeleze `test`, un thread trebuie să țină `mutex`. Astfel, operația de verificare și actualizare a tabloului este atomică. Pentru că un filozof poate merge mai departe doar când știm că ambele furculițe sunt disponibile, accesul exclusiv la furculițe este garantat.

Niciun deadlock nu este posibil, pentru că singurul semafor accesat de mai mult de un filozof este `mutex` și niciun thread nu execută `wait` în timp ce ține `mutex`.

Dar, din nou, înfometarea e o chestiune delicată.

Provocare: Fie te convingi că soluția lui Tanenbaum împiedică înfometarea, fie găsești un pattern care se repetă și care permite ca un thread să fie înfometat în timp ce alte thread-uri progresează.

## 25.6 Tanenbaumi înfometați {#256-starving-tanenbaums}

Din păcate, această soluție nu este lipsită de înfometare. Gingras a arătat că există pattern-uri care se repetă și care permit ca un thread să aștepte la nesfârșit în timp ce alte thread-uri vin și pleacă ([Gingras 1990](references.md)).

Imaginează-ți că încercăm să-l înfometăm pe Filozoful 0. Inițial, 2 și 4 sunt la masă, iar 1 și 3 sunt flămânzi. Imaginează-ți că 2 se ridică și 1 se așază; apoi 4 se ridică și 3 se așază. Acum suntem în imaginea în oglindă a poziției de pornire.

Dacă 3 se ridică și 4 se așază, iar apoi 1 se ridică și 2 se așază, ne-am întors de unde am plecat. Am putea repeta ciclul la nesfârșit și Filozoful 0 ar fi înfometat.

Așadar, soluția lui Tanenbaum nu respectă toate cerințele.
