# 16 Multiplex {#16-multiplex}

Provocare: Generalizează soluția de mai sus astfel încât să permită mai multor thread-uri să ruleze în secțiunea critică în același timp, dar să impună o limită superioară a numărului de thread-uri concurente. Cu alte cuvinte, cel mult `n` thread-uri pot rula în secțiunea critică în același timp.

Acest pattern se numește **multiplex**. În viața reală, problema multiplexului apare la cluburile aglomerate, unde există un număr maxim de oameni care au voie să fie în clădire în același timp, fie din motive de siguranță la incendiu, fie ca să creeze iluzia exclusivității.

În astfel de locuri, de obicei un bodyguard la intrare impune constrângerea de sincronizare: ține socoteala oamenilor dinăuntru și nu mai lasă pe nimeni să intre când sala e plină. Apoi, de fiecare dată când iese cineva, altcineva are voie să intre.

Să impui această constrângere cu semafoare poate părea greu, dar e aproape banal.

## 16.1 Soluția pentru multiplex {#161-multiplex-solution}

Ca să permiți mai multor thread-uri să ruleze în secțiunea critică, inițializează pur și simplu semaforul cu `n`, numărul maxim de thread-uri care ar trebui să aibă voie să intre.

În orice moment, valoarea semaforului reprezintă numărul de thread-uri care mai pot intra. Dacă valoarea este zero, următorul thread se va bloca până când unul dintre thread-urile dinăuntru iese și semnalizează. Când au ieșit toate thread-urile, valoarea semaforului revine la `n`.

Pentru că soluția este simetrică, se obișnuiește să se arate o singură copie a codului, dar ar trebui să-ți imaginezi mai multe copii ale codului rulând concurent în mai multe thread-uri.

```text numbers title="Multiplex solution"
multiplex.wait()
    critical section 
multiplex.signal()      
```

Ce se întâmplă dacă secțiunea critică e ocupată și sosesc mai multe thread-uri? Desigur, ce vrem este ca toți cei care sosesc să aștepte. Această soluție face exact asta. De fiecare dată când un nou sosit intră în coadă, semaforul este decrementat, așa că valoarea semaforului (cu semn schimbat) reprezintă numărul de thread-uri din coadă.

Când un thread pleacă, semnalizează semaforul, îi incrementează valoarea și lasă unul dintre thread-urile care așteaptă să continue.

Revenind la metafore, în acest caz mi se pare util să mă gândesc la semafor ca la un set de jetoane (mai degrabă decât ca la un lock). Fiecare thread care apelează `wait` ia unul dintre jetoane; când apelează `signal`, eliberează unul. Doar un thread care ține un jeton poate intra în cameră. Dacă nu mai sunt jetoane disponibile când sosește un thread, acesta așteaptă până când alt thread eliberează unul.

În viața reală, ghișeele de bilete folosesc uneori un astfel de sistem. Le dau jetoane (uneori jetoane de poker) clienților care stau la coadă. Fiecare jeton îi permite celui care îl are să cumpere un bilet.
