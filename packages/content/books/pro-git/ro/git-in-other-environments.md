# Anexa A: Git în alte medii {#appendix-a-git-in-other-environments}

Dacă ai citit toată cartea, ai învățat multe despre cum se folosește Git din linia de comandă.
Poți lucra cu fișiere locale, îți poți conecta repository-ul la altele prin rețea și poți lucra eficient cu alți oameni.
Dar povestea nu se termină aici; Git e folosit de obicei ca parte dintr-un ecosistem mai mare, iar terminalul nu e mereu cel mai bun mod de a lucra cu el.
Acum ne uităm la câteva dintre celelalte tipuri de medii în care Git poate fi util și la cum alte aplicații (inclusiv ale tale) lucrează alături de Git.

## A1.1 Interfețe grafice {#a11-graphical-interfaces}

Mediul natural al lui Git este terminalul.
Funcțiile noi apar mai întâi acolo și doar în linia de comandă ai la dispoziție toată puterea lui Git.
Dar textul simplu nu e cea mai bună alegere pentru toate sarcinile; uneori ai nevoie de o reprezentare vizuală, iar unii utilizatori se simt mult mai confortabil cu o interfață în care arăți și dai click.

E important de reținut că interfețe diferite sunt croite pentru fluxuri de lucru diferite.
Unii clienți oferă doar o parte atent aleasă din funcționalitatea Git, ca să susțină un anumit mod de lucru pe care autorul îl consideră eficient.
Privite așa, niciuna dintre aceste unelte nu poate fi numită „mai bună” decât celelalte; ele sunt pur și simplu mai potrivite pentru scopul lor.
Mai reține că nu există nimic ce pot face acești clienți grafici și nu poate face clientul din linia de comandă; linia de comandă rămâne locul în care ai cea mai multă putere și cel mai mult control când lucrezi cu repository-urile tale.

### `gitk` și `git-gui` {#gitk-and-git-gui}

Când instalezi Git, primești și uneltele lui vizuale, `gitk` și `git-gui`.

`gitk` este un vizualizator grafic al istoricului.
Gândește-te la el ca la un shell grafic puternic peste `git log` și `git grep`.
Este unealta de folosit când încerci să găsești ceva ce s-a întâmplat în trecut sau să vezi grafic istoricul proiectului.

Gitk se pornește cel mai ușor din linia de comandă.
Fă doar `cd` într-un repository Git și scrie:

```console
$ gitk [git log options]
```

Gitk acceptă multe opțiuni în linia de comandă, iar majoritatea sunt transmise mai departe acțiunii `git log` de dedesubt.
Probabil una dintre cele mai utile este opțiunea `--all`, care îi spune lui `gitk` să arate commit-urile la care se poate ajunge din *orice* ref, nu doar din HEAD.
Interfața lui Gitk arată așa:

![Vizualizatorul de istoric \`gitk\`](pictures/gitk.png "Figura 177. Vizualizatorul de istoric gitk")

Sus e ceva ce seamănă puțin cu ieșirea lui `git log --graph`; fiecare punct reprezintă un commit, liniile reprezintă relațiile de tip părinte, iar ref-urile apar ca niște căsuțe colorate.
Punctul galben reprezintă HEAD, iar punctul roșu reprezintă schimbările care încă n-au devenit un commit.
Jos se vede commit-ul selectat: comentariile și patch-ul în stânga, iar un rezumat în dreapta.
Între ele e un set de controale folosite pentru căutarea în istoric.

`git-gui`, pe de altă parte, este în primul rând o unealtă pentru construirea commit-urilor.
Și el se pornește cel mai ușor din linia de comandă:

```console
$ git gui
```

Și arată cam așa:

![Unealta de commit \`git-gui\`](pictures/git-gui.png "Figura 178. Unealta de commit git-gui")

În stânga e indexul; schimbările care nu sunt în staging sunt sus, cele din staging jos.
Poți muta fișiere întregi între cele două stări dând click pe iconițele lor, sau poți selecta un fișier ca să-l vezi dând click pe numele lui.

În dreapta sus e vizualizarea diff-ului, care arată schimbările fișierului selectat acum.
Poți pune în staging bucăți individuale (hunks) sau linii individuale dând click dreapta în această zonă.

În dreapta jos e zona pentru mesaj și acțiuni.
Scrie mesajul în căsuța de text și dă click pe „Commit” ca să faci ceva asemănător cu `git commit`.
Poți alege și să modifici (amend) ultimul commit, alegând butonul radio „Amend”, care va actualiza zona „Staged Changes” cu conținutul ultimului commit.
Apoi poți pur și simplu să pui în staging sau să scoți din staging câteva schimbări, să modifici mesajul commit-ului și să dai din nou click pe „Commit”, ca să înlocuiești commit-ul vechi cu unul nou.

`gitk` și `git-gui` sunt exemple de unelte orientate pe sarcini.
Fiecare dintre ele e croită pentru un anumit scop (vizualizarea istoricului și, respectiv, crearea commit-urilor) și lasă deoparte funcțiile care nu sunt necesare pentru acea sarcină.

### GitHub pentru macOS și Windows {#github-for-macos-and-windows}

GitHub a creat doi clienți Git orientați pe fluxul de lucru: unul pentru Windows și unul pentru macOS.
Acești clienți sunt un exemplu bun de unelte orientate pe fluxul de lucru. În loc să ofere *toată* funcționalitatea Git, se concentrează pe un set ales de funcții folosite des, care merg bine împreună.
Arată așa:

![GitHub pentru macOS](pictures/github_mac.png "Figura 179. GitHub pentru macOS")

![GitHub pentru Windows](pictures/github_win.png "Figura 180. GitHub pentru Windows")

Sunt gândiți să arate și să funcționeze foarte asemănător, așa că în capitolul acesta îi vom trata ca pe un singur produs.
Nu vom face o prezentare detaliată a acestor unelte (au propria documentație), dar se cuvine un tur rapid al vizualizării „changes” (schimbări), unde îți vei petrece cea mai mare parte a timpului.

- În stânga e lista repository-urilor pe care le urmărește clientul; poți adăuga un repository (fie clonându-l, fie atașând unul local) dând click pe iconița „+” din partea de sus a acestei zone.
- În centru e o zonă pentru commit, în care poți scrie un mesaj de commit și poți alege ce fișiere să fie incluse.
  Pe Windows, istoricul commit-urilor e afișat chiar sub ea; pe macOS, e într-un tab separat.
- În dreapta e o vizualizare a diff-ului, care arată ce s-a schimbat în folderul tău de lucru sau ce schimbări au fost incluse în commit-ul selectat.
- Ultimul lucru de observat e butonul „Sync” din dreapta sus, principalul mod prin care lucrezi prin rețea.

> [!NOTE]
> Nu ai nevoie de un cont GitHub ca să folosești aceste unelte.
> Deși sunt gândite să pună în valoare serviciul GitHub și fluxul de lucru recomandat, vor lucra fără probleme cu orice repository și vor face operații de rețea cu orice gazdă Git.

#### Instalare {#installation}

GitHub pentru Windows și macOS poate fi descărcat de la <https://desktop.github.com/>.
Când pornești aplicațiile prima dată, te ghidează prin toată prima configurare a lui Git, cum ar fi setarea numelui și a adresei de email, și amândouă setează valori implicite rezonabile pentru multe opțiuni de configurare obișnuite, precum cache-ul de credențiale și comportamentul CRLF.

Amândouă sunt „evergreen” (mereu la zi). Actualizările sunt descărcate și instalate în fundal cât timp aplicațiile sunt deschise.
Asta include, foarte util, și o versiune de Git inclusă în pachet, ceea ce înseamnă că probabil nu va mai trebui să-ți faci griji să-l actualizezi de mână.
Pe Windows, clientul include o scurtătură care pornește PowerShell cu Posh-git, despre care vom vorbi mai mult mai târziu în capitolul acesta.

Următorul pas e să-i dai uneltei câteva repository-uri cu care să lucreze.
Clientul îți arată o listă a repository-urilor la care ai acces pe GitHub și le poate clona dintr-un singur pas.
Dacă ai deja un repository local, trage-i folderul din Finder sau din Windows Explorer în fereastra clientului GitHub și va fi inclus în lista de repository-uri din stânga.

#### Fluxul de lucru recomandat {#recommended-workflow}

După ce e instalat și configurat, poți folosi clientul GitHub pentru multe sarcini Git obișnuite.
Fluxul de lucru pentru care e gândită unealta asta se numește uneori „GitHub Flow”.
Îl prezentăm mai detaliat în [Fluxul GitHub](github.md#the-github-flow), dar ideea generală e că (a) vei face commit-uri pe un branch și (b) te vei sincroniza destul de regulat cu un repository remote.

Gestionarea branch-urilor e una dintre zonele în care cele două unelte diferă.
Pe macOS, există un buton în partea de sus a ferestrei pentru crearea unui branch nou:

![Butonul „Create Branch” pe macOS](pictures/branch_widget_mac.png "Figura 181. Butonul „Create Branch” pe macOS")

Pe Windows, asta se face scriind numele noului branch în widgetul de schimbare a branch-ului:

![Crearea unui branch pe Windows](pictures/branch_widget_win.png "Figura 182. Crearea unui branch pe Windows")

După ce ai creat branch-ul, să faci commit-uri noi e destul de simplu.
Fă niște schimbări în folderul de lucru, iar când treci în fereastra clientului GitHub, îți va arăta ce fișiere s-au schimbat.
Scrie un mesaj de commit, alege fișierele pe care vrei să le incluzi și dă click pe butonul „Commit” (ctrl-enter sau ⌘-enter).

Principalul mod prin care lucrezi cu alte repository-uri prin rețea este funcția „Sync”.
Intern, Git are operații separate pentru push, fetch, merge și rebase, dar clienții GitHub le strâng pe toate într-o singură funcție cu mai mulți pași.
Iată ce se întâmplă când dai click pe butonul Sync:

1. `git pull --rebase`.
   Dacă asta eșuează din cauza unui conflict de merge, se trece la `git pull --no-rebase`.
2. `git push`.

Aceasta e cea mai obișnuită secvență de comenzi de rețea când lucrezi în stilul ăsta, așa că dacă le strângi într-o singură comandă economisești mult timp.

#### Rezumat {#summary}

Aceste unelte se potrivesc foarte bine fluxului de lucru pentru care au fost gândite.
Programatori și non-programatori pot colabora la un proiect în câteva minute, iar multe dintre cele mai bune practici pentru acest tip de flux de lucru sunt deja integrate în unelte.
Totuși, dacă fluxul tău de lucru e diferit sau vrei mai mult control asupra felului în care și momentului în care se fac operațiile de rețea, îți recomandăm să folosești alt client sau linia de comandă.

### Alte interfețe grafice {#other-guis}

Există o mulțime de alți clienți Git grafici, de la unelte specializate, cu un singur scop, până la aplicații care încearcă să ofere tot ce poate face Git.
Site-ul oficial Git are o listă aleasă cu cei mai populari clienți, la <https://git-scm.com/downloads/guis>.
O listă mai completă e disponibilă pe wiki-ul Git, la <https://archive.kernel.org/oldwiki/git.wiki.kernel.org/index.php/Interfaces,_frontends,_and_tools.html#Graphical_Interfaces>.

## A1.2 Git în Visual Studio {#a12-git-in-visual-studio}

Visual Studio are unelte Git integrate direct în IDE, începând cu Visual Studio 2019 versiunea 16.8.

Uneltele suportă următoarele funcții Git:

- Creezi sau clonezi un repository.
- Deschizi și răsfoiești istoricul unui repository.
- Creezi branch-uri și tag-uri și faci checkout pe ele.
- Pui în stash, pui în staging și faci commit cu schimbări.
- Faci fetch, pull, push sau sincronizezi commit-uri.
- Faci merge și rebase la branch-uri.
- Rezolvi conflicte de merge.
- Vezi diff-uri.
- … și multe altele!

Citește [documentația oficială](https://learn.microsoft.com/en-us/visualstudio/version-control/) ca să afli mai multe.

## A1.3 Git în Visual Studio Code {#a13-git-in-visual-studio-code}

Visual Studio Code are suport integrat pentru Git.
Va trebui să ai instalat Git versiunea 2.0.0 (sau mai nouă).

Principalele funcții sunt:

- Vezi diff-ul fișierului pe care îl editezi în marginea din stânga a editorului (gutter).
- Bara de stare Git (stânga jos) arată branch-ul curent, indicatorii de schimbări nesalvate (dirty) și commit-urile care vin și care pleacă.
- Poți face cele mai obișnuite operații git direct din editor:

  - Inițializezi un repository.
  - Clonezi un repository.
  - Creezi branch-uri și tag-uri.
  - Pui în staging și faci commit cu schimbări.
  - Faci push/pull/sync cu un branch remote.
  - Rezolvi conflicte de merge.
  - Vezi diff-uri.
- Cu o extensie, poți lucra și cu pull request-uri GitHub:
  <https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github>.

Documentația oficială o găsești aici: <https://code.visualstudio.com/docs/sourcecontrol/overview>.

## A1.4 Git în IntelliJ / PyCharm / WebStorm / PhpStorm / RubyMine {#a14-git-in-intellij--pycharm--webstorm--phpstorm--rubymine}

IDE-urile JetBrains (precum IntelliJ IDEA, PyCharm, WebStorm, PhpStorm, RubyMine și altele) vin cu un plugin de integrare Git.
Acesta oferă în IDE o vizualizare dedicată pentru lucrul cu Git și cu pull request-urile GitHub.

![Fereastra Version Control din IDE-urile JetBrains](pictures/jb.png "Figura 183. Fereastra Version Control din IDE-urile JetBrains")

Integrarea se bazează pe clientul Git din linia de comandă și are nevoie ca acesta să fie instalat.
Documentația oficială e disponibilă la <https://www.jetbrains.com/help/idea/using-git-integration.html>.

## A1.5 Git în Sublime Text {#a15-git-in-sublime-text}

Începând cu versiunea 3.2, Sublime Text are integrare Git în editor.

Funcțiile sunt:

- Bara laterală va arăta `git status` pentru fișiere și foldere, cu o insignă/iconiță.
- Fișierele și folderele care sunt în fișierul tău `.gitignore` vor apărea estompate în bara laterală.
- În bara de stare poți vedea branch-ul Git curent și câte modificări ai făcut.
- Toate schimbările unui fișier se văd acum prin marcaje în marginea editorului.
- Poți folosi o parte din funcționalitatea clientului Git Sublime Merge direct din Sublime Text.
  Pentru asta trebuie să ai Sublime Merge instalat.
  Vezi: <https://www.sublimemerge.com/>.

Documentația oficială pentru Sublime Text o găsești aici: <https://www.sublimetext.com/docs/git_integration.html>.

## A1.6 Git în Bash {#a16-git-in-bash}

Dacă folosești Bash, poți profita de câteva dintre funcțiile shell-ului ca să-ți faci lucrul cu Git mult mai prietenos.
Git vine de fapt cu plugin-uri pentru mai multe shell-uri, dar nu sunt activate implicit.

Mai întâi, ai nevoie de o copie a fișierului de completări din codul sursă al versiunii de Git pe care o folosești.
Verifică-ți versiunea scriind `git version`, apoi folosește `git checkout tags/vX.Y.Z`, unde `vX.Y.Z` corespunde versiunii de Git pe care o folosești.
Copiază fișierul `contrib/completion/git-completion.bash` undeva la îndemână, de exemplu în folderul tău personal (home), și adaugă asta în `.bashrc`:

```console
. ~/git-completion.bash
```

După ce ai făcut asta, intră într-un repository Git și scrie:

```console
$ git chec<tab>
```

…iar Bash va completa automat la `git checkout`.
Asta merge cu toate subcomenzile Git, cu parametrii din linia de comandă și, unde are sens, cu numele de remote-uri și de ref-uri.

E util și să-ți personalizezi promptul ca să arate informații despre repository-ul Git din folderul curent.
Poate fi atât de simplu sau de complicat cât vrei, dar în general sunt câteva informații-cheie pe care le vrea majoritatea oamenilor, precum branch-ul curent și starea folderului de lucru.
Ca să le adaugi în prompt, copiază pur și simplu fișierul `contrib/completion/git-prompt.sh` din repository-ul sursă al lui Git în folderul tău personal și adaugă ceva de genul ăsta în `.bashrc`:

```console
. ~/git-prompt.sh
export GIT_PS1_SHOWDIRTYSTATE=1
export PS1='\w$(__git_ps1 " (%s)")\$ '
```

`\w` înseamnă „afișează folderul de lucru curent”, `\$` afișează partea `$` a promptului, iar `__git_ps1 " (%s)"` apelează funcția oferită de `git-prompt.sh` cu un argument de formatare.
Acum promptul tău bash va arăta așa când ești oriunde într-un proiect controlat de Git:

![Prompt \`bash\` personalizat](pictures/git-bash.png "Figura 184. Prompt bash personalizat")

Ambele scripturi vin cu documentație utilă; uită-te în conținutul fișierelor `git-completion.bash` și `git-prompt.sh` pentru mai multe informații.

## A1.7 Git în Zsh {#a17-git-in-zsh}

Și Zsh vine cu o bibliotecă de completare cu tab pentru Git.
Ca s-o folosești, rulează pur și simplu `autoload -Uz compinit && compinit` în `.zshrc`.
Interfața lui Zsh e puțin mai puternică decât a lui Bash:

```console
$ git che<tab>
check-attr        -- display gitattributes information
check-ref-format  -- ensure that a reference name is well formed
checkout          -- checkout branch or paths to working tree
checkout-index    -- copy files from index to working directory
cherry            -- find commits not merged upstream
cherry-pick       -- apply changes introduced by some existing commits
```

Completările ambigue nu sunt doar listate; au descrieri utile și poți naviga grafic prin listă apăsând tab de mai multe ori.
Asta merge cu comenzile Git, cu argumentele lor și cu numele lucrurilor din repository (precum ref-urile și remote-urile), dar și cu numele de fișiere și toate celelalte lucruri pe care Zsh știe să le completeze cu tab.

Zsh vine cu un framework pentru obținerea informațiilor de la sistemele de control al versiunilor, numit `vcs_info`.
Ca să incluzi numele branch-ului în prompt, în partea dreaptă, adaugă aceste linii în fișierul `~/.zshrc`:

```console
autoload -Uz vcs_info
precmd_vcs_info() { vcs_info }
precmd_functions+=( precmd_vcs_info )
setopt prompt_subst
RPROMPT='${vcs_info_msg_0_}'
# PROMPT='${vcs_info_msg_0_}%# '
zstyle ':vcs_info:git:*' formats '%b'
```

Rezultatul e că branch-ul curent apare în partea dreaptă a ferestrei terminalului de fiecare dată când shell-ul tău e într-un repository Git.
Partea stângă e suportată și ea, desigur; scoate doar din comentariu atribuirea către `PROMPT`.
Arată cam așa:

![Prompt \`zsh\` personalizat](pictures/zsh-prompt.png "Figura 185. Prompt zsh personalizat")

Pentru mai multe informații despre `vcs_info`, citește documentația lui în pagina de manual `zshcontrib(1)` sau online, la <https://zsh.sourceforge.io/Doc/Release/User-Contributions.html#Version-Control-Information>.

În loc de `vcs_info`, s-ar putea să preferi scriptul de personalizare a promptului care vine cu Git, numit `git-prompt.sh`; vezi <https://github.com/git/git/blob/master/contrib/completion/git-prompt.sh> pentru detalii.
`git-prompt.sh` e compatibil atât cu Bash, cât și cu Zsh.

Zsh e atât de puternic încât există framework-uri întregi dedicate îmbunătățirii lui.
Unul dintre ele se numește „oh-my-zsh” și îl găsești la <https://github.com/ohmyzsh/ohmyzsh>.
Sistemul de plugin-uri al oh-my-zsh vine cu o completare cu tab puternică pentru Git și are o varietate de „teme” pentru prompt, multe dintre ele afișând date despre controlul versiunilor.
[Un exemplu de temă oh-my-zsh](#zsh-oh-my) e doar un exemplu din ce se poate face cu acest sistem.

![Un exemplu de temă oh-my-zsh](pictures/zsh-oh-my.png "Figura 186. Un exemplu de temă oh-my-zsh")

## A1.8 Git în PowerShell {#a18-git-in-powershell}

Vechiul terminal pentru linia de comandă din Windows (`cmd.exe`) nu prea e în stare de o experiență Git personalizată, dar dacă folosești PowerShell, ai noroc.
Asta merge și dacă rulezi PowerShell Core pe Linux sau macOS.
Un pachet numit posh-git (<https://github.com/dahlbyk/posh-git>) oferă facilități puternice de completare cu tab, dar și un prompt îmbunătățit, care te ajută să fii mereu la curent cu starea repository-ului tău.
Arată așa:

![PowerShell cu Posh-git](pictures/posh-git.png "Figura 187. PowerShell cu Posh-git")

### Instalare {#installation-1}

#### Cerințe (doar pe Windows) {#prerequisites-windows-only}

Înainte să poți rula scripturi PowerShell pe calculatorul tău, trebuie să-ți setezi `ExecutionPolicy` local la `RemoteSigned` (în principiu, orice în afară de `Undefined` și `Restricted`).
Dacă alegi `AllSigned` în loc de `RemoteSigned`, atunci și scripturile locale (ale tale) trebuie să fie semnate digital ca să poată fi executate.
Cu `RemoteSigned`, doar scripturile care au `ZoneIdentifier` setat la `Internet` (adică au fost descărcate de pe web) trebuie să fie semnate, celelalte nu.
Dacă ești administrator și vrei să o setezi pentru toți utilizatorii de pe acel calculator, folosește `-Scope LocalMachine`.
Dacă ești utilizator obișnuit, fără drepturi de administrator, poți folosi `-Scope CurrentUser` ca s-o setezi doar pentru tine.

Mai multe despre Scopes în PowerShell: <https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_scopes>.

Mai multe despre ExecutionPolicy în PowerShell: <https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/set-executionpolicy>.

Ca să setezi valoarea `ExecutionPolicy` la `RemoteSigned` pentru toți utilizatorii, folosește comanda următoare:

```powershell
> Set-ExecutionPolicy -Scope LocalMachine -ExecutionPolicy RemoteSigned -Force
```

#### PowerShell Gallery {#powershell-gallery}

Dacă ai cel puțin PowerShell 5 sau PowerShell 4 cu PackageManagement instalat, poți folosi managerul de pachete ca să-ți instaleze posh-git.

Mai multe informații despre PowerShell Gallery: <https://learn.microsoft.com/en-us/powershell/scripting/gallery/overview>.

```powershell
> Install-Module posh-git -Scope CurrentUser -Force
> Install-Module posh-git -Scope CurrentUser -AllowPrerelease -Force # Newer beta version with PowerShell Core support
```

Dacă vrei să instalezi posh-git pentru toți utilizatorii, folosește în schimb `-Scope AllUsers` și execută comanda dintr-o consolă PowerShell pornită ca administrator.
Dacă a doua comandă eșuează cu o eroare de genul `Module 'PowerShellGet' was not installed by using Install-Module`, va trebui să rulezi mai întâi altă comandă:

```powershell
> Install-Module PowerShellGet -Force -SkipPublisherCheck
```

Apoi te poți întoarce și poți încerca din nou.
Asta se întâmplă pentru că modulele care vin cu Windows PowerShell sunt semnate cu alt certificat de publicare.

#### Actualizarea promptului PowerShell {#update-powershell-prompt}

Ca să incluzi informații Git în prompt, modulul posh-git trebuie importat.
Ca posh-git să fie importat de fiecare dată când pornește PowerShell, execută comanda `Add-PoshGitToProfile`, care va adăuga instrucțiunea de import în scriptul tău `$profile`.
Acest script e executat de fiecare dată când deschizi o consolă PowerShell nouă.
Ține minte că există mai multe scripturi `$profile`.
De ex., unul pentru consolă și altul, separat, pentru ISE.

```powershell
> Import-Module posh-git
> Add-PoshGitToProfile -AllHosts
```

#### Din sursă {#from-source}

Descarcă pur și simplu o versiune posh-git de la <https://github.com/dahlbyk/posh-git/releases> și dezarhiveaz-o.
Apoi importă modulul folosind calea completă către fișierul `posh-git.psd1`:

```powershell
> Import-Module <path-to-uncompress-folder>\src\posh-git.psd1
> Add-PoshGitToProfile -AllHosts
```

Asta va adăuga linia potrivită în fișierul tău `profile.ps1`, iar posh-git va fi activ data viitoare când deschizi PowerShell.

Pentru o descriere a rezumatului stării Git afișat în prompt, vezi: <https://github.com/dahlbyk/posh-git/blob/master/README.md#git-status-summary-information>
Pentru mai multe detalii despre cum îți personalizezi promptul posh-git, vezi: <https://github.com/dahlbyk/posh-git/blob/master/README.md#customization-variables>.

## A1.9 Rezumat {#a19-summary}

Ai învățat cum să folosești puterea lui Git din uneltele cu care lucrezi zi de zi și, de asemenea, cum să accesezi repository-uri Git din propriile tale programe.
