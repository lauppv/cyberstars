Pe o telecomandă, fiecare buton are treaba lui. Unul pornește televizorul, unul schimbă canalul, unul dă mai tare. Și butoanele dintr-un formular pot avea treburi diferite, iar `type`-ul lor spune care e treaba.

## `type="submit"`: trimite formularul

Pe ăsta îl știi deja. Un buton dintr-un formular îl trimite, pentru că tipul unui buton e `submit` dacă nu spui altceva. Butoanele astea două fac exact același lucru:

```html preview
<button>Intra</button>
<button type="submit">Intra</button>
```

`type="submit"` face treaba clară pentru oricine îți citește HTML-ul.

## `type="reset"`: ia-o de la capăt

Un buton de reset pune tot formularul înapoi cum era când s-a deschis pagina:

```html preview
<form>
  <label for="porecla">Porecla</label><br />
  <input id="porecla" name="porecla" /><br />
  <input type="checkbox" id="noutati" name="noutati" value="da" checked />
  <label for="noutati">Trimite-mi noutatile clubului</label><br />
  <button type="submit">Intra</button>
  <button type="reset">Ia-o de la capat</button>
</form>
```

Scrie o poreclă, debifează noutățile, apoi dă click pe **Ia-o de la capat**. Porecla a dispărut, iar căsuța pentru noutăți e iar bifată: înapoi cum era la început, nu goală. Nu se trimite nimic.

Scrie clar pe buton ce face și ține-l departe de butonul de trimis. Un click pe el din greșeală șterge tot ce a scris vizitatorul.

## `type="button"`: un buton pentru scriptul tău

Pe pagina echipajului și pe orar, butoanele tale aveau `type="button"`, iar un script le dădea treaba. Într-un formular, tipul ăsta contează și mai mult:

```html preview
<form>
  <label for="porecla">Porecla</label><br />
  <input id="porecla" name="porecla" />
  <button type="button">Arata regulile</button>
  <button type="submit">Intra</button>
</form>
```

Dă click pe **Arata regulile**: nu se întâmplă nimic și nu se trimite nimic. Butonul așteaptă un script care să-i dea o treabă.

## Strică-l intenționat

Lasă deoparte tipul lui **Arata regulile**:

```html preview
<form>
  <label for="porecla">Porecla</label><br />
  <input id="porecla" name="porecla" />
  <button>Arata regulile</button>
  <button type="submit">Intra</button>
</form>
```

Dă click pe el:

```text
Formularul a fost trimis: porecla=
```

Vizitatorul voia doar să citească regulile, iar formularul a fost trimis pe jumătate gol. Fără tip, un buton dintr-un formular e un buton de trimis.

---

## Misiune: Ia-o de la capăt

**Ce vei vedea**: lângă „Book my seat”, un al doilea buton de genul „Clear the form”. Scrie un nume, debifează Wi-Fi, alege un zbor, apoi dă click pe el. Fiecare căsuță e înapoi cum era la început, Wi-Fi e iar bifat și nu se trimite nimic.

Formularul tău de rezervare are un singur buton, cel care îl trimite. Un pasager care a greșit de câteva ori vrea s-o ia de la capăt fără să reîncarce pagina.

- Un al doilea buton din formular îl golește.
- Fiecare căsuță, listă și variantă revine cum era când s-a deschis pagina.
- Golirea formularului nu trimite nimic.
- Primul buton trimite în continuare formularul.
