Telefonul tău are un buton „citește cu voce tare” care îți citește o pagină. Cum știe dacă să folosească o voce în română sau una în engleză? Și cum știe browserul când să îți propună „Tradu pagina”? Pagina le spune în ce limbă e scrisă.

Ca să spună asta, un tag are nevoie de o mică **informație în plus**. Informația asta în plus se numește **atribut**.

## Un atribut

Scrii un atribut **în tag-ul de deschidere**, după numele tag-ului:

```html preview
<!DOCTYPE html>
<!-- show -->
<html lang="ro">
<!-- /show -->
  <head>
    <title>Clubul de jocuri</title>
  </head>
  <body>
    <h1>Jocurile mele preferate</h1>
  </body>
</html>
```

Are trei părți:

- un **nume**: `lang`, de la language, adică limbă;
- semnul `=`;
- o **valoare** între ghilimele: `"ro"`, codul pentru română.

Atributul ăsta spune: „tot ce e în pagina asta e în română”. Pagina arată exact la fel. Atributul e pentru browser, pentru motoarele de căutare și pentru screen readere. Un **screen reader** e o aplicație care citește paginile cu voce tare pentru oamenii care nu le pot vedea.

Alte limbi au alte coduri: `en` e engleza, `es` e spaniola, `de` e germana. Dacă pagina ta ar fi în spaniolă, ai scrie `lang="es"`.

## Unde se pune

Un atribut se pune doar în tag-ul de **deschidere**, niciodată în cel de închidere:

```html preview
<!DOCTYPE html>
<html lang="ro">
  <head>
    <title>Clubul de jocuri</title>
  </head>
  <body>
    <h1>Jocurile mele preferate</h1>
  </body>
</html>
```

Tag-ul de închidere rămâne simplu: `</html>`.

Multe tag-uri au atribute. O să întâlnești o mulțime: unul pentru unde duce un link, unul pentru ce poză să arate. Toate merg la fel: `nume="valoare"` în tag-ul de deschidere.

## Strică-l intenționat

Lasă deoparte ghilimelele și `=`:

```html preview
<!DOCTYPE html>
<!-- show -->
<html lang ro>
<!-- /show -->
  <head>
    <title>Clubul de jocuri</title>
  </head>
  <body>
    <h1>Jocurile mele preferate</h1>
  </body>
</html>
```

Acum browserul citește două atribute fără valori, `lang` și `ro`. Nu știe în ce limbă e pagina. Nimic de pe pagină nu îți arată greșeala, așa că e ușor să-ți scape. Scrie mereu `nume="valoare"`.

---

## Misiune: Spune limba

**Ce vei vedea**: previzualizarea arată la fel ca înainte. Dar acum browserul știe că pagina e în engleză.

Fișierul tău `index.html` are scheletul și titlul. Pagina principală a stației e în engleză.

- Tag-ul `<html>` are un atribut `lang`.
- Valoarea lui e codul pentru engleză.
