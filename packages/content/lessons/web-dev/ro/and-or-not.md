„Poți să ieși dacă ți-ai făcut tema **și** ți-ai făcut curat în cameră.” „Luăm autobuzul **sau** un taxi.” „**Nu** atinge.” Regulile de zi cu zi leagă întrebări cu și, sau și nu. JavaScript are aceleași trei cuvinte, scrise ca semne.

## `&&`: și

Ambele părți trebuie să fie adevărate:

```js
const temaFacuta = true;
const cameraCurata = false;
console.log(temaFacuta && cameraCurata);
```

```text
false
```

Camera nu e curată, așa că tot răspunsul e `false`. `&&` e `true` doar când **ambele** părți sunt adevărate.

## `||`: sau

Cel puțin o parte trebuie să fie adevărată:

```js
const vineAutobuzul = false;
const taxiLiber = true;
console.log(vineAutobuzul || taxiLiber);
```

```text
true
```

Autobuzul nu vine, dar e un taxi liber, așa că poți pleca: `true`. `||` e `false` doar când **ambele** părți sunt false. Tasta `|` e de obicei deasupra lui Enter și o scrii cu Shift.

## `!`: nu

`!` transformă `true` în `false` și `false` în `true`:

```js
const ploua = false;
console.log(!ploua);
```

```text
true
```

„Nu plouă” e adevărat.

## Cum legi întrebări

Le folosești des cu comparații:

```js
const varsta = 13;
console.log(varsta >= 12 && varsta <= 18);
```

```text
true
```

„Cel puțin 12 și cel mult 18”: un adolescent.

## Strică-l intenționat

Folosește un singur `&` sau un singur `|`:

```js
console.log(temaFacuta & cameraCurata);
```

```text
0
```

Un număr, nu un boolean! Un singur `&` e ceva foarte diferit, pentru lucrul cu numerele într-un fel special. Pentru „și” și „sau”, folosește mereu două semne.

---

## Misiune: Gata de zbor

**Ce vei vedea**: când se deschide `schedule.html`, consola arată:

```text
Second flight ready: true
```

Un zbor e gata pentru pasageri când e la timp **și** pleacă înainte de 10:00.

- Consola arată `Second flight ready: `, apoi `true` sau `false`.
- E `true` doar când starea din al doilea rând e `On time`, iar ora lui de plecare e înainte de `10:00`.
- Ambele sunt citite din tabel.
