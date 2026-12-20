# 39 Toaleta unisex fără înfometare {#39-no-starve-unisex-bathroom-problem}

Problema soluției de mai devreme este că permite înfometarea. Un șir lung de femei poate sosi și intra cât timp un bărbat așteaptă, și invers.

Provocare: rezolvă problema.

## 39.1 Soluția pentru toaleta unisex fără înfometare {#391-no-starve-unisex-bathroom-solution}

Așa cum am văzut mai devreme, putem folosi un turnichet ca să-i permitem unui fel de thread să oprească fluxul celuilalt fel de thread. De data aceasta ne vom uita la codul pentru bărbați:

```text numbers title="No-starve unisex bathroom solution (male)"
turnstile.wait()
    maleSwitch.lock(empty)
turnstile.signal()

    maleMultiplex.wait()
        # bathroom code here
    maleMultiplex.signal()

maleSwitch.unlock (empty)
```

Cât timp sunt bărbați în încăpere, cei care sosesc vor trece prin turnichet și vor intra. Dacă sunt femei în încăpere când sosește un bărbat, bărbatul se va bloca în turnichet, ceea ce le va bloca intrarea tuturor celor care sosesc după (bărbați și femei) până când pleacă cei aflați înăuntru. În acel moment, bărbatul din turnichet intră, permițând eventual și altor bărbați să intre.

Codul pentru femei e asemănător, așa că dacă sunt bărbați în încăpere, o femeie care sosește se va bloca în turnichet, blocându-le intrarea altor bărbați.

Soluția aceasta s-ar putea să nu fie eficientă. Dacă sistemul e aglomerat, atunci vor fi deseori mai multe thread-uri, bărbați și femei, la coadă la turnichet. De fiecare dată când `empty` e semnalizat, un thread va ieși din turnichet și altul va intra. Dacă noul thread e de sex opus, se va bloca imediat, blocându-le intrarea altor thread-uri. Astfel, de obicei vor fi doar 1-2 thread-uri în toaletă la un moment dat, iar sistemul nu va profita pe deplin de concurența disponibilă.
