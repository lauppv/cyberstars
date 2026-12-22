```message
Omar: Dusty a mers ieri până seara și a vorbit tot drumul. Am 4.000 de rânduri ca „E destul de lumină, minus 20 de grade, iar eu merg”. Vreau un grafic: cum scade lumina și momentul în care Dusty s-a oprit. Calculatorul meu se uită la ele și habar n-are ce să facă.
```

Până acum ai scris toate mesajele pentru oameni. Oamenii pot citi aproape orice. Dacă scrii
azi „Temp: -20” și mâine „temperatura este -20”, Omar le înțelege pe amândouă. Un
calculator, nu. El vrea același lucru în același loc, în fiecare rând, mereu.

### Hotărăști o dată, apoi te ții de asta

O astfel de înțelegere se numește **format**. Pentru liste de numere există unul foarte
simplu, pe care îl poate citi aproape orice program din lume. Pui valorile într-o ordine
fixă și scrii o virgulă între ele:

```text
12,614,61
13,613,61
14,601,62
```

Fără cuvinte, fără unități, fără spații. Ce înseamnă numerele? Vă înțelegeți o singură dată,
pe hârtie: întâi secunda, apoi lumina, apoi temperatura. După aceea nu mai trebuie s-o spună
nimeni.

Un fișier cu astfel de rânduri se numește fișier CSV, de la „comma-separated values” (valori
separate prin virgulă). Salvează-l, deschide-l într-un program de calcul tabelar și fiecare
număr stă în celula lui.

### print și println

Le știi pe amândouă, iar aici vezi de ce sunt două. `print` rămâne pe rând. `println` îl
încheie. Un rând cu trei valori înseamnă cinci pași mici:

```cpp run
int tura = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  tura++;
  Serial.print(tura);
  Serial.print(",");
  Serial.print(random(300, 360) / 10.0, 1);
  Serial.print(",");
  Serial.println(random(60, 180));
  delay(1000);
}
```

Acesta e un alergător: tura, timpul, pulsul inimii. Câte un rând pentru fiecare tură.

Ultima valoare e locul în care se greșește. După ea nu vine nicio virgulă, doar sfârșitul
rândului. `3,32.5,120,` are o a patra valoare goală, iar unele programe se împiedică de ea.

### Brut sau gata calculat?

Să trimită Dusty grade sau numărul brut din `analogRead`? Ambele sunt bune, dacă notezi care
e. Numerele brute au un avantaj. Dacă luna viitoare găsești o greșeală în formula ta, poți
calcula totul din nou. Cu gradele gata calculate nu te mai poți întoarce.

---

## Misiune: Un rând pentru calculator

Programul tău are deja funcția `mergi()` din Partea 3. Dusty merge înainte cu
`mergi(200, 200)` cât timp citirea luminii e **300** sau mai mult, adică `INTUNERIC` de la
începutul programului tău. Sub valoarea aceasta e prea întuneric ca să vadă pietrele, iar
roțile se opresc. Când se face iar lumină, Dusty merge mai departe.

O dată pe secundă, trimite un rând cu patru valori și virgule între ele, nimic altceva:

1. secundele de la pornire, primul rând după o secundă: `1`, `2`, `3`...
2. citirea brută a luminii, de pe A0
3. citirea brută a temperaturii, de pe A1
4. roțile: `1` cât timp Dusty merge, `0` cât timp stă

```text
1,614,61,1
```

**Rezultat așteptat**

Dusty merge până se face întuneric, iar rândurile spun asta. Toate arată la fel. Se schimbă
doar numerele, iar ultimul devine 0 când se opresc roțile.

```found-in
Rânduri simple de valori circulă toată ziua între mașini.
- satellite: Un receptor GPS trimite rânduri cu virgule, de multe ori pe secundă.
- scale: Un cântar din magazin trimite greutatea la casă ca pe un rând de text.
- heart: Spitalele păstrează numerele aparatelor lor în fișiere ca acestea.
```
