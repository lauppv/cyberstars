# 61 Crearea thread-urilor {#61-creating-threads}

Am făcut același lucru cu funcțiile Pthread pe care le voi folosi; iată wrapper-ul meu pentru `pthread_create`.

```text numbers
pthread_t make_thread(void *(*entry)(void *), Shared *shared)
{
  int n;
  pthread_t thread;

  n = pthread_create (&thread, NULL, entry, (void *)shared);
  if (n != 0) {
    perror ("pthread_create failed");
    exit (-1);
  }
  return thread;
}
```

Tipul returnat de `pthread_create` este `pthread_t`, la care te poți gândi ca la un handle pentru thread-ul nou. N-ar trebui să-ți faci griji pentru implementarea lui `pthread_t`, dar trebuie să știi că are semantica unui tip primitiv[^1]. Asta înseamnă că te poți gândi la handle-ul unui thread ca la o valoare imuabilă, deci îl poți copia sau transmite prin valoare fără să creezi probleme. Menționez asta acum pentru că nu e adevărat pentru semafoare, la care ajung într-un minut.

Dacă `pthread_create` reușește, returnează 0, iar funcția mea returnează handle-ul thread-ului nou. Dacă apare o eroare, `pthread_create` returnează un cod de eroare, iar funcția mea afișează un mesaj de eroare și iese.

Parametrii lui `pthread_create` cer ceva explicații. Începând cu al doilea, `Shared` este o structură definită de utilizator care conține variabilele partajate. Următoarea instrucțiune `typedef` creează tipul nou:

```text numbers
typedef struct {
  int counter;
} Shared;
```

În cazul acesta, singura variabilă partajată este `counter`. `make_shared` alocă spațiu pentru o structură `Shared` și îi inițializează conținutul:

```text numbers
Shared *make_shared ()
{
  int i;
  Shared *shared = check_malloc (sizeof (Shared));
  shared->counter = 0;
  return shared;
}
```

Acum că avem o structură de date partajată, să ne întoarcem la `pthread_create`. Primul parametru este un pointer la o funcție care primește un pointer `void` și întoarce un pointer `void`. Dacă sintaxa pentru declararea acestui tip îți face ochii să sângereze, nu ești singurul. Oricum, rostul acestui parametru este să precizeze funcția în care va începe execuția thread-ului nou. Prin convenție, această funcție se numește `entry`:

```text numbers
void *entry (void *arg)
{
  Shared *shared = (Shared *) arg;
  child_code (shared);
  pthread_exit (NULL);
}
```

Parametrul lui `entry` trebuie declarat ca pointer `void`, dar în acest program știm că este de fapt un pointer la o structură `Shared`, deci îl putem converti (cast) la tipul potrivit și apoi îl putem transmite mai departe lui `child_code`, care face munca propriu-zisă.

Când `child_code` se întoarce, apelăm `pthread_exit`, care poate fi folosit ca să transmită o valoare oricărui thread (de obicei părintele) care face join cu acest thread. În cazul acesta, copilul nu are nimic de spus, deci transmitem `NULL`.

[^1]: Ca un întreg, de exemplu, care e chiar ce este un `pthread_t` în toate implementările pe care le cunosc.
