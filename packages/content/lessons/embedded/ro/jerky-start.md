```message
Ines: Am scris pornirea lină în felul meu, fără buclele tale. Începe atât de frumos! Apoi, exact când Dusty ajunge la viteza maximă, se oprește brusc și o ia de la capăt. Și iar. Tubul e făcut bucăți.
```

Programul lui Ines crește viteza câte puțin la fiecare tură a lui `loop()`. E o idee
bună, iar mai târziu în curs vei vedea de ce poate fi chiar mai bună decât o buclă `for`.
Dar uită-te la ce spune ea: problema apare **exact când Dusty ajunge la viteza maximă**.
Nu înainte, nu la întâmplare, ci mereu în acel moment.

Când ceva se strică la o anumită valoare, întreabă-te ce are special acea valoare. Ce are
special 255?

### Cutia e plină

Ai mai văzut cutia asta. Un `uint8_t` este un byte și ține numere de la 0 la 255. După
255 nu mai e loc, așa că o ia de la început. Rulează codul și uită-te ce vine după 250:

```cpp run
uint8_t nivel = 200;

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(nivel);
  nivel = nivel + 10;
  delay(300);
}
```

250, apoi 4. Răspunsul corect e 260, dar byte-ul nu are loc pentru el. Păstrează ce rămâne
după ce scazi 256.

### Două soluții

O cutie mai mare e una dintre ele. Cu un `int`, numărul merge mai departe la 260,
270, 280. Dar atunci ai altă problemă: știi ce face `analogWrite` cu un număr mai
mare de 255.

Deci mărimea cutiei e doar jumătate din poveste. Pune întrebarea mai bună: **ar trebui
numărul să mai crească, dacă a ajuns deja sus?** Gândește-te cum umpli un pahar cu apă.
Un pahar mai mare îți dă doar mai mult timp. La un moment dat trebuie să închizi robinetul.

---

## Misiune: Ajungi sus și rămâi acolo

Acesta este programul lui Ines. Dusty ar trebui să prindă viteză lin, să ajungă la viteza
maximă după aproximativ două secunde și să **rămână** acolo. Trebuie să schimbi o singură
linie.

**Rezultat așteptat**

Puterea urcă o singură dată, de la 0 la 255, și rămâne la 255.

```found-in
Un contor care o ia iar de la zero a surprins multă lume.
- car: Contorul unei mașini vechi trece de la 99999 înapoi la 00000.
- satellite: GPS-ul numără 1.024 de săptămâni, apoi pornește de la 0, iar aparatele vechi arată o dată greșită.
- plane: Calculatorul unui avion trebuia repornit la fiecare câteva luni din cauza unui astfel de contor.
```
