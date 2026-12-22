```message
Omar: Dusty a început să vorbească în somn. Zice „No”, și apoi nimic. După o secundă, „ap”. E bolnav?
```

Dusty nu e bolnav. Adoarme la mijlocul cuvântului.

### print nu trimite

Scrii `Serial.println("Noaptea 1")`, și linia următoare din program începe imediat. Dar mesajul încă
n-a plecat. Trimiterea durează. La 9600 de biți pe secundă, fiecare literă are nevoie cam de o
milisecundă.

Deci `println` seamănă mai mult cu pusul scrisorilor într-o cutie poștală. Le aruncă pe toate
înăuntru și pleacă. Poștașul, o mică parte a cipului, le scoate una câte una și le duce la
destinație, în timp ce programul tău face altceva.

De obicei e minunat. Nimeni nu trebuie să-l aștepte pe poștaș.

### Și apoi se stinge lumina

În somnul adânc se oprește **totul**. Și poștașul. Stă acolo cu o scrisoare în mână, în mijlocul
drumului, și așteaptă până se trezește cipul.

```text
println("Noaptea 1: totul e bine")  in cutie
dormiOSecunda()                     noapte buna, postasule!
```

La un pui de somn nu se întâmplă asta. Acolo portul serial rămâne treaz. Doar somnul adânc e atât de
adânc.

### Așteaptă poștașul

Ai putea scrie `delay(30)` înainte să adormi. Merge, până când cineva scrie un mesaj mai lung. Atunci
trebuie să calculezi din nou, și cineva uită.

Există o funcție care așteaptă până se golește cutia, și nicio clipă mai mult:

```cpp run
void setup() {
  Serial.begin(9600);

  unsigned long inceput = millis();
  Serial.println("Un mesaj destul de lung, de pe Marte");
  unsigned long scris = millis();
  Serial.flush();
  unsigned long trimis = millis();

  Serial.print("Scris dupa ");
  Serial.print(scris - inceput);
  Serial.print(" ms, trimis dupa ");
  Serial.println(trimis - inceput);
}

void loop() {
}
```

Mesajul a fost în cutie imediat. A durat cam 40 de milisecunde până a plecat cu adevărat.

Aceeași întrebare apare ori de câte ori oprești ceva. Chiar a terminat? Sau a spus doar „da”?

---

## Misiune: Lasă-l să termine

Dusty ar trebui să trimită câte un rând în fiecare secundă și să doarmă între ele. Dar nu apucă să
scoată decât o literă, două până adoarme. Găsește locul potrivit și lasă-l să termine.

**Rezultat așteptat**

În fiecare secundă, câte un rând întreg.

```found-in
Nu stinge lumina înainte să iasă toată lumea din cameră.
- printer: O imprimantă pe care o oprești prea devreme mai are o jumătate de pagină în memorie.
- camera: Dacă scoți cardul prea devreme, ultima poză poate rămâne tăiată la jumătate.
- phone: Un telefon salvează ce mai e deschis înainte să se oprească.
```
