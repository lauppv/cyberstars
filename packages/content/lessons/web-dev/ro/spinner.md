Deschizi un video pe telefon și, o secundă, încă nu e acolo. Ce vezi? Un cerculeț care se învârte. Îți spune: „Lucrez la asta, nu pleca.” Fără el, ai crede că telefonul s-a blocat. Azi vei face singur cercul ăsta, doar cu CSS. Se numește **spinner**.

## Un inel cu o parte colorată

Un spinner e un inel care se învârte. Știi deja fiecare bucată a lui:

- o cutie la fel de lată cât e de înaltă,
- o bordură de jur împrejurul ei,
- colțuri atât de rotunde încât cutia devine cerc (`border-radius: 50%`),
- și o parte a bordurii în altă culoare, ca să-l vezi cum se învârte.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .rotita {
    width: 40px;
    height: 40px;
    border: 5px solid #1e3a5f;
    border-top-color: #ffd166;
    border-radius: 50%;
  }
  /* /show */
</style>
<div class="rotita"></div>
```

Ce vezi? Un inel închis la culoare, cu sfertul de sus galben. `border` le dă tuturor celor patru laturi aceeași bordură, apoi `border-top-color` schimbă doar culoarea celei de sus. Ordinea contează: scris înainte de `border`, ar fi înlocuit.

## Fă-l să se învârtă

Acum animația pe care o știi de pe pagina de setări: `@keyframes` cu `rotate()` și `infinite`, ca să nu se oprească niciodată. Un spinner se învârte tot timpul cu aceeași viteză, așa că funcția lui de timp e `linear`:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .rotita {
    width: 40px;
    height: 40px;
    border: 5px solid #1e3a5f;
    border-top-color: #ffd166;
    border-radius: 50%;
    animation: roteste 1s linear infinite;
  }

  @keyframes roteste {
    to {
      transform: rotate(360deg);
    }
  }
  /* /show */
</style>
<div class="rotita"></div>
```

Inelul face o tură în fiecare secundă, la nesfârșit. O regulă de cadre cheie doar cu `to` pornește de la felul în care arată oricum elementul: aici, deloc rotit.

Schimbă `linear` în `ease` și uită-te din nou. Acum încetinește la finalul fiecărei ture, ca și cum ar fi obosit. De asta spinnerele folosesc `linear`.

## Un spinner într-un rând de text

Un spinner stă des înaintea unui text, ca „Se încarcă...”. Un `<span>` încape într-un rând, dar un span e inline: ignoră `width` și `height`. `display: inline-block` îl face o cutie care stă tot în rând:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .rotita {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 3px solid #1e3a5f;
    border-top-color: #ffd166;
    border-radius: 50%;
    vertical-align: middle;
    animation: roteste 1s linear infinite;
  }
  /* /show */

  @keyframes roteste {
    to {
      transform: rotate(360deg);
    }
  }
</style>
<!-- show -->
<p><span class="rotita" aria-hidden="true"></span> Se incarca video-ul...</p>
<!-- /show -->
```

Span-ul e doar pentru ochi, așa că `aria-hidden="true"` ține un cititor de ecran departe de el. Cuvintele „Se incarca video-ul...” spun deja tot.

## Strică-l intenționat

Scoate `display: inline-block;` din ultimul exemplu. Spinnerul devine o linie foarte subțire: span-ul nu mai are lățime și înălțime ale lui, doar bordurile. Apoi scoate `border-radius: 50%;`: se învârte un pătrat, care seamănă mai mult cu un ventilator stricat decât cu un spinner.

---

## Misiune: Trackerul lucrează la asta

**Ce vei vedea**: rândul de încărcare începe acum cu un inel mic, cam cât literele, cu o parte în altă culoare. Se învârte întruna înainte de `Loading the starships...`.

Rândul de încărcare al trackerului spune doar că se încarcă. Un spinner înaintea lui ar arăta că pagina chiar lucrează.

- În paragraful `tracker-status`, înaintea textului, adaugă un element cu clasa `spinner` pe care îl întâlnește doar ochiul.
- Spinnerul e un inel rotund, cu o bordură de cel puțin 2px de jur împrejur.
- E lat și înalt între 16px și 48px, cu o parte în altă culoare.
- Se învârte întruna și nu se oprește niciodată singur.
- Stă pe loc pentru un vizitator care cere mai puțină mișcare: pe dispozitivul lui sau cu Less pe pagina de setări.

Un span ignoră `width` și `height` până devine inline block.
