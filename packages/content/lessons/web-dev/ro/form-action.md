O scrisoare fără adresă pe plic nu ajunge nicăieri, oricât de frumoasă ar fi. Un formular e la fel. Trebuie să știe unde să meargă și cum să ajungă acolo.

## `action`: unde merge

Un formular îl citește un server: un calculator undeva, care face ceva cu el. Salvează o comandă sau caută jocuri. Atributul `action` ține adresa paginii de pe server care citește formularul:

```html preview
<form action="https://games.example/search">
  <label for="q">Cauta jocuri</label><br />
  <input id="q" name="q" />
  <button>Cauta</button>
</form>
```

Scrie `sah` și dă click pe **Cauta**. Aici, ca în editorul tău, pagina rămâne unde e, iar rândul de sub ea spune ce ar trimite formularul. Pe un site adevărat, browserul ar deschide adresa asta:

```text
https://games.example/search?q=sah
```

E adresa formularului, un `?`, apoi aceleași perechi `nume=valoare`, legate cu `&`. Un formular fără `action` merge la adresa propriei pagini.

## `method`: cum merge

Atributul `method` spune cum călătoresc perechile. Sunt două feluri.

`get` le pune în adresă, ca mai sus. Asta face un formular când nu are metodă. E bun pentru o căutare: poți salva adresa, o poți trimite unui prieten și poți deschide din nou aceleași rezultate.

`post` le pune în mesajul către server, nu în adresă. Bara de adrese arată doar action-ul. Folosește-l când formularul schimbă ceva, cum ar fi o comandă, o înscriere sau o rezervare, și când ține date personale:

```html
<form action="https://pizza.example/order" method="post">
```

Pe un site adevărat, browserul deschide `https://pizza.example/order` și nimic după. În editor și aici, pagina rămâne totuși unde e. Diferența o vezi doar pe un server adevărat.

## Strică-l intenționat

Uită metoda la comanda de pizza. Ana comandă o pizza, iar browserul deschide:

```text
https://pizza.example/order?name=Ana+Popescu&address=Strada+Lacului+12
```

Un `+` e un spațiu într-o adresă. Acum adresa de acasă a Anei e în bara de adrese, s-o citească oricine stă în spatele ei. E în istoricul browserului și în linkul pe care îl copiază unei prietene. Datele personale nu-și au locul într-o bară de adrese.

---

## Misiune: Unde merge?

**Ce vei vedea**: pagina arată la fel, iar consola arată în continuare rândul cu ce se trimite. Diferența e unde ar merge formularul.

Formularul tău de rezervare nu are `action`, așa că s-ar întoarce la `boarding.html`, unde nu-l citește nimeni. Serverul stației citește rezervările la `https://station.example/book`.

- Formularul merge la `https://station.example/book`.
- O rezervare ține date personale, așa că ele nu apar niciodată în bara de adrese.
- Formularul trimite în continuare fiecare căsuță, ca înainte.
