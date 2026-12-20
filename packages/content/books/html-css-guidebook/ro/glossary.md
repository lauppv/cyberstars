# Glosar {#glossary}

Ca la orice lucru de natură tehnică, e extrem de util să înțelegi **terminologia** legată de HTML, CSS și dezvoltarea web front-end.

## Termeni generali {#general-terms}

**Breakpoint**\
Mărimea ecranului la care un anumit *media query* devine activ într-un *responsive design*.

**Browser**\
O aplicație cu care utilizatorii pot aduce și vedea site-uri. În spatele scenei, asta se face căutând numele de domeniu în sistemul DNS, conectându-se la un server, descărcând de pe server conținutul web cerut (fișierele de cod) și transformându-l într-un site pe care îl poți vedea.

**DNS (Domain Name System, sistemul numelor de domeniu)**\
Sistemul internetului care potrivește un nume de domeniu ușor de citit de oameni, scris într-un browser, cu adresa IP numerică a serverului unde sunt păstrate fișierele unui anumit site.

**Nume de domeniu (Domain Name)**\
Adresa ușor de folosit de oameni a unui site; adresa care se scrie în browser. Browserul trimite adresa asta la DNS ca să fie îndrumat spre serverul potrivit, la adresa IP asociată cu numele de domeniu.

**Fluid design**\
Pagini web și elemente din pagini web care se întind și se strâng ca să încapă în spațiul disponibil. Paginile web fără stil sunt implicit fluide.

**Git**\
Un protocol popular de control al versiunilor. Le permite utilizatorilor să țină evidența modificărilor făcute în cod și să se întoarcă la versiunile anterioare, dacă e nevoie.

**Github**\
Un site popular care oferă găzduire și administrare pentru repository-uri git.

**IP (Internet Protocol, protocolul internetului)**\
Adresa unui calculator sau a unui server pe internet. Un browser trebuie să obțină adresa asta de la DNS ca să comunice cu un server și să descarce fișierele site-ului pe care le afișează.

**Responsive design**\
Pagini web care își schimbă layoutul sau alte stiluri în funcție de mediul pe care sunt afișate (mărimea ecranului, orientarea, tipul dispozitivului). Folosește *media queries* în CSS ca să stabilească cum și în ce context trebuie folosit un anumit CSS.

**Cod semantic (Semantic Code)**\
Se referă la codul HTML care folosește elementele corect, după înțelesul lor. E cod care descrie conținutul, în loc să folosească elementele doar după cum arată.

**Server**\
Un calculator specializat care păstrează fișierele și conținutul site-urilor și le face accesibile pe internet.

**Separarea responsabilităților (Separation of Concerns)**\
E ideea că, în cod, conținutul și stilul unei pagini web trebuie ținute separat. HTML-ul ar trebui să stabilească conținutul, iar stilul / prezentarea ar trebui lăsate în seama CSS-ului. Metoda asta a apărut ca site-urile să fie mai ușor de întreținut, de schimbat ca temă și de analizat.

**Sintaxă (Syntax)**\
Părțile unui limbaj de programare și ordinea lor corectă, ca să formeze o instrucțiune validă. La fel cum în engleză propozițiile sunt făcute din cuvinte și simboluri care trebuie să vină într-o anumită ordine ca să transmită un anumit înțeles, și instrucțiunile din limbajele de programare trebuie construite corect ca să aibă efectul dorit.

**Viewport**\
Zona vizibilă a unei pagini web în fereastra browserului. Dimensiunile viewport-ului variază după mărimea ecranului dispozitivului, orientare și scalarea ferestrei.

## Termeni HTML {#html-terms}

**Atribut (Attribute)**\
O informație în plus care poate fi adăugată unor *elemente* HTML ca să le dea o configurare sau un comportament în plus în *browser*. Atributele se scriu între parantezele unghiulare ale *tagului* unui element (adică ale tagului de deschidere) și sunt formate fie din numele atributului împreună cu o valoare, fie doar din numele atributului, pentru atributele binare. De exemplu `<img src="file.jpg">`, unde „src” e numele atributului, iar „file.jpg” e valoarea lui.

**Browser**\
O aplicație / un program folosit ca să vezi site-uri și să interacționezi cu ele. Browserele iau un *nume de domeniu*, întreabă *DNS*-ul care e *adresa IP* a *serverului* asociat, apoi descarcă de pe server fișierele de cod ale paginii web. Apoi fișierele sunt citite ca pagina web să fie afișată așa cum o descrie codul. La final, browserul stă în continuare atent la ce face utilizatorul și răspunde așa cum îi spune codul.

**Element**\
O bucată distinctă de cod HTML care definește un anumit conținut, cum ar fi text, media și așa mai departe. Un element are de obicei un *tag de deschidere* și poate avea *atribute* și un *tag de închidere* (dacă nu e un element care se închide singur).

**HTML (HyperText Markup Language)**\
Prescurtarea de la *HyperText Markup Language*. E limbajul de bază al site-urilor și definește înțelesul și structura **conținutului** dintr-o pagină web.

**Element care se închide singur (Self-Closing Element)**\
Orice element care nu are nevoie de un tag de închidere separat, pe lângă tagul de deschidere. De exemplu: `<img src="">`, care stă singur, spre deosebire de `<strong>text</strong>`, care are nevoie de tagul de închidere după text.

**Server**\
Un calculator special în care sunt păstrate fișierele de cod și alt conținut web. *Browserele* trebuie să se conecteze la un server și să descarce conținutul ăsta ca să afișeze un site.

**Tag**\
Codul scris care ține de un *element*. De obicei e format din numele elementului (sau uneori o prescurtare a lui) pus între paranteze unghiulare, de exemplu `<section>`

## Termeni CSS {#css-terms}

**CSS (Cascading Style Sheets)**\
Un limbaj de programare cu care definești stilul vizual și de prezentare al unei pagini web. Codul CSS caută bucățile de HTML potrivite și *declară* reguli anume pentru felul în care sunt prezentate.

**Declarație / regulă (Declaration / Rule)**\
O pereche *proprietate* / *valoare* care definește stilul pentru un aspect al elementului selectat. De exemplu `padding: 2rem`, unde *padding* e proprietatea, iar *2rem* e valoarea.

**Bloc de declarații (Declaration Block)**\
O bucată de CSS care cuprinde unul sau mai mulți *selectori* asociați cu una sau mai multe *reguli* (perechi proprietate / valoare).

**Proprietate (Property)**\
Arată ce caracteristică va schimba o declarație CSS. O proprietate e pusă în pereche cu o *valoare* validă ca să declare că trebuie folosit un anumit stil. Împreună, perechea proprietate / valoare se numește *regulă* sau *declarație*. Exemple de proprietăți ar fi `color`, `font-size` sau `margin`.

**Selector**\
Arată conținutul HTML anume căruia îi dă stil un anumit *bloc de declarații* CSS. Poate fi un tip de element, o clasă sau un ID, sau alte metode mai complexe de a găsi un anumit HTML.

**Foaie de stil (Stylesheet)**\
Alt nume pentru fișierul CSS asociat cu o pagină web.

**Valoare (Value)**\
Setarea aleasă pentru o anumită *proprietate* CSS într-o *declarație*. Fiecare proprietate are propriul set de valori valide. În funcție de proprietate, o valoare poate fi numerică (`400`), o măsură (`5px`), o culoare (`#efefef`), un cuvânt cheie (`italic`) și așa mai departe.
