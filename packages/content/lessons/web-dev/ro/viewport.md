Deschide un site vechi pe un telefon: totul e minuscul. Îl mărești cu două degete, apoi muți pagina la stânga și la dreapta ca să citești fiecare rând. Pagina a fost desenată pentru ecranul unui calculator, apoi micșorată ca să încapă pe telefon.

## De ce se întâmplă

Browserul unui telefon nu știe dacă o pagină a fost făcută pentru telefoane. Ca să fie sigur, desenează fiecare pagină ca și cum ecranul ar avea vreo 980 de pixeli lățime, ca pe un calculator. Apoi micșorează tot desenul ca să încapă pe telefon, inclusiv textul.

Așa că și o pagină care ar putea încăpea pe un telefon, cu `max-width`, `rem` și poze cu `max-width: 100%`, apare minusculă.

## `<meta name="viewport">`

Un singur rând în `<head>` îi spune browserului că pagina a fost făcută și pentru telefoane:

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

- `width=device-width`: desenează pagina cât de lat e ecranul de fapt. Un telefon lat de 390 de pixeli primește o pagină lată de 390 de pixeli.
- `initial-scale=1`: începe fără să mărești sau să micșorezi pagina.

**Viewport**-ul e partea din pagină pe care o vezi în fereastră. Acum textul are mărimea lui adevărată, iar pagina încape în lățimea ecranului.

Pe un calculator nu se schimbă nimic. Deschide pagina pe un telefon ca să vezi diferența sau roagă un prieten s-o facă.

Scrie-l exact așa pe fiecare pagină. E același rând pentru orice site, așa că nu trebuie să-l schimbi.

## Strică-l intenționat

Scrie un număr în loc de `device-width`:

```html
<meta name="viewport" content="width=980" />
```

Telefonul desenează din nou pagina lată de 980 de pixeli și o micșorează: text minuscul, ca fără niciun rând. O mică greșeală de scriere, ca `width=device_width`, face la fel. Browserul nu cunoaște cuvântul, așa că îl ignoră.

---

## Misiune: Făcut pentru telefoane

**Ce vei vedea**: pe un calculator, paginile arată ca înainte. Pe un telefon, textul e la fel de mare ca în celelalte aplicații, iar pagina e cât ecranul de lată.

Mulți vizitatori deschid site-ul stației pe telefon, în naveta care îi duce la stație. Azi, fiecare pagină apare minusculă acolo, ca un site vechi.

- Fiecare pagină, inclusiv fiecare pagină din wiki, e făcută pentru lățimea telefonului.
- Fiecare pagină are rândul cu `width=device-width` în `<head>`-ul ei.
