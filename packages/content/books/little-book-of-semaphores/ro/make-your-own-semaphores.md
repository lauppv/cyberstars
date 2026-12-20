# 54 Fă-ți propriile semafoare {#54-make-your-own-semaphores}

Cele mai folosite instrumente de sincronizare în programele care folosesc Pthreads sunt mutex-urile și variabilele de condiție, nu semafoarele. Pentru o explicație a acestor instrumente, recomand *Programming with POSIX Threads* de Butenhof ([Butenhof 1997](references.md)).

Provocare: citește despre mutex-uri și variabile de condiție, apoi folosește-le ca să scrii o implementare a semafoarelor.

S-ar putea să vrei să folosești următorul cod utilitar în soluțiile tale. Iată wrapper-ul meu pentru mutex-urile Pthreads:

```text numbers
typedef pthread_mutex_t Mutex;

Mutex *make_mutex ()
{
  Mutex *mutex = check_malloc (sizeof(Mutex));
  int n = pthread_mutex_init (mutex, NULL);
  if (n != 0) perror_exit ("make_lock failed"); 
  return mutex;
}

void mutex_lock (Mutex *mutex)
{
  int n = pthread_mutex_lock (mutex);
  if (n != 0) perror_exit ("lock failed");
}

void mutex_unlock (Mutex *mutex)
{
  int n = pthread_mutex_unlock (mutex);
  if (n != 0) perror_exit ("unlock failed");
}
```

Și wrapper-ul meu pentru variabilele de condiție Pthread:

```text numbers
typedef pthread_cond_t Cond;

Cond *make_cond ()
{
  Cond *cond = check_malloc (sizeof(Cond)); 
  int n = pthread_cond_init (cond, NULL);
  if (n != 0) perror_exit ("make_cond failed");
  return cond;
}

void cond_wait (Cond *cond, Mutex *mutex)
{
  int n = pthread_cond_wait (cond, mutex);
  if (n != 0) perror_exit ("cond_wait failed");
}

void cond_signal (Cond *cond)
{
  int n = pthread_cond_signal (cond);
  if (n != 0) perror_exit ("cond_signal failed");
}
```

## 54.1 Indiciu pentru implementarea semaforului {#541-semaphore-implementation-hint}

Iată definiția structurii pe care am folosit-o pentru semafoarele mele:

```text numbers
typedef struct {
  int value, wakeups;
  Mutex *mutex;
  Cond *cond;
} Semaphore;
```

`value` este valoarea semaforului. `wakeups` numără semnalizările în așteptare; adică numărul de thread-uri care au fost trezite, dar nu și-au reluat încă execuția. Motivul pentru wakeups este să ne asigurăm că semafoarele noastre au Proprietatea 3, descrisă în Secțiunea [24](no-starve-mutex.md).

`mutex` oferă acces exclusiv la `value` și `wakeups`; `cond` este variabila de condiție la care așteaptă thread-urile dacă așteaptă la semafor.

Iată codul de inițializare pentru această structură:

```text numbers
Semaphore *make_semaphore (int value)
{
  Semaphore *semaphore = check_malloc (sizeof(Semaphore));
  semaphore->value = value;
  semaphore->wakeups = 0;
  semaphore->mutex = make_mutex ();
  semaphore->cond = make_cond ();
  return semaphore;
}
```

## 54.2 Implementarea semaforului {#542-semaphore-implementation}

Iată implementarea mea a semafoarelor cu mutex-urile și variabilele de condiție din Pthread:

```text numbers
void sem_wait (Semaphore *semaphore)
{
  mutex_lock (semaphore->mutex);
  semaphore->value--;

  if (semaphore->value < 0) {
    do {
      cond_wait (semaphore->cond, semaphore->mutex);
    } while (semaphore->wakeups < 1);
    semaphore->wakeups--;
  }
  mutex_unlock (semaphore->mutex);
}

void sem_signal (Semaphore *semaphore)
{
  mutex_lock (semaphore->mutex);
  semaphore->value++;

  if (semaphore->value <= 0) {
    semaphore->wakeups++;
    cond_signal (semaphore->cond);
  }
  mutex_unlock (semaphore->mutex);
}
```

Cea mai mare parte e simplă; singurul lucru care ar putea fi delicat este bucla `do...while` de la Linia 7. Este un mod neobișnuit de a folosi o variabilă de condiție, dar în cazul acesta e necesar.

Provocare: de ce nu putem înlocui această buclă `do...while` cu o buclă `while`?

## 54.3 Detaliu de implementare a semaforului {#543-semaphore-implementation-detail}

Cu o buclă `while`, această implementare n-ar avea Proprietatea 3. Ar fi posibil ca un thread să semnalizeze, apoi să dea o tură și să-și prindă propriul semnal.

Cu bucla `do...while`, este garantat[^1] că, atunci când un thread semnalizează, unul dintre thread-urile care așteaptă va primi semnalul, chiar dacă alt thread obține mutex-ul la Linia 3 înainte ca unul dintre thread-urile care așteaptă să-și reia execuția.

[^1]: Ei bine, aproape. Se pare că o trezire falsă (spurious wakeup) venită exact la momentul potrivit (vezi ) poate încălca această garanție.
