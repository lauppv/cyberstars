# 53 Excludere mutuală {#53-mutual-exclusion}

Vom începe prin a defini o structură care conține variabilele partajate:

```text numbers
typedef struct {
  int counter;
  int end;
  int *array;
} Shared;

Shared *make_shared (int end)
{
  int i;
  Shared *shared = check_malloc (sizeof (Shared));

  shared->counter = 0;
  shared->end = end;

  shared->array = check_malloc (shared->end * sizeof(int));
  for (i=0; i<shared->end; i++) {
    shared->array[i] = 0;
  }
  return shared;
}
```

`counter` este o variabilă partajată care va fi incrementată de thread-uri concurente până ajunge la `end`. Vom folosi `array` ca să verificăm erorile de sincronizare, ținând evidența valorii lui `counter` după fiecare incrementare.

## 53.1 Codul părintelui {#531-parent-code}

Iată codul pe care thread-ul părinte îl folosește ca să creeze thread-uri și să aștepte să se termine:

```text numbers
int main ()
{
  int i;
  pthread_t child[NUM_CHILDREN];

  Shared *shared = make_shared (100000);

  for (i=0; i<NUM_CHILDREN; i++) {
    child[i] = make_thread (entry, shared);
  }

  for (i=0; i<NUM_CHILDREN; i++) {
    join_thread (child[i]);
  }

  check_array (shared);
  return 0;
}
```

Prima buclă creează thread-urile copii; a doua buclă așteaptă să se termine. Când s-a terminat ultimul copil, părintele apelează `check_array` ca să verifice dacă sunt erori. `make_thread` și `join_thread` sunt definite în Anexa [Cod mai curat pentru thread-urile POSIX](cleaning-up-posix-threads.md).

## 53.2 Codul copiilor {#532-child-code}

Iată codul executat de fiecare copil:

```text numbers
void child_code (Shared *shared)
{
  while (1) {
    if (shared->counter >= shared->end) {
      return;
    }
    shared->array[shared->counter]++;
    shared->counter++;
  }
}
```

La fiecare trecere prin buclă, thread-urile copii folosesc `counter` ca index în `array` și incrementează elementul corespunzător. Apoi incrementează `counter` și verifică dacă au terminat.

## 53.3 Erori de sincronizare {#533-synchronization-errors}

Dacă totul funcționează corect, fiecare element al array-ului ar trebui incrementat o dată. Deci, ca să verificăm erorile, putem pur și simplu să numărăm elementele care nu sunt 1:

```text numbers
void check_array (Shared *shared)
{
  int i, errors=0;

  for (i=0; i<shared->end; i++) {
    if (shared->array[i] != 1) errors++;
  }
  printf ("%d errors.\n", errors);
}
```

Poți descărca acest program (inclusiv codul de curățare) de la

Dacă compilezi și rulezi programul, ar trebui să vezi ceva de felul acesta:

```text
Starting child at counter 0
10000
20000
30000
40000
50000
60000
70000
80000
90000
Child done.
Starting child at counter 100000
Child done.
Checking...
0 errors.
```

Desigur, interacțiunea dintre copii depinde de detaliile sistemului tău de operare și de celelalte programe care rulează pe calculatorul tău. În exemplul arătat aici, un thread a mers tot drumul de la 0 la `end` înainte ca celălalt thread să pornească, deci nu e surprinzător că n-au fost erori de sincronizare.

Dar pe măsură ce `end` crește, apar mai multe schimbări de context între copii. Pe sistemul meu încep să văd erori când `end` este 100.000.000.

Provocare: folosește semafoare ca să impui accesul exclusiv la variabilele partajate și rulează din nou programul ca să confirmi că nu mai sunt erori.

## 53.4 Indiciu pentru excluderea mutuală {#534-mutual-exclusion-hint}

Iată versiunea lui `Shared` pe care am folosit-o în soluția mea:

```text numbers
typedef struct {
  int counter;
  int end;
  int *array;
  Semaphore *mutex;
} Shared;

Shared *make_shared (int end)
{
  int i;
  Shared *shared = check_malloc (sizeof (Shared));

  shared->counter = 0;
  shared->end = end;

  shared->array = check_malloc (shared->end * sizeof(int));
  for (i=0; i<shared->end; i++) {
    shared->array[i] = 0;
  }
  shared->mutex = make_semaphore(1);
  return shared;
}
```

Linia 5 declară `mutex` ca Semaphore; Linia 20 inițializează mutex-ul cu valoarea 1.

## 53.5 Soluția pentru excluderea mutuală {#535-mutual-exclusion-solution}

Iată versiunea sincronizată a codului copiilor:

```text numbers
void child_code (Shared *shared)
{
  while (1) {
    sem_wait(shared->mutex);
    if (shared->counter >= shared->end) {
      sem_signal(shared->mutex);
      return;
    }

    shared->array[shared->counter]++;
    shared->counter++;
    sem_signal(shared->mutex);
  }
}
```

Nu e nimic prea surprinzător aici; singurul lucru delicat este să-ți amintești să eliberezi mutex-ul înainte de instrucțiunea `return`.

Poți descărca această soluție de la
