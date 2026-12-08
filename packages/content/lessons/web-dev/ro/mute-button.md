Într-un apel video există un buton pentru microfon. Îl apeși și nu te mai aude nimeni. Îl apeși din nou și oamenii te aud. Apelul merge tot timpul: doar sunetul se schimbă. Și un video de pe o pagină are un astfel de comutator pentru sunet.

## `muted` din JavaScript

Știi atributul `muted` din HTML: un video care pornește fără sunet. În JavaScript, `muted` e o proprietate a video-ului, `true` sau `false`, pe care o poți citi și schimba cât timp rulează:

```html preview
<video id="film" src="video/launch.webm" width="320" autoplay muted loop></video>
<button type="button" id="sunet">Porneste sunetul</button>
<script>
  const film = document.querySelector("#film");
  document.querySelector("#sunet").addEventListener("click", () => {
    film.muted = false;
  });
</script>
```

Video-ul rulează singur, fără sunet, pentru că e pe mut. Apasă butonul și auzi racheta: `film.muted = false` pornește sunetul. Video-ul nu se oprește și nu o ia de la capăt. Doar nu mai e pe mut.

## Un buton, în ambele sensuri

`!` transformă `true` în `false` și `false` în `true`. Așa că `film.muted = !film.muted` schimbă sunetul, oricum ar fi fost:

```html preview
<video id="film" src="video/launch.webm" width="320" autoplay muted loop></video>
<button type="button" id="sunet">Cu sunet</button>
<script>
  const film = document.querySelector("#film");
  const sunet = document.querySelector("#sunet");
  sunet.addEventListener("click", () => {
    film.muted = !film.muted;
    sunet.textContent = film.muted ? "Cu sunet" : "Fara sunet";
  });
</script>
```

Ca butonul de pornire, și ăsta spune ce va face mai departe: „Cu sunet” cât timp video-ul e pe mut, „Fara sunet” cât timp îl auzi.

## Proprietatea, nu atributul

Atributul `muted` din HTML spune doar cum **pornește** video-ul. Dacă schimbi atributul mai târziu, cu `setAttribute` sau `removeAttribute`, nu schimbi sunetul unui video care rulează deja. Proprietatea, `film.muted`, e comutatorul care contează cât timp rulează.

## Strică-l intenționat

Scrie `film.muted = !film.muted;` de două ori în aceeași funcție. Fiecare click oprește sunetul și îl pornește la loc imediat, așa că pare că nu se întâmplă nimic. Iar dacă schimbi doar textul, fără `film.muted`, butonul spune „Fara sunet” în timp ce video-ul rămâne mut. Verifică amândouă: ce auzi și ce spune butonul.

---

## Misiune: Sunet pentru camera de pe rampă

**Ce vei vedea**: sub legenda camerei de pe rampă, un buton care spune `Sound on`. Un click pornește sunetul camerei, în timp ce ea rulează în continuare, iar butonul spune `Sound off`. Încă un click oprește din nou sunetul.

Camera de pe rampă rulează fără sunet, ca să poată porni singură. Uneori, echipajul vrea să audă turnul de lansare.

- În panoul camerei de pe rampă, adaugă un buton cu id-ul `mute-pad`, care spune `Sound on`.
- Un click cât timp camera de pe rampă e pe mut îi pornește sunetul, iar butonul spune `Sound off`.
- Un click cât timp o auzi o pune pe mut, iar butonul spune `Sound on`.
- Camera de pe rampă rulează tot timpul.
