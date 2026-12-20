# 60 Compilarea codului Pthread {#60-compiling-pthread-code}

Folosirea Pthreads seamănă cu folosirea majorității bibliotecilor C:

- Incluzi fișierele header la începutul programului.

- Scrii cod care apelează funcții definite de Pthreads.

- Când compilezi programul, îl legi cu biblioteca Pthread.

Pentru exemplele mele, includ următoarele headere:

```text numbers title="Headers"
#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>
#include <semaphore.h>
```

Primele două sunt standard; al treilea este pentru Pthreads, iar al patrulea pentru semafoare. Ca să compilezi cu biblioteca Pthread în `gcc`, poți folosi opțiunea `-l` în linia de comandă:

```text numbers
gcc -g -O2 -o array array.c -lpthread
```

Comanda compilează `array.c` cu informații de depanare (debugging) și cu optimizare, îl leagă cu biblioteca Pthread și generează un executabil numit `array`.

Dacă ești obișnuit cu un limbaj ca Python, care oferă tratarea excepțiilor, probabil te vor enerva limbajele ca C, care te obligă să verifici explicit condițiile de eroare. Adesea îmi ușurez corvoada asta împachetând apelurile la funcțiile de bibliotecă, împreună cu codul lor de verificare a erorilor, în funcții proprii. De exemplu, iată o versiune a lui `malloc` care verifică valoarea returnată.

```text numbers
void *check_malloc(int size)
{
  void *p = malloc (size);
  if (p == NULL) {
    perror ("malloc failed");
    exit (-1);
  }
  return p;
}
```
