# 19 Coadă {#19-queue}

Semafoarele pot fi folosite și ca să reprezinte o coadă. În acest caz, valoarea inițială este 0 și de obicei codul este scris astfel încât să nu se poată semnaliza decât dacă așteaptă un thread, așa că valoarea semaforului nu e niciodată pozitivă.

De exemplu, imaginează-ți că thread-urile sunt dansatori de dans de societate și că două feluri de dansatori, conducători (leaders) și însoțitori (followers), așteaptă la două cozi înainte să intre pe ringul de dans. Când sosește un conducător, verifică dacă așteaptă un însoțitor. Dacă da, pot continua amândoi. Altfel, așteaptă.

La fel, când sosește un însoțitor, verifică dacă există un conducător și, după caz, fie continuă, fie așteaptă.

Provocare: scrie codul pentru conducători și însoțitori care impune aceste constrângeri.

## 19.1 Indiciu pentru coadă {#191-queue-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="Queue hint"
leaderQueue = Semaphore(0)
followerQueue = Semaphore(0)
```

`leaderQueue` este coada la care așteaptă conducătorii, iar `followerQueue` este coada la care așteaptă însoțitorii.

## 19.2 Soluția pentru coadă {#192-queue-solution}

Iată codul pentru conducători:

```text numbers title="Queue solution (leaders)"
followerQueue.signal()
leaderQueue.wait()
dance()
```

Și iată codul pentru însoțitori:

```text numbers title="Queue solution (followers)"
leaderQueue.signal()
followerQueue.wait()
dance()
```

Soluția aceasta e cât se poate de simplă; este doar un rendezvous. Fiecare conducător semnalizează exact un însoțitor și fiecare însoțitor semnalizează un conducător, așa că e garantat că conducătorii și însoțitorii au voie să continue în perechi. Dar nu e clar dacă ei chiar continuă în perechi. Oricâte thread-uri se pot aduna înainte să execute `dance`, așa că e posibil ca oricâți conducători să facă `dance` înainte să o facă vreun însoțitor. În funcție de ce înseamnă `dance`, comportamentul acesta poate fi sau nu o problemă.

Ca să facem lucrurile mai interesante, să adăugăm constrângerea în plus că fiecare conducător poate apela `dance` în același timp cu un singur însoțitor, și invers. Cu alte cuvinte, trebuie să dansezi cu cel care te-a adus[^1].

Provocare: scrie o soluție pentru această problemă a „cozii exclusive”.

## 19.3 Indiciu pentru coada exclusivă {#193-exclusive-queue-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="Queue hint"
leaders = followers = 0
mutex = Semaphore(1)
leaderQueue = Semaphore(0)
followerQueue = Semaphore(0)
rendezvous = Semaphore(0)
```

`leaders` și `followers` sunt contoare care țin socoteala numărului de dansatori de fiecare fel care așteaptă. Mutex-ul garantează acces exclusiv la contoare.

`leaderQueue` și `followerQueue` sunt cozile la care așteaptă dansatorii. `rendezvous` este folosit ca să verificăm că ambele thread-uri au terminat de dansat.

## 19.4 Soluția pentru coada exclusivă {#194-exclusive-queue-solution}

Iată codul pentru conducători:

```text numbers title="Queue solution (leaders)"
mutex.wait()
if followers > 0:
    followers--
    followerQueue.signal()
else:
    leaders++
    mutex.signal()
    leaderQueue.wait()    

dance()
rendezvous.wait()
mutex.signal()
```

Când sosește un conducător, ia mutex-ul care protejează `leaders` și `followers`. Dacă așteaptă un însoțitor, conducătorul decrementează `followers`, semnalizează un însoțitor și apoi apelează `dance`, toate înainte să elibereze `mutex`. Asta garantează că un singur thread însoțitor poate rula `dance` în același timp.

Dacă nu așteaptă niciun însoțitor, conducătorul trebuie să renunțe la mutex înainte să aștepte la `leaderQueue`.

Codul pentru însoțitori este asemănător:

```text numbers title="Queue solution (followers)"
mutex.wait()
if leaders > 0:
    leaders--
    leaderQueue.signal()
else:
    followers++
    mutex.signal()
    followerQueue.wait()    

dance()
rendezvous.signal()
```

Când sosește un însoțitor, verifică dacă așteaptă un conducător. Dacă da, însoțitorul decrementează `leaders`, semnalizează un conducător și execută `dance`, toate fără să elibereze `mutex`. De fapt, în acest caz însoțitorul nu eliberează *niciodată* `mutex`; o face conducătorul. Nu trebuie să ținem evidența thread-ului care are mutex-ul, pentru că știm că unul dintre ele îl are și oricare dintre ele îl poate elibera. În soluția mea, e mereu conducătorul.

Când un semafor e folosit drept coadă[^2], mi se pare util să citesc „wait” ca „așteaptă la coada asta” și signal ca „lasă pe cineva din coada asta să treacă”.

În acest cod nu semnalizăm niciodată o coadă decât dacă așteaptă cineva, așa că valorile semafoarelor-coadă sunt rareori pozitive. E totuși posibil. Vezi dacă îți dai seama cum.

[^1]: Versuri dintr-un cântec interpretat de Shania Twain

[^2]: Un semafor folosit drept coadă seamănă mult cu o variabilă de condiție. Diferența principală este că thread-urile trebuie să elibereze explicit mutex-ul înainte să aștepte și să-l reia explicit după aceea (dar numai dacă au nevoie de el).
