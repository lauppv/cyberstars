Jos pe site-ul unui magazin e de multe ori un link „Contactează-ne”. Dai clic pe el și ți se deschide aplicația de email, cu un mesaj nou către magazin. Tu doar scrii și trimiți. Ăsta e un link de email.

## `mailto:`

E un link `<a>` obișnuit, dar `href`-ul lui începe cu `mailto:`, urmat de adresa de email:

```html preview
<p><a href="mailto:club@school.example">Scrie-i clubului de sah</a></p>
```

Când dai clic pe el, browserul nu deschide o pagină. Deschide aplicația de email, cu un mesaj nou către `club@school.example`.

Dă clic pe el în exemplu: un rând de sub el îți spune unde ar pleca emailul. În previzualizarea site-ului tău, îți spune consola.

## Cuvinte pentru un link de email

Ca la orice link, cuvintele ar trebui să spună ce se întâmplă: „Scrie-i clubului de șah”, „Trimite-ne un email”. Unele site-uri arată chiar adresa drept cuvinte, ca oamenii să o poată și copia:

```html preview
<p>Ai intrebari? Scrie la <a href="mailto:club@school.example">club@school.example</a>.</p>
```

Amândouă sunt bune.

## Strică-l intenționat

Uită `mailto:`:

```html preview
<a href="club@school.example">Scrie-i clubului de sah</a>
```

Acum browserul crede că `club@school.example` e un fișier de pe site-ul tău și încearcă să-l deschidă. Nicio aplicație de email, doar o pagină care nu există. `mailto:` îi spune browserului „asta e o adresă de email”. Și după el nu vine `//`, nu ca la `https://`.

---

## Misiune: Scrie-i echipajului

**Ce vei vedea**: la finalul paginii, un link care începe un email către echipaj. De exemplu:

```text
Write to the crew        (un link)
```

Fișierul tău `index.html` se termină cu Station Rules. Vizitatorii cu o întrebare trebuie să-i poată scrie echipajului.

- La finalul paginii, un link începe un email către `crew@station.example`.
- Cuvintele linkului spun că e pentru a-i scrie echipajului.
