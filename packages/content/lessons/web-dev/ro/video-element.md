Gândește-te la un video de pe telefonul tău. Apeși play și pornește, apeși pauză și se oprește și poți muta un punct mic de-a lungul unei linii ca să sari înainte. Butoanele astea arată aproape la fel pe orice site. Asta pentru că nu le desenează site-ul: le desenează browserul. În HTML, un singur tag aduce un video și butoanele lui.

## `<video>`

`<video>` pune un video pe pagină. Ca la `<img>`, `src`-ul lui spune ce fișier să arate. Cursul îți dă un video scurt cu lansarea unei rachete, `video/launch.webm`:

```html preview
<video src="video/launch.webm" controls></video>
```

Ce vezi? Prima imagine din video: o rachetă pe turnul ei. Sub ea e o bară cu un buton de play, timpul și un buton pentru sunet. Apasă play și uită-te.

`.webm` e un fel de fișier video, cum `.png` e un fel de poză. Orice browser modern îl poate reda.

Spre deosebire de `<img>`, `<video>` are un tag de închidere, `</video>`. Nu-l uita.

## `controls`

`controls` îi cere browserului butoanele. E un atribut fără valoare, ca `required` pe o căsuță dintr-un formular: ori e acolo, ori nu e. Scoate-l:

```html preview
<video src="video/launch.webm"></video>
```

Video-ul e tot pe pagină, dar îi vezi doar prima imagine. Nu e niciun buton de play, iar un click nu face nimic. Un vizitator nu-l poate porni. Așa că un video pe care oamenii trebuie să-l vadă primește mereu `controls`.

## Un video e o cutie

Un video e o cutie pe pagină, ca o poză. Ăsta are 480 de pixeli lățime, lățimea fișierului lui. Ce știi despre cutii merge și pe el: un margin, un chenar, un `max-width`. Încearcă în primul exemplu: pune video-ul într-o pagină cu un `<style>` care îi dă lui `video` un chenar gros, portocaliu.

## Strică-l intenționat

Scrie greșit numele fișierului: `video/lanch.webm`. Cutia video-ului e tot acolo, dar e goală, iar play nu face nimic. Pagina nu arată nicio eroare. În editorul tău, consola de sub site spune ce fișier n-a putut găsi. Când un video rămâne gol, verifică întâi drumul lui.

Apoi pune numele înapoi și șterge `</video>`, într-o pagină cu un paragraf după video:

```html preview
<video src="video/launch.webm" controls>
<p>Urmatoarea lansare: vineri.</p>
```

Paragraful a dispărut. Fără `</video>`, browserul crede că paragraful e **în** video, iar el nu arată ce e într-un video. Pune `</video>` înapoi și paragraful revine.

---

## Misiune: Pagina de bord

**Ce vei vedea**: o pagină nouă, `dashboard.html`, care arată ca celelalte pagini. Are headerul cu numele stației și butonul Menu, un titlu ca „Mission Dashboard”, video-ul lansării cu butoanele lui și footerul.

Echipajul vrea o pagină pe care să vadă repede toată stația. Site-ul tău primește o pagină nouă pentru asta: **pagina de bord** (în engleză, **dashboard**). Prima ei bucată e video-ul ultimei lansări. Ți-l dă cursul: `video/launch.webm` e deja în fișierele site-ului tău.

- `dashboard.html` e o pagină întreagă, ca celelalte: în engleză, cu un nume pentru tab-ul ei și cu `style.css` al site-ului.
- Are același header și același footer ca fiecare pagină, iar conținutul ei e în `<main>`, cu un singur titlu cel mai mare.
- Meniul ei se deschide din butonul Menu, ca pe celelalte pagini.
- În partea ei principală, adaugă video-ul lansării, cu id-ul `launch-video` și butoanele lui.
- Meniul fiecărei pagini are un link către `dashboard.html`, inclusiv pagina comandantului.

`menu.js` deschide meniul, așa că și pagina nouă are nevoie de el.
