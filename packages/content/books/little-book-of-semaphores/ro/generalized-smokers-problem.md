# 27 Problema generalizată a fumătorilor {#27-generalized-smokers-problem}

Parnas a sugerat că problema fumătorilor devine mai grea dacă modificăm agentul, eliminând cerința ca agentul să aștepte după ce pune ingredientele pe masă. În acest caz, pe masă ar putea fi mai multe bucăți din același ingredient.

Provocare: modifică soluția anterioară ca să trateze această variantă.

## 27.1 Indiciu pentru problema generalizată a fumătorilor {#271-generalized-smokers-problem-hint}

Dacă agenții nu îi așteaptă pe fumători, ingredientele s-ar putea aduna pe masă. În loc să folosim valori booleene ca să ținem evidența ingredientelor, avem nevoie de numere întregi ca să le numărăm.

```text numbers title="Generalized Smokers problem hint"
numTobacco = numPaper = numMatch = 0
```

## 27.2 Soluția pentru problema generalizată a fumătorilor {#272-generalized-smokers-problem-solution}

Iată codul modificat pentru Intermediarul A:

```text numbers title="Pusher A"
tobacco.wait()
mutex.wait()
    if numPaper:
        numPaper -= 1
        matchSem.signal()
    elif numMatch:
        numMatch -= 1
        paperSem.signal()
    else: 
        numTobacco += 1
mutex.signal()
```

Un mod de a vizualiza această problemă este să-ți imaginezi că, atunci când rulează un agent, el creează doi intermediari, îi dă fiecăruia câte un ingredient și îi pune într-o cameră cu toți ceilalți intermediari. Din cauza mutex-ului, intermediarii intră pe rând într-o cameră în care sunt trei fumători care dorm și o masă. Pe rând, fiecare intermediar intră în cameră și verifică ingredientele de pe masă. Dacă poate alcătui un set complet de ingrediente, le ia de pe masă și îl trezește pe fumătorul corespunzător. Dacă nu, își lasă ingredientul pe masă și pleacă fără să trezească pe nimeni.

Acesta este un exemplu de pattern pe care îl vom vedea de mai multe ori și pe care îl numesc **tabelă de marcaj** (scoreboard). Variabilele `numPaper`, `numTobacco` și `numMatch` țin evidența stării sistemului. Pe măsură ce fiecare thread trece pe rând prin mutex, verifică starea ca și cum s-ar uita la tabela de marcaj și reacționează în consecință.
