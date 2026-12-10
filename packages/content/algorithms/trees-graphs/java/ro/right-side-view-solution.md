```java
class Solutie {
    static ArrayList<Integer> vedereDinDreapta(Nod radacina) {
        ArrayList<Integer> vedere = new ArrayList<>();
        ArrayDeque<Nod> coada = new ArrayDeque<>();
        if (radacina != null) {
            coada.add(radacina);
        }
        while (!coada.isEmpty()) {
            // Ultimul nod din coada e cel mai din dreapta de pe nivelul lui
            vedere.add(coada.peekLast().valoare);
            int marimeNivel = coada.size();
            for (int i = 0; i < marimeNivel; i++) {
                Nod nod = coada.remove();
                if (nod.stanga != null) {
                    coada.add(nod.stanga);
                }
                if (nod.dreapta != null) {
                    coada.add(nod.dreapta);
                }
            }
        }
        return vedere;
    }
}
```
