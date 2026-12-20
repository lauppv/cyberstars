# 38 Problema toaletei unisex {#38-the-unisex-bathroom-problem}

Am scris problema aceasta[^1] când o prietenă de-a mea și-a lăsat postul de profesoară de fizică de la Colby College și s-a angajat la Xerox.

Lucra într-un cubicul de la subsolul unui monolit de beton, iar cea mai apropiată toaletă pentru femei era cu două etaje mai sus. I-a propus Superșefului (Uberboss) ca toaleta bărbaților de la etajul ei să fie transformată într-o toaletă unisex, cam ca în Ally McBeal.

Superșeful a fost de acord, cu condiția să poată fi respectate următoarele constrângeri de sincronizare:

- Nu pot fi bărbați și femei în toaletă în același timp.

- Nu trebuie să fie niciodată mai mult de trei angajați care irosesc timpul companiei în toaletă.

Bineînțeles, soluția trebuie să evite deadlock-ul. Deocamdată însă nu-ți face griji pentru înfometare. Poți presupune că toaleta e dotată cu toate semafoarele de care ai nevoie.

## 38.1 Indiciu pentru toaleta unisex {#381-unisex-bathroom-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="Unisex bathroom hint"
empty = Semaphore(1)
maleSwitch = Lightswitch()
femaleSwitch = Lightswitch()
maleMultiplex = Semaphore(3)
femaleMultiplex = Semaphore(3)
```

`empty` e 1 dacă încăperea e goală și 0 altfel.

`maleSwitch` le permite bărbaților să le blocheze femeilor accesul în încăpere. Când intră primul bărbat, lightswitch-ul blochează `empty`, ținându-le pe femei afară; când iese ultimul bărbat, deblochează `empty`, permițându-le femeilor să intre. Femeile fac la fel folosind `femaleSwitch`.

`maleMultiplex` și `femaleMultiplex` garantează că nu sunt mai mult de trei bărbați și trei femei în sistem la un moment dat.

## 38.2 Soluția pentru toaleta unisex {#382-unisex-bathroom-solution}

Iată codul pentru femei:

```text numbers title="Unisex bathroom solution (female)"
femaleSwitch.lock(empty)
    femaleMultiplex.wait()
        # bathroom code here
    femaleMultiplex.signal()
female Switch.unlock(empty)
```

Codul pentru bărbați e asemănător.

Are soluția aceasta vreo problemă?

[^1]: Mai târziu am aflat că o problemă aproape identică apare în *Concurrent Programming* (Programare concurentă) a lui Andrews ([Andrews 1991](references.md))
