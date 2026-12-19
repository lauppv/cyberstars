# Linkuri {#links}

Linkurile se creează cu elementul `a` (nu cu elementul `link`). Elementul `a` este, implicit, *inline*. Singurul atribut obligatoriu pentru tagul `a` este atributul `href`. Valoarea lui `href` e destinația spre care linkul trebuie să-l ducă pe utilizator, de exemplu o adresă web sau un email.

## Linkuri absolute {#absolute-links}

**Linkurile absolute** sunt linkuri către un URL complet, care poate fi oriunde pe internet. Au nevoie de `http://` (sau `https://`) la început. Când dai clic pe un astfel de link, se întreabă sistemul DNS, ca să se găsească serverul unde se află conținutul.

```html
<a href="http://imdb.com">IMDB</a>
```

## Linkuri relative {#relative-links}

**Linkurile relative** arată spre conținut local, din directorul proiectului tău. Trebuie să scrii doar numele fișierului și, dacă există, structura de foldere.

```html
<a href="subfolder/about.html">About Page</a>
```

## Linkuri ancoră {#anchor-links}

**Linkurile ancoră** derulează pagina curentă până la locul unui anumit conținut. Atributul `href` arată spre un `id` care se află undeva pe pagină (scris cu un diez în față). Pagina nu se va derula dacă fereastra browserului e prea înaltă ca să se poată derula.

```html
<a href="#id-name">Anchor link</a>

<h2 id="id-name">Target Element</h2>
```

## Linkuri de email {#email-links}

**Linkurile de email**, numite și **linkuri mailto**, deschid o ciornă nouă de email, adresată destinatarului dat, în aplicația de email implicită. Ca linkul să meargă, utilizatorul trebuie să aibă o aplicație de email configurată corect. Valoarea atributului `href` se scrie așa: `mailto:` urmat de adresa de email a destinatarului, fără niciun spațiu nicăieri în href.

```html
<a href="mailto:soandso@fake.edu">Email Me</a>
```

## Atribute opționale {#optional-attributes}

### Atributul title {#the-title-attribute}

Atributul `title` conține un text alternativ care descrie linkul. Screen readerele îl citesc, așa că trebuie folosit când un link nu are în el un text care să-l descrie. Afișează și un mic text (tooltip) când ții mouse-ul deasupra, așa că, din nou, e util când linkul nu conține text, de exemplu o poză pusă ca link.

```html
<a href="somewhere.html" title="Title Text">Link with a title attribute - try hovering over me!</a>
```

### Atributul target {#the-target-attribute}

`target` face ca linkul să se deschidă într-un tab nou. De fapt, singura valoare utilă pentru `target` este `_blank` (cu tot cu linia de jos), care spune că linkul trebuie să se deschidă într-un tab nou.

```html
<a href="http://imdb.com" target="_blank">Link with a target attribute</a>
```

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0ogjh)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-links)

## Unelte {#tool-links}

- [Criptează linkurile de email ca să lupți cu spamul](http://robspangler.com/blog/encrypt-mailto-links-to-stop-email-spam/)
