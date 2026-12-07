O telecomandă de televizor are un buton mare. Îl apeși și filmul pornește. Îl apeși din nou și se pune pe pauză. Butoanele video-ului de pe o pagină sunt ca o telecomandă mică lipită de ecran. Un script își poate face propria telecomandă, oriunde pe pagină.

## `play()` și `pause()`

Un element `<video>` sau `<audio>` are metode prin care îl controlezi: `play()` îl pornește, iar `pause()` îl oprește acolo unde e:

```html preview
<video id="film" src="video/launch.webm" width="320"></video>
<button type="button" id="porneste">Porneste</button>
<button type="button" id="opreste">Pauza</button>
<script>
  const film = document.querySelector("#film");
  document.querySelector("#porneste").addEventListener("click", () => {
    film.play();
  });
  document.querySelector("#opreste").addEventListener("click", () => {
    film.pause();
  });
</script>
```

Video-ul n-are `controls`, așa că aceste două butoane sunt singurul mod de a-l porni și opri. Apasă Porneste, apoi Pauza, apoi din nou Porneste: merge mai departe de unde s-a oprit.

## `paused`: e oprit?

Proprietatea `paused` a elementului e `true` cât timp nu rulează și `false` cât timp rulează. Cu ea, un singur buton le poate face pe amândouă:

```html preview
<video id="film" src="video/launch.webm" width="320"></video>
<button type="button" id="telecomanda">Porneste</button>
<script>
  const film = document.querySelector("#film");
  const telecomanda = document.querySelector("#telecomanda");
  telecomanda.addEventListener("click", () => {
    if (film.paused) {
      film.play();
      telecomanda.textContent = "Pauza";
    } else {
      film.pause();
      telecomanda.textContent = "Porneste";
    }
  });
</script>
```

Butonul spune ce va face mai departe: „Porneste” cât timp video-ul e oprit, „Pauza” cât timp rulează. Asta așteaptă vizitatorii de la o telecomandă.

## Un click lasă sunetul să meargă

Browserele nu lasă o pagină să pornească singură un video cu sunet: ai văzut asta la `autoplay`. Dar `play()` apelat dintr-un click e în regulă, pentru că l-a cerut vizitatorul. Așa că un buton de pornire poate porni un video cu tot cu sunet.

## Strică-l intenționat

Apelează `play()` fără click, direct în script, pe un video cu sunet. Nu pornește nimic, iar consola spune că browserul a refuzat: `play() failed because the user didn't interact with the document first`. E aceeași regulă ca la `autoplay`: sunetul îl așteaptă pe vizitator.

Apoi scrie `film.play` fără paranteze în funcția butonului. Click-ul nu face nimic: fără `()`, doar numești metoda, nu o apelezi.

---

## Misiune: O telecomandă pentru lansare

**Ce vei vedea**: sub legenda ultimei lansări, un buton care spune `Play`. Un click pornește video-ul, iar butonul spune `Pause`. Încă un click îl pune pe pauză, iar butonul spune din nou `Play`.

Echipajul vrea un buton mare și clar care să pornească video-ul lansării, sub legenda lui.

- În panoul ultimei lansări, adaugă un buton cu id-ul `play-launch`, care spune `Play`.
- Un click cât timp video-ul lansării e oprit îl pornește, iar butonul spune `Pause`.
- Un click cât timp rulează îl pune pe pauză, iar butonul spune `Play`.
- Video-ul își păstrează propriile butoane.

`paused` îți spune care dintre cele două ar trebui să facă click-ul.
