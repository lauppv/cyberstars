Imaginează-ți o carte în care titlul unui capitol e mai mic decât titlurile subcapitolelor din el. Iar unele capitole sar direct la subcapitole mititele, în alte subcapitole. Te-ai pierde. Mărimea unui titlu ar trebui să-ți spună cât de mare e partea pe care o începe.

Pe o pagină web, poate vrei să alegi un titlu după cum **arată**: „îl vreau puțin mai mare, deci `h2`”. Nu face asta. Alegi un titlu după ce **înseamnă** partea. Cât de mare arată e treaba CSS-ului, pe care îl vei învăța curând.

## Două reguli

**Un singur `h1` pe fiecare pagină.** `h1` e numele întregii pagini, ca titlul de pe coperta unei cărți. O carte are o singură copertă.

**Nu sări niciodată peste un nivel.** Sub un `h2` vine un `h3`, nu un `h4`. Să urci înapoi e în regulă: după un `h3` poți începe un `h2` nou.

Pagina asta respectă ambele reguli:

```html preview
<h1>Jocurile mele preferate</h1>
<h2>Jocuri de masa</h2>
<h3>Sah</h3>
<h4>Deschideri</h4>
<h3>Monopoly</h3>
<h2>Jocuri video</h2>
```

Ca un cuprins:

```text
Jocurile mele preferate
  Jocuri de masa
    Sah
      Deschideri
    Monopoly
  Jocuri video
```

Fiecare pas coboară cel mult un nivel. Deschideri e un `h4` pentru că e o parte din Șah.

## De ce contează

Oamenii care nu văd ecranul folosesc un **screen reader**: o aplicație care citește pagina cu voce tare. Poate face o listă cu titlurile și poate sări între ele, ca într-un cuprins. Motoarele de căutare citesc titlurile la fel, ca să înțeleagă despre ce e o pagină. Când nivelurile sunt corecte, lista are sens. Când sari peste niveluri sau le repeți, nu mai are.

## Strică-l intenționat

Iată ambele greșeli:

```html preview
<h1>Jocurile mele preferate</h1>
<h2>Jocuri de masa</h2>
<h4>Sah</h4>
<h1>Jocuri video</h1>
```

Pe pagină vezi doar mărimi diferite. Dar cuprinsul e stricat:

- Șah e un `h4` chiar sub un `h2`. Unde e `h3`-ul lui?
- Jocuri video e un al doilea `h1`, ca și cum pagina ar avea două coperți.

Rezolvarea: Șah devine `h3`, iar Jocuri video devine `h2`.

---

## Misiune: Nivelul potrivit

**Ce vei vedea**: citită ca un cuprins, pagina ta arată cam așa:

```text
Welcome aboard
  About the Station
    The Greenhouse
  Today on Board
    Morning Shift
    Night Shift
```

Fișierul tău `index.html` are părți cu titluri `<h2>` și `<h3>`. Adaugă o parte mai mică în prima parte și păstrează fiecare nivel corect.

- Prima ta parte `<h2>` are în ea o parte mai mică.
- Titlul părții mai mici e cu un nivel sub `<h2>`.
- Partea mai mică are un paragraf sub titlul ei.
- Pagina are exact un `<h1>`.
- Niciun titlu nu sare peste un nivel.
