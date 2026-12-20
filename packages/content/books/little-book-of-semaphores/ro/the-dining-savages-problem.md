# 28 Problema sălbaticilor la masă {#28-the-dining-savages-problem}

Această problemă vine din *Concurrent Programming* (Programare concurentă) a lui Andrews ([Andrews 1991](references.md)).

> Un trib de sălbatici mănâncă la mese comune dintr-un ceaun mare care poate ține M porții de tocană de misionar[^1]. Când un sălbatic vrea să mănânce, se servește singur din ceaun, dacă acesta nu e gol. Dacă ceaunul e gol, sălbaticul îl trezește pe bucătar și apoi așteaptă până când bucătarul a umplut din nou ceaunul.

Oricâte thread-uri sălbatic rulează codul următor:

```text numbers title="Unsynchronized savage code"
while True:
    getServingFromPot()
    eat()
```

Iar un singur thread bucătar rulează codul acesta:

```text numbers title="Unsynchronized cook code"
while True:
    putServingsInPot(M)
```

Constrângerile de sincronizare sunt:

- Sălbaticii nu pot apela `getServingFromPot` dacă ceaunul e gol.

- Bucătarul poate apela `putServingsInPot` doar dacă ceaunul e gol.

Provocare: Adaugă cod pentru sălbatici și pentru bucătar care să respecte constrângerile de sincronizare.

## 28.1 Indiciu pentru sălbaticii la masă {#281-dining-savages-hint}

E tentant să folosești un semafor ca să ții evidența numărului de porții, ca în problema producător-consumator. Dar ca să-l semnalizeze pe bucătar când ceaunul e gol, un thread ar trebui să știe, înainte să decrementeze semaforul, dacă va trebui să aștepte, iar asta pur și simplu nu putem face.

O alternativă este să folosești o tabelă de marcaj ca să ții evidența numărului de porții. Dacă un sălbatic găsește contorul la zero, îl trezește pe bucătar și așteaptă un semnal că ceaunul e plin. Iată variabilele pe care le-am folosit:

```text numbers title="Dining Savages hint"
servings = 0
mutex = Semaphore(1)
emptyPot = Semaphore(0)
fullPot = Semaphore(0)
```

Nu e deloc surprinzător că `emptyPot` arată că ceaunul e gol, iar `fullPot` arată că ceaunul e plin.

## 28.2 Soluția pentru sălbaticii la masă {#282-dining-savages-solution}

Soluția mea combină pattern-ul tabelei de marcaj cu un rendezvous. Iată codul pentru bucătar:

```text numbers title="Dining Savages solution (cook)"
while True:
    emptyPot.wait()
    putServingsInPot(M)
    fullPot.signal()
```

Codul pentru sălbatici e doar puțin mai complicat. Pe măsură ce fiecare sălbatic trece prin mutex, verifică ceaunul. Dacă e gol, îl semnalizează pe bucătar și așteaptă. Altfel, decrementează `servings` și ia o porție din ceaun.

```text numbers title="Dining Savages solution (savage)"
while True:
    mutex.wait()
        if servings == 0:
            emptyPot.signal()
            fullPot.wait()
            servings = M
        servings -= 1
    getServingFromPot()
    mutex.signal()

    eat()
```

Poate părea ciudat că sălbaticul, și nu bucătarul, face `servings = M`. Nu e chiar necesar; când bucătarul rulează `putServingsInPot`, știm că sălbaticul care ține mutex-ul așteaptă la `fullPot`. Așa că bucătarul ar putea accesa `servings` în siguranță. Dar în cazul acesta am hotărât să-l las pe sălbatic să o facă, ca să fie limpede, uitându-te la cod, că toate accesările lui `servings` sunt în interiorul mutex-ului.

Soluția aceasta nu are deadlock. Singura ocazie de deadlock apare când sălbaticul care ține `mutex` așteaptă la `fullPot`. Cât timp el așteaptă, alți sălbatici stau la coadă la `mutex`. Dar până la urmă bucătarul va rula și va semnaliza `fullPot`, ceea ce îi permite sălbaticului care așteaptă să continue și să elibereze mutex-ul.

Presupune soluția aceasta că ceaunul e thread-safe, sau garantează ea că `putServingsInPot` și `getServingFromPot` sunt executate exclusiv?

[^1]: Problema aceasta se bazează pe o reprezentare caricaturală a istoriei misionarilor occidentali printre societățile de vânători-culegători. Aluzia la problema filozofilor la masă vrea să fie puțin amuzantă, dar reprezentarea „sălbaticilor” de aici nu vrea să fie mai realistă decât reprezentarea de mai devreme a filozofilor. Dacă te interesează societățile de vânători-culegători, îți recomand *Guns, Germs and Steel* (Arme, microbi și oțel) de Jared Diamond, *The Yanomamo* de Napoleon Chagnon și *In Trouble Again* de Redmond O’Hanlon, dar nu *Darkness in El Dorado* de Tierney, pe care o consider nesigură.
