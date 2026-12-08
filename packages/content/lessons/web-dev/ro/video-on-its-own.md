Deschide site-ul unui magazin sau al unui hotel și de multe ori sus e un video scurt: valuri pe o plajă, o bucătărie aglomerată, un oraș noaptea. Pornește singur, nu face niciun sunet, iar când se termină, o ia de la capăt. Trei atribute ale lui `<video>` fac asta.

## `autoplay`

`autoplay` îi cere browserului să pornească video-ul imediat ce se deschide pagina. Încearcă-l singur:

```html preview
<video src="video/launch.webm" autoplay controls></video>
```

Nu se mișcă nimic! Video-ul așteaptă pe prima imagine, ca și cum `autoplay` n-ar fi acolo. Browserele nu lasă o pagină să pornească singură un video cu sunet. Gândește-te la o pagină care face brusc zgomot cât ești la oră sau în autobuz. Browserul oprește asta.

## `muted`

`muted` oprește sunetul video-ului. Un video fără sunet **are voie** să pornească singur:

```html preview
<video src="video/launch.webm" autoplay muted controls></video>
```

Acum racheta urcă singură și nu auzi nimic. Uită-te la butonul pentru sunet din bară: arată că sunetul e oprit. Un vizitator îl poate apăsa totuși ca să audă video-ul.

## `loop`

Video-ul are cinci secunde. Apoi se oprește pe ultima imagine: un cer gol. `loop` îl pornește din nou de la început de fiecare dată când se termină:

```html preview
<video src="video/launch.webm" autoplay muted loop controls></video>
```

Uită-te la el zece secunde: racheta pleacă iar și iar.

Toate trei n-au valoare, ca `controls`. Ordinea lor nu contează.

## Păstrează butoanele

Un video care se mișcă singur poate face greu de citit pagina de lângă el. Pentru unii oameni e mult mai rău de atât. Așa că și un video care pornește singur își păstrează `controls`. Așa, oricine îl poate pune pe pauză.

## Strică-l intenționat

Scoate `muted` din ultimul exemplu. Video-ul nu se mai mișcă: browserul refuză să pornească un video cu sunet, iar `loop` n-are ce repeta. Dacă un video cu `autoplay` stă pe loc, verifică întâi `muted`.

Apoi pune `muted` înapoi și scoate `loop`. Racheta pleacă o dată, iar video-ul se oprește pe cerul gol.

---

## Misiune: Camera de pe rampă

**Ce vei vedea**: pe pagina de bord, un al doilea video, cu un titlu ca „The launch pad, live”. Pornește singur când se deschide pagina, nu face niciun sunet și o ia de la capăt de fiecare dată când se termină. Video-ul lansării de sub el rămâne pe prima imagine până când cineva apasă play.

Stația are o cameră pe rampa de lansare, iar echipajul vrea s-o vadă tot timpul pe pagina de bord. Cursul are un singur video, așa că și camera de pe rampă arată `video/launch.webm`.

- Pe pagina de bord, în partea ei principală, adaugă un video cu `video/launch.webm`, cu id-ul `pad-camera`.
- Pornește singur când se deschide pagina, fără sunet.
- O ia de la capăt de fiecare dată când se termină.
- Camera de pe rampă are butoanele ei, ca un vizitator s-o poată pune pe pauză.
- Video-ul lansării (`#launch-video`) așteaptă în continuare un click pe play.
