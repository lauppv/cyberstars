Te-ai uitat vreodată la un video în autobuz, cu sunetul oprit, citind cuvintele de jos? Mulți oameni se uită așa. Pentru oamenii care nu aud, cuvintele alea sunt singurul fel de a urmări video-ul. Cuvintele unui video se numesc **subtitrări** (în engleză, **captions**): ce spun oamenii și sunetele, ca „[se închide o ușă]”.

## Un fișier cu cuvinte și timpii lor

Subtitrările sunt într-un fișier text al lor, lângă video. Felul lui e **WebVTT**, iar numele lui se termină în `.vtt`. Site-ul tău are acum unul, `video/launch.vtt`. Deschide-l:

```text
WEBVTT

00:00.000 --> 00:01.000
[The engines start: a low rumble]

00:01.000 --> 00:05.000
[The rumble grows as the rocket rises]
```

Primul rând e mereu `WEBVTT`. Apoi vin bucățile de text, cu un rând gol între ele. Fiecare bucată are întâi timpii ei. De la 0 secunde la 1 secundă apar primele cuvinte. De la 1 la 5 secunde apar celelalte. `00:01.000` înseamnă minute, secunde și miimi de secundă.

## `<track>`

`<track>` îi dă unui video cuvintele lui. Merge **în** `<video>`, între `<video>` și `</video>`. Ca `<img>`, n-are tag de închidere:

```html
<video src="video/launch.webm" controls>
  <track src="video/launch.vtt" kind="captions" srclang="en" label="English" />
</video>
```

- `src` numește fișierul cu cuvinte.
- `kind="captions"` spune că sunt subtitrări: cuvintele și sunetele, pentru oamenii care nu aud.
- `srclang="en"` spune limba lor, ca `lang="en"` pe o pagină.
- `label="English"` e numele pe care vizitatorul îl vede în meniul video-ului.

Subtitrările încă nu apar. Bara video-ului are o variantă nouă pentru ele: un buton marcat **CC** sau un rând în meniul lui **⋮**, în funcție de browser. Alege English acolo: cuvintele apar jos pe video.

Exemplul ăsta are nevoie de fișierul cu cuvinte, așa că încearcă-l în editorul tău, pe pagina de bord: site-ul de acolo are `video/launch.vtt`.

## `default`

`default` arată subtitrările de la început, ca vizitatorul să nu trebuiască să le caute. N-are valoare, ca `controls`:

```html
<track src="video/launch.vtt" kind="captions" srclang="en" label="English" default />
```

Apasă play: „[The engines start: a low rumble]” apare jos pe video. Vizitatorul poate opri totuși subtitrările din bara video-ului.

## Strică-l intenționat

Șterge primul rând din `video/launch.vtt`, `WEBVTT`. Varianta pentru subtitrări e tot acolo, dar nu apare niciun cuvânt: fără rândul ăla, browserul nu citește deloc fișierul.

Apoi pune `WEBVTT` înapoi și mută `<track>` în afara video-ului, după `</video>`. Varianta pentru subtitrări a dispărut din bara video-ului. Un `<track>` ține de `<video>`-ul în care e. În afara unui video, nu ține de nimic.

---

## Misiune: Cuvinte pentru lansare

**Ce vei vedea**: deschide pagina de bord și apasă play pe video-ul lansării. Jos pe video citești „[The engines start: a low rumble]”, apoi „[The rumble grows as the rocket rises]”. Meniul video-ului oferă „English”.

Nu toată lumea de pe stație aude, iar video-ul lansării are doar sunet. Cursul îți dă cuvintele lansării: `video/launch.vtt` e acum în site-ul tău.

- Video-ul lansării (`#launch-video`) își ia subtitrările din `video/launch.vtt`.
- Subtitrările sunt în engleză (`en`), cu numele „English” în meniul video-ului.
- Apar de la început, fără ca vizitatorul să le pornească.
- Poți schimba cuvintele din fișier, cât timp se potrivesc în continuare cu video-ul.
