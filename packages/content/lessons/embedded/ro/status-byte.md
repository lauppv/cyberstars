```message
Omar: Azi Dusty merge încet spre o stâncă, ca să o vadă mai de aproape. Radioul e foarte lent, fiecare literă contează. Trebuie să știu doar trei lucruri: e treaz Dusty, e apăsat butonul, atinge ceva bara de protecție. Și doar când se schimbă unul dintre ele. Poți face raportul scurt?
```

Trei întrebări cu da sau nu. Ai putea trimite trei cuvinte sau trei numere. Dar există o cale mult
mai scurtă, iar după ce o știi, o vezi în orice cip.

### Un număr e un șir de întrerupătoare

Un byte e făcut din opt **biți**, iar fiecare bit e 0 sau 1. Deci un byte nu e doar un număr de la
0 la 255. E și un șir de opt întrerupătoare mici:

```text
bit:      7 6 5 4 3 2 1 0
valoare:  0 0 0 0 0 1 0 1     adica numarul 5
```

Le numărăm de la dreapta și începem de la 0. Bitul 0 valorează 1, bitul 1 valorează 2, bitul 2
valorează 4, iar fiecare valorează dublu față de cel dinainte.

Dacă ne înțelegem ce înseamnă fiecare întrerupător, un singur byte poate duce opt răspunsuri.

### Cum atingi un singur întrerupător

Cum aprinzi bitul 2 și îi lași pe ceilalți în pace? Mai întâi faci un număr care are aprins
**doar** bitul 2. `1 << 2` ia un 1 și îl mută cu două locuri la stânga. Asta se numește **mască**:

```text
1 << 0  este  00000001
1 << 2  este  00000100
```

Apoi poți face trei lucruri cu ea:

| Vrei să           | Scrii                         | În cuvinte                               |
| ----------------- | ----------------------------- | ---------------------------------------- |
| aprinzi un bit    | `status = status \| (1 << 2)` | păstrează toți biții și adaugă-l pe ăsta |
| stingi un bit     | `status = status & ~(1 << 2)` | păstrează toți biții, în afară de ăsta   |
| întrebi de un bit | `if (status & (1 << 2))`      | uită-te doar la ăsta                     |

Rulează și urmărește biții. `Serial.println(x, BIN)` arată un număr ca biți, fără zerourile din
față:

```cpp run
uint8_t usi = 0;

void setup() {
  Serial.begin(9600);
  usi = usi | (1 << 3);
  Serial.println(usi, BIN);
  usi = usi | (1 << 0);
  Serial.println(usi, BIN);
  usi = usi & ~(1 << 3);
  Serial.println(usi, BIN);
  if (usi & (1 << 0)) {
    Serial.println("Usa 0 e deschisa");
  }
}

void loop() {
}
```

De ce să nu scrii 8 în loc de `1 << 3`? Poți, e același număr. Dar `1 << 3` îi spune „bitul 3”
oricui îl citește, iar 8 îl pune pe gânduri.

---

## Misiune: Un raport foarte scurt

`setup()` apelează deja `mergiIncet()`, funcția pentru roți din lecția despre bara de protecție,
deci Dusty merge încet spre o stâncă. Construiește un byte, `status`, cu trei răspunsuri în el:

- bitul 0 e 1 cât timp butonul e apăsat
- bitul 1 e 1 cât timp bara atinge ceva
- bitul 2 e mereu 1 și spune că Dusty e treaz

Citește butonul și bara cam de cincizeci de ori pe secundă, cu `delay(20)` la sfârșitul lui
`loop()`, și construiește `status` din nou de fiecare dată. Nu mai repede: butonul tremură, iar un
program care se uită tot timpul vede fiecare săritură a metalului și trimite numere pe care nu
le-a apăsat nimeni. Apoi:

- Întreabă de bitul 1 din `status`, cum arată tabelul. Când e 1, apelează `opresteRotile()`.
- Trimite `status` ca număr obișnuit, pe un rând al lui, dar doar când e diferit de ultimul număr
  trimis.

Ține ultimul număr trimis într-o variabilă din afara lui `loop()`, cum ai ținut ultima citire a
butonului în lecțiile cu întrerupătorul. Pornește-o de la 0. `status` nu e niciodată 0, pentru că
bitul 2 e mereu aprins, deci primul număr pleacă imediat ce pornește Dusty.

**Rezultat așteptat**

`4` cât timp Dusty merge, `5` cât timp butonul e apăsat, `6` când bara atinge stânca și Dusty se
oprește și `7` când se întâmplă amândouă. Fiecare număr vine o singură dată, când se schimbă.

```found-in
Răspunsurile cu da și nu, împachetate în biți, economisesc loc și timp.
- car: Părțile unei mașini își spun între ele ce uși sunt deschise prin câte un singur bit.
- gamepad: Un gamepad își trimite toate butoanele deodată, câte un bit pentru fiecare.
- satellite: Departe de Pământ, fiecare bit costă curent, așa că nu se risipește nimic.
```
