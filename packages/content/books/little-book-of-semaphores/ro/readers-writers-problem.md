# 23 Problema cititori-scriitori {#23-readers-writers-problem}

Următoarea problemă clasică, numită Problema cititori-scriitori, se referă la orice situație în care o structură de date, o bază de date sau un sistem de fișiere este citit și modificat de thread-uri concurente. Cât timp structura de date este scrisă sau modificată, de multe ori e nevoie să le interzicem altor thread-uri să citească, ca să împiedicăm un cititor să întrerupă o modificare în curs și să citească date inconsistente sau invalide.

Ca în problema producător-consumator, soluția este asimetrică. Cititorii și scriitorii execută cod diferit înainte să intre în secțiunea critică. Constrângerile de sincronizare sunt:

1.  Oricât de mulți cititori pot fi în secțiunea critică în același timp.

2.  Scriitorii trebuie să aibă acces exclusiv la secțiunea critică.

Cu alte cuvinte, un scriitor nu poate intra în secțiunea critică cât timp acolo se află orice alt thread (cititor sau scriitor), iar cât timp scriitorul este acolo, niciun alt thread nu poate intra.

Pattern-ul de excludere de aici s-ar putea numi **excludere mutuală pe categorii**. Un thread din secțiunea critică nu exclude neapărat alte thread-uri, dar prezența unei categorii în secțiunea critică exclude celelalte categorii.

Provocare: Folosește semafoare ca să impui aceste constrângeri, permițând cititorilor și scriitorilor să acceseze structura de date și evitând posibilitatea unui deadlock.

## 23.1 Indiciu pentru cititori-scriitori {#231-readers-writers-hint}

Iată un set de variabile suficient ca să rezolvi problema.

```text numbers title="Readers-writers initialization"
int readers = 0
mutex = Semaphore(1)
roomEmpty = Semaphore(1)
```

Contorul `readers` ține evidența numărului de cititori din cameră. `mutex` protejează contorul partajat.

`roomEmpty` este 1 dacă nu există niciun thread (cititor sau scriitor) în secțiunea critică și 0 altfel. Asta arată convenția de denumire pe care o folosesc pentru semafoarele care indică o condiție. În această convenție, „wait” înseamnă de obicei „așteaptă ca condiția să fie adevărată”, iar „signal” înseamnă „semnalizează că condiția este adevărată”.

## 23.2 Soluția pentru cititori-scriitori {#232-readers-writers-solution}

Codul pentru scriitori este simplu. Dacă secțiunea critică este goală, un scriitor poate intra, dar intrarea are ca efect excluderea tuturor celorlalte thread-uri:

```text numbers title="Writers solution"
roomEmpty.wait()
    critical section for writers
roomEmpty.signal()
```

Când scriitorul iese, poate fi sigur că acum camera este goală? Da, pentru că știe că niciun alt thread nu a putut intra cât timp el era acolo.

Codul pentru cititori seamănă cu codul barierei pe care l-am văzut în secțiunea anterioară. Ținem evidența numărului de cititori din cameră ca să-i putem da o sarcină specială primului care sosește și ultimului care pleacă.

Primul cititor care sosește trebuie să aștepte la `roomEmpty`. Dacă camera este goală, cititorul merge mai departe și, în același timp, le blochează intrarea scriitorilor. Cititorii care vin după el pot intra în continuare, pentru că niciunul dintre ei nu va încerca să aștepte la `roomEmpty`.

Dacă un cititor sosește cât timp în cameră este un scriitor, așteaptă la `roomEmpty`. Pentru că ține mutex-ul, toți cititorii care vin după el se așază la coadă la `mutex`.

```text numbers title="Readers solution"
mutex.wait()
    readers += 1
    if readers == 1:
        roomEmpty.wait()     # first in locks
mutex.signal()

# critical section for readers

mutex.wait()
    readers -= 1
    if readers == 0:
        roomEmpty.signal()   # last out unlocks
mutex.signal()
```

Codul de după secțiunea critică este asemănător. Ultimul cititor care iese din cameră stinge lumina, adică semnalizează `roomEmpty`, permițând eventual unui scriitor care așteaptă să intre.

Din nou, ca să arătăm că acest cod este corect, e util să enunțăm și să demonstrăm câteva afirmații despre cum trebuie să se comporte programul. Te poți convinge că următoarele sunt adevărate?

- Un singur cititor poate aștepta la coadă la `roomEmpty`, dar s-ar putea să fie mai mulți scriitori la coadă.

- Când un cititor semnalizează `roomEmpty`, camera trebuie să fie goală.

Pattern-urile asemănătoare cu acest cod al cititorilor sunt obișnuite: primul thread care intră într-o secțiune blochează un semafor (sau se așază la coadă), iar ultimul care iese îl deblochează. De fapt, e atât de obișnuit încât ar trebui să-i dăm un nume și să-l împachetăm într-un obiect.

Numele pattern-ului este **Lightswitch** (întrerupătorul), prin analogie cu pattern-ul în care prima persoană care intră într-o cameră aprinde lumina (blochează mutex-ul), iar ultima care iese o stinge (deblochează mutex-ul). Iată definiția unei clase Lightswitch:

```text numbers title="Lightswitch definition"
class Lightswitch:
    def __init__(self):
        self.counter = 0
        self.mutex = Semaphore(1)

    def lock(self, semaphore):
        self.mutex.wait()
            self.counter += 1
            if self.counter == 1:
                semaphore.wait()
        self.mutex.signal()

    def unlock(self, semaphore):
        self.mutex.wait()
            self.counter -= 1
            if self.counter == 0:
                semaphore.signal()
        self.mutex.signal()
```

`lock` primește un parametru, un semafor pe care îl va verifica și, eventual, îl va ține. Dacă semaforul este blocat, thread-ul apelant se blochează la `semaphore` și toate thread-urile care vin după el se blochează la `self.mutex`. Când semaforul este deblocat, primul thread care aștepta îl blochează din nou și toate thread-urile care așteptau merg mai departe.

Dacă semaforul este inițial deblocat, primul thread îl blochează și toate thread-urile care vin după el merg mai departe.

`unlock` nu are niciun efect până când fiecare thread care a apelat `lock` nu apelează și `unlock`. Când ultimul thread apelează `unlock`, deblochează semaforul.

Folosind aceste funcții, putem rescrie mai simplu codul cititorilor:

```text numbers title="Readers-writers initialization"
readLightswitch = Lightswitch()
roomEmpty = Semaphore(1)
```

`readLightswitch` este un obiect `Lightswitch` partajat al cărui contor este inițial zero.

```text numbers title="Readers-writers solution (reader)"
readLightswitch.lock(roomEmpty)
# critical section
readLightswitch.unlock(roomEmpty)
```

Codul pentru scriitori rămâne neschimbat.

Ar fi posibil și să păstrăm o referință la `roomEmpty` ca atribut al Lightswitch-ului, în loc să o dăm ca parametru lui `lock` și `unlock`. Această alternativă ar fi mai puțin expusă la erori, dar cred că lizibilitatea e mai bună dacă fiecare apel al lui `lock` și `unlock` precizează semaforul asupra căruia lucrează.

## 23.3 Înfometare {#233-starvation}

În soluția anterioară există vreun pericol de deadlock? Ca să apară un deadlock, trebuie să fie posibil ca un thread să aștepte la un semafor în timp ce ține altul și astfel să se împiedice singur să fie semnalizat.

În acest exemplu deadlock-ul nu este posibil, dar există o problemă înrudită aproape la fel de rea: este posibil ca un scriitor să sufere de înfometare (starvation).

Dacă un scriitor sosește cât timp sunt cititori în secțiunea critică, s-ar putea să aștepte la coadă la nesfârșit, în timp ce cititorii vin și pleacă. Cât timp un cititor nou sosește înainte ca ultimul dintre cititorii de acum să plece, în cameră va fi întotdeauna cel puțin un cititor.

Această situație nu este un deadlock, pentru că unele thread-uri progresează, dar nu e tocmai de dorit. Un program ca acesta ar putea funcționa cât timp sistemul este puțin încărcat, pentru că atunci scriitorii au destule ocazii. Dar pe măsură ce încărcarea crește, comportamentul sistemului s-ar deteriora repede (cel puțin din punctul de vedere al scriitorilor).

Provocare: Extinde această soluție astfel încât, când sosește un scriitor, cititorii care sunt deja înăuntru să poată termina, dar să nu mai poată intra alți cititori.

## 23.4 Indiciu pentru cititori-scriitori fără înfometare {#234-no-starve-readers-writers-hint}

Iată un indiciu. Poți adăuga un turnichet pentru cititori și le poți permite scriitorilor să-l blocheze. Scriitorii trebuie să treacă prin același turnichet, dar ar trebui să verifice semaforul `roomEmpty` cât timp sunt în turnichet. Dacă un scriitor rămâne blocat în turnichet, efectul este că îi obligă pe cititori să se așeze la coadă la turnichet. Apoi, când ultimul cititor iese din secțiunea critică, avem garanția că cel puțin un scriitor intră următorul (înainte ca vreunul dintre cititorii de la coadă să poată merge mai departe).

```text numbers title="No-starve readers-writers initialization"
readSwitch = Lightswitch()
roomEmpty = Semaphore(1)
turnstile = Semaphore(1)
```

`readSwitch` ține evidența numărului de cititori din cameră; blochează `roomEmpty` când intră primul cititor și îl deblochează când iese ultimul cititor.

`turnstile` este un turnichet pentru cititori și un mutex pentru scriitori.

## 23.5 Soluția pentru cititori-scriitori fără înfometare {#235-no-starve-readers-writers-solution}

Iată codul scriitorului:

```text numbers title="No-starve writer solution"
turnstile.wait()
    roomEmpty.wait()
    # critical section for writers
turnstile.signal()

roomEmpty.signal()
```

Dacă un scriitor sosește cât timp sunt cititori în cameră, se va bloca la linia 2, ceea ce înseamnă că turnichetul va fi blocat. Asta îi va împiedica pe cititori să intre cât timp un scriitor așteaptă la coadă. Iată codul cititorului:

```text numbers title="No-starve reader solution"
turnstile.wait()
turnstile.signal()

readSwitch.lock(roomEmpty)
    # critical section for readers
readSwitch.unlock(roomEmpty)
```

Când ultimul cititor pleacă, semnalizează `roomEmpty` și îl deblochează pe scriitorul care aștepta. Scriitorul intră imediat în secțiunea lui critică, pentru că niciunul dintre cititorii care așteaptă nu poate trece de turnichet.

Când scriitorul iese, semnalizează `turnstile`, ceea ce deblochează un thread care așteaptă, care poate fi un cititor sau un scriitor. Astfel, această soluție garantează că cel puțin un scriitor ajunge să meargă mai departe, dar tot este posibil ca un cititor să intre cât timp sunt scriitori la coadă.

În funcție de aplicație, ar putea fi o idee bună să le dăm scriitorilor o prioritate mai mare. De exemplu, dacă scriitorii fac actualizări urgente ale unei structuri de date, e cel mai bine să reducem la minimum numărul de cititori care văd datele vechi înainte ca scriitorul să apuce să meargă mai departe.

În general, însă, planificatorul, nu programatorul, alege ce thread care așteaptă să deblocheze. Unele planificatoare folosesc o coadă first-in-first-out, ceea ce înseamnă că thread-urile sunt deblocate în aceeași ordine în care s-au așezat la coadă. Alte planificatoare aleg la întâmplare sau după o schemă de priorități bazată pe proprietățile thread-urilor care așteaptă.

Dacă mediul tău de programare îți permite să le dai unor thread-uri prioritate față de altele, aceasta este o cale simplă de a rezolva problema. Dacă nu, va trebui să găsești altă cale.

Provocare: Scrie o soluție la problema cititori-scriitori care le dă prioritate scriitorilor. Adică, odată ce sosește un scriitor, niciun cititor nu ar trebui să aibă voie să intre până când toți scriitorii nu au părăsit sistemul.

## 23.6 Indiciu pentru cititori-scriitori cu prioritate pentru scriitori {#236-writer-priority-readers-writers-hint}

Ca de obicei, indiciul este dat sub forma variabilelor folosite în soluție.

```text numbers title="Writer-priority readers-writers initialization"
readSwitch = Lightswitch()
writeSwitch = Lightswitch()
noReaders = Semaphore(1)
noWriters = Semaphore(1)
```

## 23.7 Soluția pentru cititori-scriitori cu prioritate pentru scriitori {#237-writer-priority-readers-writers-solution}

Iată codul cititorului:

```text numbers title="Writer-priority reader solution"
noReaders.wait()
    readSwitch.lock(noWriters)
noReaders.signal()

    # critical section for readers

readSwitch.unlock(noWriters)
```

Dacă un cititor este în secțiunea critică, ține `noWriters`, dar nu ține `noReaders`. Astfel, dacă sosește un scriitor, acesta poate bloca `noReaders`, ceea ce îi va face pe cititorii care vin după el să se așeze la coadă.

Când ultimul cititor iese, semnalizează `noWriters`, permițându-le scriitorilor de la coadă să meargă mai departe.

Codul scriitorului:

```text numbers title="Writer-priority writer solution"
writeSwitch.lock(noReaders)
    noWriters.wait()
        # critical section for writers
    noWriters.signal()
writeSwitch.unlock(noReaders)
```

Când un scriitor este în secțiunea critică, ține atât `noReaders`, cât și `noWriters`. Asta are efectul (relativ evident) de a asigura că nu există cititori și nici alți scriitori în secțiunea critică. În plus, `writeSwitch` are efectul (mai puțin evident) de a le permite mai multor scriitori să se așeze la coadă la `noWriters`, ținând însă `noReaders` blocat cât timp sunt acolo. Astfel, mulți scriitori pot trece prin secțiunea critică fără să semnalizeze vreodată `noReaders`. Abia când iese ultimul scriitor pot intra cititorii.

Desigur, un dezavantaj al acestei soluții este că acum este posibil ca *cititorii* să sufere de înfometare (sau cel puțin să aibă de așteptat mult). Pentru unele aplicații ar putea fi mai bine să primești date învechite, dar cu timpi de răspuns previzibili.
