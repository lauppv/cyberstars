```message
Ines: Diseară vreau să îl filmez pe Dusty mergând pe întuneric. Cu programul de până acum, merge și luminează doar cât țin eu butonul apăsat, iar ca să filmez am nevoie de ambele mâini. Poate să meargă singur, iar lumina lui să funcționeze ca lampa din camera mea?
```

Apeși o dată butonul unei lămpi și lumina rămâne aprinsă. Apeși din nou și se stinge. Butonul e
același ca înainte, doar coboară și urcă. Atunci de unde știe lampa ce să facă de data asta?

### Ține minte ce ai făcut

Lampa trebuie să **țină minte** dacă e aprinsă sau stinsă. Butonul nu îi poate spune, pentru că
ambele apăsări arată exact la fel. În programul tău, asta înseamnă încă o variabilă în afara
lui `loop()`:

```cpp
bool luminaAprinsa = false;
```

`bool` ține doar `true` sau `false`. O valoare ca aceasta, care spune cum stau lucrurile chiar
acum, se numește **stare**. În lecția trecută ai ținut minte starea butonului. Acum ții minte și
starea luminii.

### Întoarce o valoare pe dos

La fiecare apăsare, starea trece în cealaltă. Ai putea scrie asta cu un `if`, dar există o cale
mai scurtă. Semnul `!` înseamnă „nu”, deci linia aceasta schimbă `true` în `false` și `false` în
`true`:

```cpp
luminaAprinsa = !luminaAprinsa;
```

Prima dată pare ciudat. Citește de la dreapta la stânga: ia starea, întoarce-o pe dos și
păstrează rezultatul. Iată cum merge pe altceva. Dusty se uită la stânga și la dreapta, pe
rând:

```cpp run
bool privesteStanga = false;

void setup() {
  Serial.begin(9600);
}

void loop() {
  privesteStanga = !privesteStanga;
  if (privesteStanga) {
    Serial.println("Ma uit la stanga");
  } else {
    Serial.println("Ma uit la dreapta");
  }
  delay(1000);
}
```

Un avertisment. Dacă întorci starea de fiecare dată când butonul **este** apăsat, ea se
întoarce de mii de ori în timpul unei singure apăsări, iar lumina rămâne aprinsă sau stinsă la
întâmplare. Starea trebuie să se schimbe o singură dată la fiecare apăsare, pe front. Știi deja
cum să îl găsești.

---

## Misiune: Un întrerupător adevărat

`setup()` apelează deja `inainte()`, una dintre funcțiile pentru roți de la sfârșitul
programului tău, așa că Dusty pleacă singur și merge întruna. Butonul e acum doar pentru
lumină.

Fă butonul să meargă ca întrerupătorul unei lămpi. La început lumina e stinsă. O apăsare o
aprinde, următoarea o stinge, și tot așa. Lumina se schimbă în momentul în care începe
apăsarea și nu contează cât timp e ținut butonul. Roților nu le pasă de buton: Dusty merge tot
timpul.

**Rezultat așteptat**

Dusty merge. Apeși: lumina lui se aprinde și rămâne aprinsă. Apeși din nou: se stinge și rămâne
stinsă.

```found-in
Un singur buton pentru pornit și oprit economisește loc și bani, așa că e peste tot.
- lamp: O lampă de birou are adesea un singur buton care le face pe amândouă.
- headphones: Un singur buton de pe căști pornește muzica și o oprește.
- phone: Butonul din lateral aprinde ecranul, și tot el îl stinge.
```
