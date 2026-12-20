# Anexa B: Git integrat în aplicațiile tale {#appendix-b-embedding-git-in-your-applications}

Dacă aplicația ta e pentru programatori, sunt șanse mari să câștige ceva dintr-o integrare cu controlul surselor.
Chiar și aplicațiile care nu sunt pentru programatori, precum editoarele de documente, ar putea câștiga din funcții de control al versiunilor, iar modelul lui Git merge foarte bine în multe scenarii diferite.

Dacă trebuie să integrezi Git în aplicația ta, ai în esență două variante: pornești un shell și apelezi programul `git` din linia de comandă, sau integrezi o bibliotecă Git în aplicația ta.
Aici vom vorbi despre integrarea prin linia de comandă și despre câteva dintre cele mai populare biblioteci Git care se pot integra.

## A2.1 Git din linia de comandă {#a21-command-line-git}

O variantă e să pornești un proces shell și să folosești unealta Git din linia de comandă ca să facă treaba.
Avantajul e că e varianta canonică și toate funcțiile lui Git sunt suportate.
Se mai întâmplă să fie și destul de ușor, pentru că majoritatea mediilor de rulare au o facilitate relativ simplă pentru pornirea unui proces cu argumente în linia de comandă.
Totuși, abordarea asta are și câteva dezavantaje.

Unul e că toată ieșirea e text simplu.
Asta înseamnă că va trebui să parsezi formatul de ieșire al lui Git, care se mai schimbă din când în când, ca să citești informațiile despre progres și rezultat, ceea ce poate fi ineficient și predispus la greșeli.

Altul e lipsa recuperării după erori.
Dacă un repository e corupt cumva sau utilizatorul are o valoare de configurare greșit formată, Git va refuza pur și simplu să facă multe operații.

Încă unul e gestionarea proceselor.
Git îți cere să menții un mediu shell într-un proces separat, ceea ce poate adăuga o complexitate nedorită.
Să încerci să coordonezi multe astfel de procese (mai ales când mai multe procese ar putea accesa același repository) poate fi o adevărată provocare.

## A2.2 Libgit2 {#a22-libgit2}

O altă variantă pe care o ai la dispoziție este să folosești Libgit2.
Libgit2 este o implementare a lui Git fără dependențe, axată pe un API frumos, de folosit din alte programe.
O găsești la <https://libgit2.org>.

Mai întâi, să vedem cum arată API-ul C.
Iată un tur rapid:

```c
// Open a repository
git_repository *repo;
int error = git_repository_open(&repo, "/path/to/repository");

// Dereference HEAD to a commit
git_object *head_commit;
error = git_revparse_single(&head_commit, repo, "HEAD^{commit}");
git_commit *commit = (git_commit*)head_commit;

// Print some of the commit's properties
printf("%s", git_commit_message(commit));
const git_signature *author = git_commit_author(commit);
printf("%s <%s>\n", author->name, author->email);
const git_oid *tree_id = git_commit_tree_id(commit);

// Cleanup
git_commit_free(commit);
git_repository_free(repo);
```

Primele două linii deschid un repository Git.
Tipul `git_repository` reprezintă un handle către un repository, cu un cache în memorie.
Aceasta e cea mai simplă metodă, pentru când știi calea exactă către folderul de lucru al unui repository sau către folderul `.git`.
Mai există și `git_repository_open_ext`, care include opțiuni de căutare, `git_clone` și prietenii lui, pentru crearea unei clone locale a unui repository remote, și `git_repository_init`, pentru crearea unui repository complet nou.

A doua bucată de cod folosește sintaxa rev-parse (vezi [Referințe la branch-uri](git-tools.md#branch-references) pentru mai multe despre asta) ca să obțină commit-ul spre care arată în final HEAD.
Tipul întors e un pointer `git_object`, care reprezintă ceva ce există în baza de date de obiecte Git a unui repository.
`git_object` este de fapt un tip „părinte” pentru mai multe feluri de obiecte; așezarea în memorie a fiecăruia dintre tipurile „copil” e aceeași ca pentru `git_object`, așa că poți face cast în siguranță către cel potrivit.
În cazul ăsta, `git_object_type(commit)` ar întoarce `GIT_OBJ_COMMIT`, așa că e sigur să faci cast la un pointer `git_commit`.

Următoarea bucată arată cum accesezi proprietățile commit-ului.
Ultima linie de aici folosește un tip `git_oid`; acesta e felul în care Libgit2 reprezintă un hash SHA-1.

Din acest exemplu au început să se vadă câteva tipare:

- Dacă declari un pointer și dai o referință la el unui apel Libgit2, acel apel va întoarce probabil un cod de eroare întreg.
  Valoarea `0` înseamnă succes; orice e mai mic e o eroare.
- Dacă Libgit2 completează un pointer pentru tine, tu ești responsabil să-l eliberezi.
- Dacă Libgit2 întoarce dintr-un apel un pointer `const`, nu trebuie să-l eliberezi, dar va deveni invalid când e eliberat obiectul căruia îi aparține.
- Să scrii C e cam chinuitor.

Ultimul înseamnă că nu e foarte probabil să scrii C când folosești Libgit2.
Din fericire, există o serie de legături (bindings) pentru diverse limbaje, care fac destul de ușor lucrul cu repository-uri Git din limbajul și mediul tău.
Să ne uităm la exemplul de mai sus scris cu legăturile Ruby pentru Libgit2, care se numesc Rugged și se găsesc la <https://github.com/libgit2/rugged>.

```ruby
repo = Rugged::Repository.new('path/to/repository')
commit = repo.head.target
puts commit.message
puts "#{commit.author[:name]} <#{commit.author[:email]}>"
tree = commit.tree
```

Cum vezi, codul e mult mai aerisit.
În primul rând, Rugged folosește excepții; poate arunca lucruri precum `ConfigError` sau `ObjectError` ca să semnaleze erori.
În al doilea rând, resursele nu se eliberează explicit, pentru că Ruby are garbage collection.
Să ne uităm la un exemplu puțin mai complicat: construirea unui commit de la zero

```ruby
blob_id = repo.write("Blob contents", :blob) (1)

index = repo.index
index.read_tree(repo.head.target.tree)
index.add(:path => 'newfile.txt', :oid => blob_id) (2)

sig = {
    :email => "bob@example.com",
    :name => "Bob User",
    :time => Time.now,
}

commit_id = Rugged::Commit.create(repo,
    :tree => index.write_tree(repo), (3)
    :author => sig,
    :committer => sig, (4)
    :message => "Add newfile.txt", (5)
    :parents => repo.empty? ? [] : [ repo.head.target ].compact, (6)
    :update_ref => 'HEAD', (7)
)
commit = repo.lookup(commit_id) (8)
```

1. Creează un blob nou, care conține conținutul unui fișier nou.
2. Umple indexul cu tree-ul commit-ului din head și adaugă fișierul nou la calea `newfile.txt`.
3. Asta creează un tree nou în ODB și îl folosește pentru noul commit.
4. Folosim aceeași semnătură atât pentru câmpul de autor, cât și pentru cel de committer.
5. Mesajul commit-ului.
6. Când creezi un commit, trebuie să specifici părinții noului commit.
   Aici se folosește vârful lui HEAD ca unic părinte.
7. Rugged (și Libgit2) poate, opțional, să actualizeze o referință când face un commit.
8. Valoarea întoarsă e hash-ul SHA-1 al unui obiect commit nou, pe care îl poți folosi apoi ca să obții un obiect `Commit`.

Codul Ruby e frumos și curat, dar, cum Libgit2 face munca grea, codul ăsta va rula și destul de repede.
Dacă nu ești rubyist, vorbim despre câteva alte legături în [Alte legături](#other-bindings).

### Funcționalități avansate {#advanced-functionality}

Libgit2 are câteva capabilități care ies din sfera lui Git de bază.
Un exemplu e posibilitatea de a conecta componente proprii (pluggability): Libgit2 te lasă să oferi „backend-uri” personalizate pentru mai multe tipuri de operații, ca să poți stoca lucrurile altfel decât o face Git-ul standard.
Libgit2 permite backend-uri personalizate pentru configurare, pentru stocarea ref-urilor și pentru baza de date de obiecte, printre altele.

Să vedem cum funcționează.
Codul de mai jos e împrumutat din setul de exemple de backend-uri oferit de echipa Libgit2 (pe care îl găsești la <https://github.com/libgit2/libgit2-backends>).
Iată cum se configurează un backend personalizat pentru baza de date de obiecte:

```c
git_odb *odb;
int error = git_odb_new(&odb); (1)

git_odb_backend *my_backend;
error = git_odb_backend_mine(&my_backend, /*…*/); (2)

error = git_odb_add_backend(odb, my_backend, 1); (3)

git_repository *repo;
error = git_repository_open(&repo, "some-path");
error = git_repository_set_odb(repo, odb); (4)
```

*Reține că erorile sunt prinse, dar nu sunt tratate. Sperăm că al tău cod e mai bun decât al nostru.*

1. Inițializează un „frontend” gol de bază de date de obiecte (ODB), care va fi un container pentru „backend-uri”, cele care fac de fapt treaba.
2. Inițializează un backend ODB personalizat.
3. Adaugă backend-ul la frontend.
4. Deschide un repository și setează-l să folosească ODB-ul nostru pentru căutarea obiectelor.

Dar ce e chestia asta, `git_odb_backend_mine`?
Ei bine, e constructorul pentru propria ta implementare ODB și poți face ce vrei acolo, atâta timp cât completezi corect structura `git_odb_backend`.
Iată cum *ar putea* să arate:

```c
typedef struct {
    git_odb_backend parent;

    // Some other stuff
    void *custom_context;
} my_backend_struct;

int git_odb_backend_mine(git_odb_backend **backend_out, /*…*/)
{
    my_backend_struct *backend;

    backend = calloc(1, sizeof (my_backend_struct));

    backend->custom_context = …;

    backend->parent.read = &my_backend__read;
    backend->parent.read_prefix = &my_backend__read_prefix;
    backend->parent.read_header = &my_backend__read_header;
    // …

    *backend_out = (git_odb_backend *) backend;

    return GIT_SUCCESS;
}
```

Constrângerea cea mai subtilă de aici e că primul membru al lui `my_backend_struct` trebuie să fie o structură `git_odb_backend`; asta asigură că așezarea în memorie e cea la care se așteaptă codul Libgit2.
Restul e la alegerea ta; structura poate fi oricât de mare sau de mică ai nevoie.

Funcția de inițializare alocă memorie pentru structură, pregătește contextul personalizat și apoi completează membrii structurii `parent` pe care îi suportă.
Uită-te în fișierul `include/git2/sys/odb_backend.h` din sursele Libgit2 pentru setul complet de semnături ale apelurilor; cazul tău concret te va ajuta să decizi pe care dintre ele vrei să le suporți.

### Alte legături {#other-bindings}

Libgit2 are legături (bindings) pentru multe limbaje.
Aici arătăm un mic exemplu folosind câteva dintre pachetele de legături mai complete la momentul scrierii; există biblioteci pentru multe alte limbaje, inclusiv C++, Go, Node.js, Erlang și JVM, toate în diverse stadii de maturitate.
Colecția oficială de legături o găsești răsfoind repository-urile de la <https://github.com/libgit2>.
Codul pe care îl vom scrie va întoarce mesajul commit-ului spre care arată în final HEAD (cam ca `git log -1`).

#### LibGit2Sharp {#libgit2sharp}

Dacă scrii o aplicație .NET sau Mono, LibGit2Sharp (<https://github.com/libgit2/libgit2sharp>) e ce cauți.
Legăturile sunt scrise în C# și s-a avut mare grijă ca apelurile brute Libgit2 să fie învelite în API-uri CLR care par native.
Iată cum arată programul nostru de exemplu:

```csharp
new Repository(@"C:\path\to\repo").Head.Tip.Message;
```

Pentru aplicațiile desktop Windows există chiar și un pachet NuGet care te ajută să începi repede.

#### objective-git {#objective-git}

Dacă aplicația ta rulează pe o platformă Apple, probabil folosești Objective-C ca limbaj de implementare.
Objective-Git (<https://github.com/libgit2/objective-git>) e numele legăturilor Libgit2 pentru acel mediu.
Programul de exemplu arată așa:

```objc
GTRepository *repo =
    [[GTRepository alloc] initWithURL:[NSURL fileURLWithPath: @"/path/to/repo"] error:NULL];
NSString *msg = [[[repo headReferenceWithError:NULL] resolvedTarget] message];
```

Objective-git e complet interoperabil cu Swift, așa că nu te teme dacă ai lăsat Objective-C în urmă.

#### pygit2 {#pygit2}

Legăturile pentru Libgit2 în Python se numesc Pygit2 și le găsești la <https://www.pygit2.org>.
Programul nostru de exemplu:

```python
pygit2.Repository("/path/to/repo") # open repository
    .head                          # get the current branch
    .peel(pygit2.Commit)           # walk down to the commit
    .message                       # read the message
```

### Lecturi suplimentare {#further-reading}

Desigur, o prezentare completă a capabilităților Libgit2 iese din sfera acestei cărți.
Dacă vrei mai multe informații despre Libgit2 însuși, există documentație de API la <https://libgit2.github.com/libgit2> și un set de ghiduri la <https://libgit2.github.com/docs>.
Pentru celelalte legături, uită-te în README-ul și testele incluse; acolo găsești adesea mici tutoriale și trimiteri către alte lecturi.

## A2.3 JGit {#a23-jgit}

Dacă vrei să folosești Git dintr-un program Java, există o bibliotecă Git completă numită JGit.
JGit este o implementare relativ completă a lui Git, scrisă nativ în Java, și e folosită pe scară largă în comunitatea Java.
Proiectul JGit stă sub umbrela Eclipse, iar pagina lui o găsești la <https://projects.eclipse.org/projects/technology.jgit>.

### Pregătirea {#getting-set-up}

Sunt mai multe moduri de a-ți conecta proiectul la JGit și de a începe să scrii cod care îl folosește.
Probabil cel mai ușor e să folosești Maven. Integrarea se face adăugând următoarea bucată de cod în tag-ul `<dependencies>` din fișierul tău `pom.xml`:

```xml
<dependency>
    <groupId>org.eclipse.jgit</groupId>
    <artifactId>org.eclipse.jgit</artifactId>
    <version>3.5.0.201409260305-r</version>
</dependency>
```

Probabil că `version` va fi avansat până când citești asta; verifică <https://mvnrepository.com/artifact/org.eclipse.jgit/org.eclipse.jgit> pentru informații actualizate despre repository.
După acest pas, Maven va obține și va folosi automat bibliotecile JGit de care ai nevoie.

Dacă preferi să-ți gestionezi singur dependențele binare, binarele JGit gata compilate sunt disponibile la <https://projects.eclipse.org/projects/technology.jgit/downloads>.
Le poți include în proiect rulând o comandă de genul:

```console
javac -cp .:org.eclipse.jgit-3.5.0.201409260305-r.jar App.java
java -cp .:org.eclipse.jgit-3.5.0.201409260305-r.jar App
```

### Plumbing {#plumbing}

JGit are două niveluri de bază ale API-ului: plumbing și porcelain.
Terminologia vine chiar din Git, iar JGit e împărțit cam în aceleași feluri de zone: API-urile porcelain sunt o interfață prietenoasă pentru acțiunile obișnuite ale utilizatorului (genul de lucruri pentru care un utilizator normal ar folosi Git din linia de comandă), iar API-urile plumbing sunt pentru lucrul direct cu obiectele de nivel jos ale repository-ului.

Punctul de plecare pentru cele mai multe sesiuni JGit e clasa `Repository`, iar primul lucru pe care o să vrei să-l faci e să creezi o instanță a ei.
Pentru un repository bazat pe sistemul de fișiere (da, JGit permite și alte modele de stocare), asta se face cu `FileRepositoryBuilder`:

```java
// Create a new repository
Repository newlyCreatedRepo = FileRepositoryBuilder.create(
    new File("/tmp/new_repo/.git"));
newlyCreatedRepo.create();

// Open an existing repository
Repository existingRepo = new FileRepositoryBuilder()
    .setGitDir(new File("my_repo/.git"))
    .build();
```

Builder-ul are un API fluent prin care îi dai tot ce-i trebuie ca să găsească un repository Git, fie că programul tău știe exact unde se află, fie că nu.
Poate folosi variabile de mediu (`.readEnvironment()`), poate porni dintr-un loc din folderul de lucru și căuta de acolo (`.setWorkTree(…).findGitDir()`), sau poate pur și simplu deschide un folder `.git` cunoscut, ca mai sus.

Odată ce ai o instanță `Repository`, poți face tot felul de lucruri cu ea.
Iată o mostră rapidă:

```java
// Get a reference
Ref master = repo.getRef("master");

// Get the object the reference points to
ObjectId masterTip = master.getObjectId();

// Rev-parse
ObjectId obj = repo.resolve("HEAD^{tree}");

// Load raw object contents
ObjectLoader loader = repo.open(masterTip);
loader.copyTo(System.out);

// Create a branch
RefUpdate createBranch1 = repo.updateRef("refs/heads/branch1");
createBranch1.setNewObjectId(masterTip);
createBranch1.update();

// Delete a branch
RefUpdate deleteBranch1 = repo.updateRef("refs/heads/branch1");
deleteBranch1.setForceUpdate(true);
deleteBranch1.delete();

// Config
Config cfg = repo.getConfig();
String name = cfg.getString("user", null, "name");
```

Se întâmplă destul de multe aici, așa că hai să le luăm pe rând, bucată cu bucată.

Prima linie obține un pointer către referința `master`.
JGit ia automat ref-ul `master` *propriu-zis*, care se află la `refs/heads/master`, și întoarce un obiect prin care poți afla informații despre referință.
Poți obține numele (`.getName()`) și fie obiectul țintă al unei referințe directe (`.getObjectId()`), fie referința spre care arată un ref simbolic (`.getTarget()`).
Obiectele Ref se folosesc și pentru ref-urile și obiectele tag, așa că poți întreba dacă tag-ul e „peeled” (decojit), adică dacă arată spre ținta finală a unui șir (posibil lung) de obiecte tag.

A doua linie obține ținta referinței `master`, care e întoarsă ca instanță ObjectId.
ObjectId reprezintă hash-ul SHA-1 al unui obiect, care poate exista sau nu în baza de date de obiecte a lui Git.
A treia linie e asemănătoare, dar arată cum se descurcă JGit cu sintaxa rev-parse (pentru mai multe despre asta, vezi [Referințe la branch-uri](git-tools.md#branch-references)); poți da orice specificator de obiect pe care îl înțelege Git, iar JGit va întoarce fie un ObjectId valid pentru acel obiect, fie `null`.

Următoarele două linii arată cum încarci conținutul brut al unui obiect.
În exemplul ăsta apelăm `ObjectLoader.copyTo()` ca să trimitem conținutul obiectului direct la stdout, dar ObjectLoader are și metode care citesc tipul și mărimea unui obiect, precum și una care îl întoarce ca vector de octeți.
Pentru obiectele mari (unde `.isLarge()` întoarce `true`), poți apela `.openStream()` ca să obții un obiect asemănător cu un InputStream, care poate citi datele brute ale obiectului fără să le aducă pe toate în memorie deodată.

Următoarele câteva linii arată ce-ți trebuie ca să creezi un branch nou.
Creăm o instanță RefUpdate, configurăm câțiva parametri și apelăm `.update()` ca să declanșăm schimbarea.
Imediat după asta vine codul care șterge același branch.
Reține că e nevoie de `.setForceUpdate(true)` ca asta să meargă; altfel apelul `.delete()` va întoarce `REJECTED` și nu se va întâmpla nimic.

Ultimul exemplu arată cum citești valoarea `user.name` din fișierele de configurare Git.
Instanța Config folosește repository-ul pe care l-am deschis mai devreme pentru configurarea locală, dar va găsi automat și fișierele de configurare globală și de sistem și va citi valori și din ele.

Asta e doar o mică mostră din API-ul plumbing complet; există mult mai multe metode și clase.
Tot aici nu se vede nici felul în care JGit tratează erorile, adică prin excepții.
API-urile JGit aruncă uneori excepții Java standard (precum `IOException`), dar există și o mulțime de tipuri de excepții specifice JGit (precum `NoRemoteRepositoryException`, `CorruptObjectException` și `NoMergeBaseException`).

### Porcelain {#porcelain}

API-urile plumbing sunt destul de complete, dar poate fi greoi să le înșiri unele după altele ca să atingi scopuri obișnuite, cum ar fi să adaugi un fișier în index sau să faci un commit nou.
JGit oferă un set de API-uri de nivel mai înalt care te ajută cu asta, iar punctul de intrare în aceste API-uri e clasa `Git`:

```java
Repository repo;
// construct repo...
Git git = new Git(repo);
```

Clasa Git are un set frumos de metode de nivel înalt în stil *builder*, cu care poți construi un comportament destul de complex.
Hai să ne uităm la un exemplu care face ceva de genul `git ls-remote`:

```java
CredentialsProvider cp = new UsernamePasswordCredentialsProvider("username", "p4ssw0rd");
Collection<Ref> remoteRefs = git.lsRemote()
    .setCredentialsProvider(cp)
    .setRemote("origin")
    .setTags(true)
    .setHeads(false)
    .call();
for (Ref ref : remoteRefs) {
    System.out.println(ref.getName() + " -> " + ref.getObjectId().name());
}
```

Ăsta e un tipar des întâlnit la clasa Git: metodele întorc un obiect comandă care te lasă să înlănțui apeluri de metode ca să setezi parametri, iar aceștia se execută când apelezi `.call()`.
În cazul ăsta, cerem remote-ului `origin` tag-urile, dar nu și head-urile.
Observă și folosirea unui obiect `CredentialsProvider` pentru autentificare.

Prin clasa Git sunt disponibile multe alte comenzi, inclusiv, dar nu numai, `add`, `blame`, `commit`, `clean`, `push`, `rebase`, `revert` și `reset`.

### Lecturi suplimentare {#further-reading-1}

Asta e doar o mică mostră din toate capabilitățile JGit.
Dacă te interesează și vrei să afli mai multe, iată unde să cauți informații și inspirație:

- Documentația oficială a API-ului JGit o găsești la <https://help.eclipse.org/latest/topic/org.eclipse.egit.doc/help/JGit/User_Guide/User-Guide.html>.
  E Javadoc standard, așa că IDE-ul tău JVM preferat o va putea instala și local.
- JGit Cookbook, la <https://github.com/centic9/jgit-cookbook>, are multe exemple despre cum faci anumite lucruri cu JGit.

## A2.4 go-git {#a24-go-git}

Dacă vrei să integrezi Git într-un serviciu scris în Golang, există și o bibliotecă implementată în întregime în Go.
Implementarea asta nu are dependențe native și deci nu e expusă greșelilor de gestionare manuală a memoriei.
E și transparentă pentru uneltele standard de analiză a performanței din Golang, precum profilerele de CPU și de memorie, detectorul de race conditions etc.

go-git pune accent pe extensibilitate și compatibilitate și suportă majoritatea API-urilor plumbing, lucru documentat la <https://github.com/go-git/go-git/blob/master/COMPATIBILITY.md>.

Iată un exemplu de bază de folosire a API-urilor Go:

```go
import "github.com/go-git/go-git/v5"

r, err := git.PlainClone("/tmp/foo", false, &git.CloneOptions{
    URL:      "https://github.com/go-git/go-git",
    Progress: os.Stdout,
})
```

Imediat ce ai o instanță `Repository`, poți accesa informații din ea și poți face modificări asupra ei:

```go
// retrieves the branch pointed by HEAD
ref, err := r.Head()

// get the commit object, pointed by ref
commit, err := r.CommitObject(ref.Hash())

// retrieves the commit history
history, err := commit.History()

// iterates over the commits and print each
for _, c := range history {
    fmt.Println(c)
}
```

### Funcționalități avansate {#advanced-functionality-1}

go-git are câteva funcții avansate notabile, una dintre ele fiind un sistem de stocare în care îți poți conecta propria implementare, asemănător cu backend-urile din Libgit2.
Implementarea implicită e stocarea în memorie, care e foarte rapidă.

```go
r, err := git.Clone(memory.NewStorage(), nil, &git.CloneOptions{
    URL: "https://github.com/go-git/go-git",
})
```

Stocarea interschimbabilă îți oferă multe opțiuni interesante.
De exemplu, <https://github.com/go-git/go-git/tree/master/_examples/storage> îți permite să stochezi referințele, obiectele și configurarea într-o bază de date Aerospike.

O altă funcție e o abstracție flexibilă a sistemului de fișiere.
Cu <https://pkg.go.dev/github.com/go-git/go-billy/v5?tab=doc#Filesystem> e ușor să stochezi toate fișierele în alt fel, de exemplu împachetându-le pe toate într-o singură arhivă pe disc sau ținându-le pe toate în memorie.

Un alt caz de folosire avansată e un client HTTP reglabil în detaliu, cum e cel de la <https://github.com/go-git/go-git/blob/master/_examples/custom_http/main.go>.

```go
customClient := &http.Client{
    Transport: &http.Transport{ // accept any certificate (might be useful for testing)
        TLSClientConfig: &tls.Config{InsecureSkipVerify: true},
    },
    Timeout: 15 * time.Second,  // 15 second timeout
        CheckRedirect: func(req *http.Request, via []*http.Request) error {
        return http.ErrUseLastResponse // don't follow redirect
    },
}

// Override http(s) default protocol to use our custom client
client.InstallProtocol("https", githttp.NewClient(customClient))

// Clone repository using the new client if the protocol is https://
r, err := git.Clone(memory.NewStorage(), nil, &git.CloneOptions{URL: url})
```

### Lecturi suplimentare {#further-reading-2}

O prezentare completă a capabilităților go-git iese din sfera acestei cărți.
Dacă vrei mai multe informații despre go-git, există documentație de API la <https://pkg.go.dev/github.com/go-git/go-git/v5> și un set de exemple de folosire la <https://github.com/go-git/go-git/tree/master/_examples>.

## A2.5 Dulwich {#a25-dulwich}

Există și o implementare Git scrisă în întregime în Python: Dulwich.
Proiectul e găzduit la <https://www.dulwich.io/>.
Își propune să ofere o interfață către repository-urile Git (atât locale, cât și remote) care nu apelează Git direct, ci folosește doar Python.
Are totuși niște extensii C opționale, care îmbunătățesc semnificativ performanța.

Dulwich urmează designul lui Git și separă două niveluri de bază ale API-ului: plumbing și porcelain.

Iată un exemplu în care folosim API-ul de nivel jos ca să accesăm mesajul ultimului commit:

```python
from dulwich.repo import Repo
r = Repo('.')
r.head()
# '57fbe010446356833a6ad1600059d80b1e731e15'

c = r[r.head()]
c
# <Commit 015fc1267258458901a94d228e39f0a378370466>

c.message
# 'Add note about encoding.\n'
```

Ca să afișezi un log de commit-uri cu API-ul porcelain de nivel înalt, poți folosi:

```python
from dulwich import porcelain
porcelain.log('.', max_entries=1)

#commit: 57fbe010446356833a6ad1600059d80b1e731e15
#Author: Jelmer Vernooĳ <jelmer@jelmer.uk>
#Date:   Sat Apr 29 2017 23:57:34 +0000
```

### Lecturi suplimentare {#further-reading-3}

Documentația API-ului, un tutorial și multe exemple despre cum faci anumite lucruri cu Dulwich sunt disponibile pe site-ul oficial, <https://www.dulwich.io>.
