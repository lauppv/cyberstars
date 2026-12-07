Uită-te la butoanele și cardurile din aplicațiile de pe telefon. Aproape niciunul nu are colțuri ascuțite. Sunt puțin rotunjite, ca un card bancar sau ca telefonul însuși. Colțurile rotunde par mai blânde și mai prietenoase.

## `border-radius`

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 16px;
    margin-bottom: 16px;
  }

  /* show */
  .membru {
    border-radius: 12px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti.</p>
</div>
```

Fiecare colț al cutiei devine o curbă. Numărul e mărimea curbei: cu cât e mai mare, cu atât colțul e mai rotund.

Rotunjește totul: fundalul, bordura și umbra cutiei, cum vei vedea curând. O cutie fără fundal și fără bordură nu arată nicio schimbare, pentru că nu are ce să rotunjească.

## Valori de încercat

- `4px`: doar puțin rotunjit, ca un bilet;
- `12px`: un card moale;
- `50%`: pe o cutie pătrată, un cerc întreg. Jumătate din mărimea cutiei face fiecare colț rotund până la capăt.

## Câte un colț

Fiecare colț are proprietatea lui, cum ar fi `border-top-left-radius`. Sau poți scrie patru valori într-una singură, mergând ca acele ceasului, de la colțul din stânga sus:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .tab {
    display: inline-block;
    padding: 8px 16px;
    background-color: #1e3a5f;
  }

  .panou {
    padding: 16px;
    background-color: #1e3a5f;
  }

  /* show */
  .tab {
    border-radius: 12px 12px 0 0;
  }
  /* /show */
</style>
<div class="tab">Jocuri</div>
<div class="panou">Sah, carti si puzzle-uri.</div>
```

Rotund sus, pătrat jos, ca eticheta unui dosar.

## Strică-l intenționat

Dă-i unui card o rază uriașă: `border-radius: 200px`. Cardul arată ca o pastilă, iar textul de lângă colțuri iese acum din forma rotundă, tăiat de curbă. Rotunjește, dar nu prea mult: padding-ul trebuie să rămână mai mare decât curba.

---

## Misiune: Colțuri moi

**Ce vei vedea**: toate cardurile de pe `crew.html` și tabla de serviciu au colțuri moi, rotunde.

Cardurile tale și tabla de serviciu sunt cutii cu colțuri ascuțite.

- Colțurile fiecărui card sunt rotunjite cu cel puțin 8 pixeli.
- Colțurile listei de serviciu sunt rotunjite cu cel puțin 8 pixeli.
