# Float și clear {#float--clear}

Float-urile sunt un instrument prin care textul sau alt conținut se așază în jurul unui anumit element. Cândva folosite pe scară largă pentru layouturi, float-urile se folosesc acum, mai potrivit, mai ales pentru curgerea simplă a textului.

## Float {#float}

Proprietatea CSS `float` îți permite să pui un element fie în partea `left`, fie în partea `right` a containerului, în timp ce restul conținutului se așază sau curge în jurul lui, pe partea opusă.

Un element poate fi pus cu float la `right`:

```demo
{
  "html": "<img src=\"/images/dog.jpg\" alt=\"dog\" class=\"float-image-example\">\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore. The dog and the extant gray wolf are sister taxa as modern wolves are not closely related to the wolves that were first domesticated, which implies that the direct ancestor of the dog is extinct. The dog was the first species to be domesticated and has been selectively bred over millennia for various behaviors, sensory capabilities, and physical attributes.</p>\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore. The dog and the extant gray wolf are sister taxa as modern wolves are not closely related to the wolves that were first domesticated, which implies that the direct ancestor of the dog is extinct. The dog was the first species to be domesticated and has been selectively bred over millennia for various behaviors, sensory capabilities, and physical attributes.</p>",
  "css": ".float-image-example {\n\tfloat: right;\n\tmargin: 0 0 .5rem .5rem;\n}",
  "tab": "css"
}
```

Un element poate fi pus cu float și la `left`:

```demo
{
  "html": "<img src=\"/images/dog.jpg\" alt=\"dog\" class=\"float-image-example\">\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore. The dog and the extant gray wolf are sister taxa as modern wolves are not closely related to the wolves that were first domesticated, which implies that the direct ancestor of the dog is extinct. The dog was the first species to be domesticated and has been selectively bred over millennia for various behaviors, sensory capabilities, and physical attributes.</p>\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore. The dog and the extant gray wolf are sister taxa as modern wolves are not closely related to the wolves that were first domesticated, which implies that the direct ancestor of the dog is extinct. The dog was the first species to be domesticated and has been selectively bred over millennia for various behaviors, sensory capabilities, and physical attributes.</p>",
  "css": ".float-image-example {\n\tfloat: left;\n\tmargin: 0 .5rem .5rem 0;\n}",
  "tab": "css"
}
```

Poți și să *dezactivezi* un float setat mai înainte, cu `float: none;`

## Clear {#clear}

Când un element are float, tot conținutul de după el se va așeza în jurul lui, atâta timp cât e loc. De exemplu:

```demo
{
  "html": "<img src=\"/images/dog.jpg\" alt=\"dog\" class=\"float-image-example\">\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore.</p>\n\n<h3>Nine Lives</h3>",
  "css": ".float-image-example {\n\tfloat: left;\n\tmargin: 0 .5rem .5rem 0;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplele de mai sus, încearcă să elimini float-urile. Ce se întâmplă cu layoutul fără ele? Ce se întâmplă când le pui la loc? Dar când schimbi partea în care poza are float?

Pentru un element care vine după un element cu float, poți aplica proprietatea `clear`, ca să-l faci să treacă sub elementul cu float în loc să se așeze lângă el.

> Proprietatea clear există ca să oprească un element să se așeze în jurul altui element care are float.

`clear` poate primi valoarea `left`, ca să treacă de un element cu float la stânga, `right`, ca să treacă de un element cu float la dreapta, sau `both`, care trece de toate float-urile.

O metaforă bună pentru `clear` este o bară invizibilă în partea de sus a elementului, care iese în afară pe partea aleasă și împinge elementul sub orice lovește bara.

```demo
{
  "html": "<img src=\"/images/dog.jpg\" alt=\"dog\" class=\"float-image-example\">\n\n<p>The domestic dog (Canis lupus familiaris when considered a subspecies of the wolf or Canis familiaris when considered a distinct species) is a member of the genus Canis (canines), which forms part of the wolf-like canids, and is the most widely abundant terrestrial carnivore.</p>\n\n<h3>Nine Lives</h3>",
  "css": ".float-image-example {\n\tfloat: left;\n\tmargin: 0 .5rem .5rem 0;\n}\n\nh3 {\n\tclear: both;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să schimbi valorile pentru `float` și pentru `clear`. Ce se întâmplă când se potrivesc? Dar când nu se potrivesc?

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0t6ij)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-floats)
