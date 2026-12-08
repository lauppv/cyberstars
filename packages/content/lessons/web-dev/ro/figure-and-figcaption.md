Uită-te la o poză dintr-un ziar sau dintr-un manual. Sub ea e un rând scurt, cu litere mici: cine e în poză sau unde a fost făcută. Poza și rândul ei țin împreună. Dacă pagina mută poza, rândul merge cu ea. HTML are o pereche de taguri exact pentru asta.

## `<figure>`

O **figură** e o poză, un video sau un desen care vine cu propriul rând de text. `<figure>` le ține împreună:

```html preview
<figure>
  <img src="img/station.svg" alt="Centrul auriu al statiei, intr-un inel albastru" width="240" height="150" />
</figure>
<p>Statia face inconjurul Pamantului in 92 de minute.</p>
```

Poza s-a mutat la dreapta și e spațiu deasupra și dedesubtul ei. Sunt stilurile browserului pentru o figură: un margin pe fiecare parte. CSS-ul tău le poate schimba, ca pentru orice cutie.

## `<figcaption>`

`<figcaption>` e rândul de text al figurii, **legenda** ei. Merge în `<figure>`, prima sau ultima:

```html preview
<figure>
  <img src="img/station.svg" alt="Centrul auriu al statiei, intr-un inel albastru" width="240" height="150" />
  <figcaption>Statia, vazuta de pe o nava de aprovizionare.</figcaption>
</figure>
```

Legenda apare sub poză. Arată ca un rând obișnuit de text, dar acum browserul știe că e **despre** poza asta. Un cititor de ecran le citește împreună, așa că cine nu poate vedea poza știe totuși despre ce e legenda.

Legenda nu înlocuiește `alt`. `alt` spune ce arată poza, pentru oamenii care n-o pot vedea. Legenda adaugă ceva ce citește toată lumea: cine, unde, când.

## Și un video e o figură

La fel merge și pentru un video:

```html preview
<figure>
  <video src="video/launch.webm" controls></video>
  <figcaption>O racheta pleaca de pe rampa la apus.</figcaption>
</figure>
```

## Strică-l intenționat

Scrie legenda ca `<p>`, nu ca `<figcaption>`. Pagina arată la fel. Dar pentru browser e acum doar încă un paragraf din figură, nu legenda figurii, iar un cititor de ecran nu-l mai citește cu poza. Ca la `<header>` și `<nav>`, tagul potrivit spune ce **este** o parte, chiar și când nu se vede.

Apoi mută `<figcaption>` în afară, după `</figure>`. O legendă din afara unei figuri nu ține de nimic: e un rând de text de capul lui, departe de poza lui.

---

## Misiune: O legendă pentru lansare

**Ce vei vedea**: pe pagina de bord, video-ul lansării, puțin depărtat de marginea paginii, cu un rând sub el ca „Flight SL-101 leaves the pad for Moon Base, filmed from the launch tower.”

Video-ul lansării de pe pagina de bord are un titlu deasupra. Dar nimic nu spune ce zbor arată sau de unde a fost filmat.

- Video-ul lansării (`#launch-video`) și o legendă a ta despre el sunt o singură figură, în partea principală a paginii de bord.
- Video-ul lansării are în continuare butoanele și cuvintele lui și așteaptă un click pe play.
- Camera de pe rampă și numărătoarea inversă merg ca înainte.
