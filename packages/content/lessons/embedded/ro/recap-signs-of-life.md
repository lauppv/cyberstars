```message
Omar: Ziua cea mare! Peste o oră, toată lumea se uită la Dusty. Vor să îi vadă lumina, să îi citească vorbele și să îl vadă cum merge. Fără presiune.
Ines: Puțină presiune, totuși. Și sunt stânci în fața lui Dusty și chiar în spatele lui.
```

Ai tot ce îți trebuie pentru asta. Hai să ne uităm înapoi la ce știe Dusty să facă acum:

- `pinMode(pin, OUTPUT)` face un pin să trimită. Fiecare pin pornește ca ascultător.
- `digitalWrite(pin, HIGH)` și `LOW` pun curent pe el sau îl iau.
- `delay(ms)` așteaptă, iar lumina rămâne cum e cât timp cipul așteaptă.
- `setup()` rulează o singură dată, pentru lucrurile care se întâmplă o dată. `loop()` rulează
  la nesfârșit.
- `Serial.begin(9600)` pornește radioul. `print` rămâne pe rând, `println` îl încheie.
- O variabilă din afara funcțiilor își păstrează valoarea de la o tură la alta.
- O funcție scrisă de tine ascunde lucrul cu pinul și face programul ușor de citit.
- `inainte()`, `inapoi()` și `opreste()` pornesc și opresc roțile, iar roțile fac în continuare
  ce a spus ultima, prin fiecare `delay()`.

### Înainte să scrii

Programele se strică mai rar când le planifici întâi. Citește misiunea, apoi răspunde pe hârtie
la întrebările astea:

1. Ce se întâmplă o singură dată? Partea aceea merge în `setup()`.
2. Ce se întâmplă iar și iar? Partea aceea merge în `loop()`.
3. Ce trebuie ținut minte între două ture?
4. Cât durează o tură cu totul? Desenează ritmul luminii și adună așteptările.

Apoi scrie o bucată, ruleaz-o și abia când merge scrie-o pe următoarea. Doi pași mici sunt mai
rapizi decât un pas mare care nu merge.

---

## Misiune: Am aterizat

Când se trezește, Dusty trimite două rânduri, o singură dată:

```text
Dusty a aterizat
Baterie: 94%
```

Apoi trimite un semnal la fiecare **două secunde**, la nesfârșit. Fiecare semnal are trei
clipiri de 100 de milisecunde, cu 100 de milisecunde de întuneric între ele, apoi întuneric până
se termină cele două secunde. La începutul fiecărui semnal, odată cu prima clipire, Dusty îi
trimite numărul, începând de la 1:

```text
Semnal 1
Semnal 2
```

Folosește 9600 baud.

Și drumul, pentru camere: când începe semnalul 1, Dusty merge înainte. Când începe semnalul 3,
merge înapoi. Când începe semnalul 5, se oprește, înapoi la locul aterizării, și rămâne acolo.
Funcțiile pentru roți din primele lecții sunt la sfârșitul programului tău.

**Rezultat așteptat**

Două rânduri, o singură dată, apoi trei clipiri scurte și un rând nou, numerotat, la fiecare
două secunde. Dusty se depărtează timp de două semnale, se întoarce timp de două și se oprește între
cele două stânci.

```found-in
Un aparat care salută când pornește îți dă mai multă încredere și se repară mai ușor.
- car: O mașină își aprinde toate luminile de avertizare la pornire, ca să vezi că merg.
- washing-machine: O mașină de spălat își arată programul și piuie înainte să înceapă.
- radio: Baloanele meteo trimit un mesaj numerotat în fiecare secundă cât urcă.
```
