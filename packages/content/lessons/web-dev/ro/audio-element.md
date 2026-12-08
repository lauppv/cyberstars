Gândește-te la un mesaj vocal de la un prieten. Nu e nicio poză, doar o bară cu un buton de play și timpul. Apeși play când ești gata să asculți. Un sunet de pe o pagină web merge la fel.

## `<audio>`

`<audio>` pune un sunet pe pagină. Merge ca `<video>`: `src` numește fișierul, `controls` cere butoanele, iar la sfârșit vine `</audio>`. Cursul îți dă un sunet scurt, numărătoarea inversă dinaintea unei lansări:

```html preview
<audio src="audio/countdown.mp3" controls></audio>
```

Vezi o bară: un buton de play, timpul și un buton pentru sunet. Apasă play: trei bipuri scurte, apoi unul lung.

`.mp3` e un fel de fișier de sunet, cum `.webm` e un fel de video. Orice browser îl poate reda.

## Fără butoane, fără sunet

Scoate `controls`, cu un rând de text înainte și după sunet:

```html preview
<p>Inainte de sunet</p>
<audio src="audio/countdown.mp3"></audio>
<p>Dupa sunet</p>
```

Cele două rânduri se ating, fără nimic între ele. Un video fără butoane își arată totuși prima imagine, dar un sunet n-are imagine. Fără bara lui, nu ocupă niciun loc pe pagină și nimeni nu-l poate reda. Așa că un sunet primește mereu `controls`.

## Un sunet îl așteaptă pe vizitator

Adaugă `autoplay` în primul exemplu. Nu se aude nimic, iar bara așteaptă la început. Ca la un video, browserul nu lasă o pagină să facă singură zgomot. `muted` nu ajută aici: numărătoarea fără sunet e doar liniște. Un sunet de pe pagina ta așteaptă mereu un click pe play.

## Strică-l intenționat

Scrie greșit drumul: `countdown.mp3`, fără folderul `audio/`. Bara e tot acolo, dar play nu face nimic, iar în editorul tău consola spune ce fișier n-a putut găsi.

Apoi pune drumul înapoi și uită `</audio>` în exemplul cu cele două rânduri. „Dupa sunet” a dispărut. Browserul crede că e în sunet, iar el nu arată nimic din ce e într-un `<audio>`.

---

## Misiune: Numărătoarea inversă

**Ce vei vedea**: pe pagina de bord, sub video-ul lansării, un titlu ca „The countdown” și o bară cu un buton de play. Un click pe play dă trei bipuri scurte și unul lung.

Înainte de fiecare lansare, stația pune numărătoarea inversă, iar echipajul vrea s-o audă din nou pe pagina de bord. Cursul îți dă sunetul: `audio/countdown.mp3` e deja în fișierele site-ului tău.

- Pe pagina de bord, în partea ei principală, adaugă sunetul `audio/countdown.mp3`, cu id-ul `countdown` și butoanele lui.
- Îl așteaptă pe vizitator: nu pornește singur.
- Cele două video-uri merg ca înainte.
