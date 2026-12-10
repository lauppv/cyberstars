```java
class Solutie {
    static void afiseazaZigzag(Nod radacina) {
        if (radacina == null) {
            return;
        }
        Queue<Nod> coada = new ArrayDeque<>();
        coada.add(radacina);
        boolean spreDreapta = true;
        while (!coada.isEmpty()) {
            int marimeNivel = coada.size();
            int[] valori = new int[marimeNivel];
            for (int i = 0; i < marimeNivel; i++) {
                Nod nod = coada.remove();
                valori[spreDreapta ? i : marimeNivel - 1 - i] = nod.valoare;
                if (nod.stanga != null) {
                    coada.add(nod.stanga);
                }
                if (nod.dreapta != null) {
                    coada.add(nod.dreapta);
                }
            }
            StringBuilder linie = new StringBuilder();
            for (int i = 0; i < marimeNivel; i++) {
                if (i > 0) {
                    linie.append(" ");
                }
                linie.append(valori[i]);
            }
            System.out.println(linie);
            spreDreapta = !spreDreapta;
        }
    }
}
```
