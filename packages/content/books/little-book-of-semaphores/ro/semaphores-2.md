# 63 Semafoare {#63-semaphores}

Standardul POSIX definește o interfață pentru semafoare. Această interfață nu face parte din Pthreads, dar majoritatea sistemelor UNIX care implementează Pthreads oferă și semafoare. Dacă te trezești cu Pthreads, dar fără semafoare, îți poți face propriile semafoare; vezi Secțiunea [54](make-your-own-semaphores.md).

Semafoarele POSIX au tipul `sem_t`. N-ar trebui să știi cum e implementat acest tip, dar trebuie să știi că are semantică de structură, adică dacă îl atribui unei variabile, faci o copie a conținutului unei structuri. Copierea unui semafor este aproape sigur o idee proastă. În POSIX, comportamentul copiei este nedefinit.

În programele mele, folosesc majuscule ca să notez tipurile cu semantică de structură și le manipulez întotdeauna prin pointeri. Din fericire, e ușor să punem un wrapper în jurul lui `sem_t` ca să se poarte ca un obiect adevărat. Iată `typedef`-ul și wrapper-ul care creează și inițializează semafoare:

```text numbers
typedef sem_t Semaphore;

Semaphore *make_semaphore (int n)
{
  Semaphore *sem = check_malloc (sizeof(Semaphore));
  int ret = sem_init(sem, 0, n);
  if (ret == -1) {
    perror ("sem_init failed");
    exit (-1);    
  }
  return sem;
}
```

`make_semaphore` primește ca parametru valoarea inițială a semaforului. Alocă spațiu pentru un `Semaphore`, îl inițializează și returnează un pointer la `Semaphore`.

`sem_init` raportează erorile în stilul vechi UNIX, adică returnează -1 dacă ceva n-a mers bine. Un lucru bun la aceste funcții wrapper este că nu trebuie să ținem minte ce funcții folosesc ce stil de raportare.

Cu aceste definiții, putem scrie cod C care arată aproape ca un limbaj de programare adevărat:

```text numbers
Semaphore *mutex = make_semaphore(1);
sem_wait(mutex);
sem_post(mutex);
```

Enervant este că semafoarele POSIX folosesc `post` în loc de `signal`, dar putem repara asta:

```text numbers
int sem_signal(Semaphore *sem)
{
  return sem_post(sem);
}
```

Destulă curățenie pentru moment.
