# 3 Sincronizare {#3-synchronization}

În limbajul de zi cu zi, „sincronizare” înseamnă să faci ca două lucruri să se întâmple în același timp. În sistemele de calcul, sincronizarea e ceva mai generală; se referă la relațiile dintre evenimente, oricâte evenimente și orice fel de relație (înainte, în timpul, după).

Programatorii au adesea de-a face cu **constrângeri de sincronizare**, adică cerințe legate de ordinea evenimentelor. Câteva exemple:

**Serializare:**

Evenimentul A trebuie să se întâmple înaintea evenimentului B.

**Excludere mutuală:**

Evenimentele A și B nu trebuie să se întâmple în același timp.

În viața reală verificăm și impunem adesea constrângerile de sincronizare cu ajutorul unui ceas. Cum știm dacă A s-a întâmplat înainte de B? Dacă știm la ce oră au avut loc ambele evenimente, putem pur și simplu să comparăm orele.

În sistemele de calcul, avem adesea nevoie să respectăm constrângeri de sincronizare fără ajutorul unui ceas, fie pentru că nu există un ceas universal, fie pentru că nu știm destul de precis când au loc evenimentele.

Despre asta e cartea: tehnici software pentru impunerea constrângerilor de sincronizare.
