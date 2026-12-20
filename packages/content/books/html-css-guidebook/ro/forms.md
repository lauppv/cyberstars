# Formulare {#forms}

Formularele HTML se folosesc ca să strângi **date de la utilizatori** pentru tot felul de motive, de la plata unei comenzi într-un magazin online, la formulare de contact, la abonări prin email și multe altele. HTML are un set complet de **tipuri de câmpuri** și alte elemente și atribute legate de ele. Aici e doar partea cea mai de bază.

## Elementul form {#the-form-element}

Toate câmpurile și tot restul conținutului unui formular trebuie puse în elementul HTML `form`. Acesta e un container pentru toate câmpurile și le leagă împreună, într-un singur grup de date introduse.

```html
<form action="">
</form>
```

### Atributul action {#the-action-attribute}

În exemplul de mai sus, observă că tagul form are un atribut `action`. Acest atribut conține calea spre un script care primește și prelucrează datele trimise din formular. Fișierul poate fi javascript sau alt limbaj de programare și poate salva datele într-o bază de date, le poate trimite pe email sau le poate folosi ca să plătească un produs. Oricum ar fi, pentru HTML contează doar ca atributul `action` să arate spre fișierul corect.

```html
<form action="filename.js">
</form>
```

## Elementul input {#the-input-element}

Multe câmpuri de formular (dar nu toate) se creează cu elementul `input`. Acesta e un tag care se închide singur și își stabilește comportamentul prin atribute.

```html
<input type="text">
```

### Atributul type {#the-type-attribute}

Cel mai important atribut al elementului `input` este atributul `type`, care îi spune ce fel de câmp trebuie să fie. Câteva exemple de valori:

- `text`
- `email`
- `url`
- `number`
- `password`
- `range`
- `file`
- `submit`

```demo
{
  "html": "<form action=\"\">\n\n\t<label>Text</label>\n\t<input type=\"text\">\n\n\t<label>Email</label>\n\t<input type=\"email\">\n\n\t<label>URL</label>\n\t<input type=\"url\">\n\n\t<label>Number</label>\n\t<input type=\"number\">\n\n\t<label>Password</label>\n\t<input type=\"password\">\n\n\t<label>Range</label>\n\t<input type=\"range\">\n\n\t<label>File</label>\n\t<input type=\"file\">\n\n\t<label>Submit</label>\n\t<input type=\"submit\">\n\n</form>",
  "css": "input {\n\tdisplay: block;\n\tmargin-bottom: 1rem;\n}"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să completezi câteva câmpuri cu un tip greșit de conținut. Pune cifre în câmpul de email. Pune un email în câmpul de număr. Ce se întâmplă când încerci să trimiți formularul?

## Elementul textarea {#the-textarea-element}

Elementul `textarea` creează un câmp de text mare, pe mai multe rânduri. Are nevoie de un tag de deschidere și unul de închidere, iar orice text dintre cele două taguri completează singur câmpul.

```demo
{
  "html": "<label>Textarea</label>\n<textarea></textarea>",
  "css": "textarea {\n\tdisplay: block;\n\tmargin-bottom: 1rem;\n}"
}
```

> [!TIP] Încearcă
> Ce se întâmplă când scrii mai multe rânduri de text în câmpul textarea de mai sus?

## Select și option {#select--option}

Elementul `select` creează o listă derulantă din care alegi, iar elementul `option`, pus într-un `select`, dă variantele de ales. Amândouă elementele au nevoie de un tag de deschidere și unul de închidere.

```demo
{
  "html": "<label>Select</label>\n<select>\n\t<option>Option 1</option>\n\t<option>Option 2</option>\n\t<option>Option 3</option>\n</select>",
  "css": "select {\n\tdisplay: block;\n\tmargin-bottom: 1rem;\n}"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să schimbi textul elementelor option. Ce se întâmplă când dai clic pe câmp?

### Atributul value {#the-value-attribute}

Uneori vrei ca utilizatorul să vadă la un `option` altceva decât datele care se salvează când se trimite formularul. De exemplu, într-o listă de state, poate vrei ca utilizatorul să le vadă scrise întreg (Texas), dar formularul să trimită de fapt abrevierea statului (TX). În astfel de cazuri, poți folosi atributul `value` ca să spui ce date trebuie trimise:

```demo
{
  "html": "<label>Select Your State</label>\n<select>\n\t<option value=\"NH\">New Hampshire</option>\n\t<option value=\"TX\">Texas</option>\n\t<option value=\"UT\">Utah</option>\n</select>",
  "css": "select {\n\tdisplay: block;\n\tmargin-bottom: 1rem;\n}"
}
```

### O primă variantă gri, care nu se poate alege {#showing-a-grayed-out-first-option}

Uneori vrei ca primul lucru afișat într-un `select` să fie ceva de genul „Alege una”. În astfel de cazuri, poți folosi un `option` care are atributul `disabled` (ca să nu poată fi ales), atributul `hidden` (ca să nu apară în lista derulantă) și atributul `selected` (ca să apară implicit):

```demo
{
  "html": "<label>Select One</label>\n<select>\n\t<option disabled hidden selected>Choose One</option>\n\t<option>Option 1</option>\n\t<option>Option 3</option>\n</select>",
  "css": "select {\n\tdisplay: block;\n\tmargin-bottom: 1rem;\n}"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, ce se întâmplă când scoți atributul *disabled* de pe prima variantă? Dar când scoți atributul *hidden*? Și atributul *selected*?

## Atributul name {#the-name-attribute}

Când se trimite un formular, datele introduse de utilizator sunt trimise spre prelucrare fișierului dat în atributul `action` al elementului `form`, cum am spus mai sus. Dar calculatorul are nevoie de un fel de a ști ce date vin din fiecare câmp al formularului. Ca să-i dai această informație, e important să pui un atribut `name`, care numește datele fiecărui câmp dintr-un formular.

```html
<input type="text" name="message-subject">
```

Atributul `name` seamănă cu elementul `label`, despre care vorbim mai jos, prin faptul că numește diferitele câmpuri ale formularului. Dar, în timp ce elementul `label` numește un câmp pentru oameni, atributul `name` numește câmpul pentru calculatorul care prelucrează formularul trimis.

## Elementul label {#the-label-element}

Poate ai observat, în exemplele de dinainte, cum elementul `label` a fost folosit ca să numească fiecare câmp. Asta e treaba lui, dar lipsește ceva. Fiecare etichetă trebuie să aibă atributul `for`, care trebuie să fie la fel cu `id`-ul pus pe câmpul ei. Așa browserul știe ce etichetă e pentru ce câmp.

```html
<label for="user-name">Your Name</label>
<input type="text" id="user-name" name="user-name">
```

## Butoane de trimitere {#submit-buttons}

Butoanele de trimitere, care trimit datele introduse în toate câmpurile formularului, se pot crea în câteva feluri. Formularul se trimite cam la fel, oricare ar fi felul folosit.

### Input cu type submit {#input-with-a-type-of-submit}

Ca la atâtea alte câmpuri de formular, se poate folosi elementul `input`, cu atributul `type` potrivit. În cazul ăsta, `type="submit"`. Implicit, pe buton scrie „submit” (trimite), dar textul se poate schimba cu atributul `value`.

```demo
{
  "html": "<input type=\"submit\" value=\"Button Text\">",
  "css": ""
}
```

### Elementul button {#the-button-element}

Elementul `button` se poate folosi ca să trimită un formular, dar și ca să pornească acțiuni javascript. Ca să-l folosești pentru un formular, pune-i atributul `type="submit"`. Una dintre principalele diferențe dintre elementul `button` și `input` este că `button` are nevoie de un tag de închidere separat. Orice text pui între tagul de deschidere și cel de închidere e textul care apare pe buton.

```demo
{
  "html": "<button type=\"submit\">Button Text</button>",
  "css": ""
}
```

## Alte atribute {#additional-attributes}

Există o mulțime de atribute care se pot pune pe câmpurile unui formular, ca să le controlezi comportamentul. Aici ne uităm doar la câteva dintre ele.

### Atributul required {#the-required-attribute}

Atributul `required` se poate pune pe orice câmp de formular. Dacă acel câmp e lăsat gol când utilizatorul încearcă să trimită formularul, browserul arată o eroare care spune că trebuie completat.

```html
<input type="text" required>
```

### Atributul disabled {#the-disabled-attribute}

Atributul `disabled` se poate pune pe orice câmp de formular. Practic, „oprește” câmpul și nu-l lasă pe utilizator să-l folosească.

```html
<input type="text" disabled>
```

### Atributul placeholder {#the-placeholder-attribute}

Atributul `placeholder` primește un text sau altă valoare potrivită, care apare ca un text de ajutor („placeholder”), ca să arate unde și cum trebuie să scrie utilizatorul.

```html
<input type="text" placeholder="Some Placeholder Text">
```

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0te9p)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-forms)

## Resurse {#resources}

- [Formulare HTML pe MDN](https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms)
- [Câmpuri checkbox pe MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox)
- [Butoane radio pe MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio)
- [Datalist, ca să sugerezi valori pentru câmpuri](https://css-tricks.com/datalist-is-for-suggesting-values-without-enforcing-values/)
