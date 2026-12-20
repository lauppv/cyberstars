# 50 Problema verificatorului de mutex {#50-mutex-checker-problem}

Studenții sârguincioși ai sincronizării vor observa că thread-urile copii fac actualizări nesincronizate ale lui `counter`, ceea ce nu este sigur! Dacă rulezi acest program, s-ar putea să vezi niște erori, dar probabil că nu vei vedea. Partea urâtă la erorile de sincronizare este că sunt imprevizibile, ceea ce înseamnă că nici măcar testarea amănunțită nu le scoate neapărat la iveală.

Ca să detectăm erorile, de multe ori e nevoie să automatizăm căutarea. În cazul acesta, putem detecta erorile ținând evidența valorilor lui `counter`.

```text numbers
class Shared:
    def __init__(self, end=10):
        self.counter = 0
        self.end = end
        self.array = [0]* self.end

def child_code(shared):
    while True:
        if shared.counter >= shared.end: break
        shared.array[shared.counter] += 1
        shared.counter += 1

shared = Shared(10)
children = [Thread(child_code, shared) for i in range(2)]
for child in children: child.join()
print shared.array
```

În acest exemplu, `shared` conține o listă (numită înșelător `array`) care ține evidența de câte ori este folosită fiecare valoare a contorului. La fiecare trecere prin buclă, copiii verifică `counter` și se opresc dacă depășește `end`. Dacă nu, folosesc `counter` ca index în `array` și incrementează elementul corespunzător. Apoi incrementează `counter`.

Dacă totul funcționează corect, fiecare element din array ar trebui incrementat exact o dată. Când copiii se termină, părintele revine din `join` și afișează valoarea lui `array`. Când am rulat programul, am obținut

```text
[1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
```

ceea ce e dezamăgitor de corect. Dacă mărim dimensiunea array-ului, ne-am putea aștepta la mai multe erori, dar devine și mai greu să verificăm rezultatul.

Putem automatiza verificarea făcând o histogramă a rezultatelor din array:

```text numbers
class Histogram(dict):
    def __init__(self, seq=[]):
        for item in seq:
            self[item] = self.get(item, 0) + 1

print Histogram(shared.array)
```

Acum, când rulez programul, obțin

```text
{1: 10}
```

ceea ce înseamnă că valoarea 1 a apărut de 10 ori, cum era de așteptat. Deocamdată nicio eroare, dar dacă facem `end` mai mare, lucrurile devin mai interesante:

```text
end = 100, {1: 100}
end = 1000, {1: 1000}
end = 10000, {1: 10000}
end = 100000, {1: 27561, 2: 72439}
```

Hopa! Când `end` este destul de mare încât să fie multe schimbări de context între copii, începem să avem erori de sincronizare. În cazul acesta avem *multe* erori, ceea ce sugerează că programul cade într-un tipar care se repetă, în care thread-urile sunt întrerupte constant în secțiunea critică.

Acest exemplu arată unul dintre pericolele erorilor de sincronizare: pot fi rare, dar nu sunt aleatoare. Dacă o eroare apare o dată la un milion, asta nu înseamnă că nu se va întâmpla de un milion de ori la rând.

Provocare: adaugă în acest program cod de sincronizare care să impună accesul exclusiv la variabilele partajate. Poți descărca codul din această secțiune de la

## 50.1 Indiciu pentru verificatorul de mutex {#501-mutex-checker-hint}

Iată versiunea lui `Shared` pe care am folosit-o:

```text numbers
class Shared:
    def __init__(self, end=10):
        self.counter = 0
        self.end = end
        self.array = [0]* self.end
        self.mutex = Semaphore(1)
```

Singura schimbare este Semaphore-ul numit `mutex`, ceea ce nu ar trebui să surprindă pe nimeni.

## 50.2 Soluția pentru verificatorul de mutex {#502-mutex-checker-solution}

Iată soluția mea:

```text numbers
def child_code(shared):
    while True:
        shared.mutex.wait()
        if shared.counter < shared.end:
            shared.array[shared.counter] += 1
            shared.counter += 1
            shared.mutex.signal()
        else:
            shared.mutex.signal()
            break
```

Deși aceasta nu este cea mai grea problemă de sincronizare din carte, s-ar putea să ți se fi părut dificil să nimerești detaliile. În special, e ușor să uiți să semnalizezi mutex-ul înainte să ieși din buclă, ceea ce ar provoca un deadlock.

Am rulat această soluție cu `end = 1000000` și am obținut următorul rezultat:

```text
{1: 1000000}
```

Desigur, asta nu înseamnă că soluția mea e corectă, dar a pornit cu dreptul.
