# 13 Socket-uri Unix {#13-unix-sockets}

Îți amintești de [FIFO-uri](fifos.md)? Îți amintești că pot trimite date
doar într-o direcție, exact ca [pipe-urile](pipes.md)? N-ar fi grozav dacă
ai putea trimite date în ambele direcții, cum poți cu un socket?

Ei bine, nu mai e nevoie să speri, pentru că răspunsul e aici: socket-urile din
domeniul Unix! În caz că încă te întrebi ce e un socket, ei bine, e un
pipe de comunicare în ambele sensuri, care poate fi folosit ca să
comunici într-o mare varietate de *domenii*. Unul dintre cele mai
obișnuite domenii prin care comunică socket-urile e Internetul, dar nu
vom discuta despre el aici. Vom vorbi însă despre socket-urile din
domeniul Unix, adică socket-uri care pot fi folosite între procese de pe
același sistem Unix.

Socket-urile Unix folosesc multe dintre aceleași apeluri de funcții ca
socket-urile de Internet și n-o să descriu în detaliu în acest document
toate apelurile pe care le folosesc. Dacă descrierea unui anumit apel e
prea vagă (sau dacă vrei oricum să afli mai multe despre socket-urile de
Internet), îți sugerez, complet la întâmplare, [Beej’s Guide to Network
Programming using Internet Sockets](https://beej.us/guide/bgnet)[^1]. Îl
cunosc personal pe autor.

## 13.1 Privire de ansamblu {#131-overview}

Cum am zis mai devreme, socket-urile Unix sunt exact ca niște FIFO-uri
în ambele sensuri. Totuși, toată comunicarea datelor va avea loc prin
interfața socket-urilor, nu prin interfața fișierelor. Deși socket-urile
Unix sunt un fișier special în sistemul de fișiere (exact ca FIFO-urile),
nu vei folosi `open()` și `read()`, ci `socket()`, `bind()`,
`recv()` etc.

Când programezi cu socket-uri, de obicei vei crea programe server și
client. Serverul va sta și va asculta conexiunile care vin de la clienți
și se va ocupa de ele. E foarte asemănător cu situația de la
socket-urile de Internet, dar cu câteva diferențe fine.

De exemplu, când descrii ce socket Unix vrei să folosești (adică
calea spre fișierul special care e socket-ul), folosești un `struct sockaddr_un`, care are următoarele câmpuri:

```text
struct sockaddr_un {
    unsigned short sun_family;  /* AF_UNIX */
    char sun_path[108];
}
```

Aceasta e structura pe care o vei da funcției `bind()`, care asociază un
descriptor de socket (un file descriptor) cu un anumit fișier (al cărui
nume e în câmpul `sun_path`).

## 13.2 Ce ai de făcut ca să fii server {#132-what-to-do-to-be-a-server}

Fără să intru în prea multe detalii, o să schițez pașii prin care trebuie
să treacă de obicei un program server ca să-și facă treaba. Și dacă tot
sunt aici, o să încerc să implementez un „server de ecou” (echo server),
care pur și simplu trimite înapoi tot ce primește pe socket.

Iată pașii serverului:

1.  **Apelează `socket()`:** Un apel la `socket()` cu argumentele
    potrivite creează socket-ul Unix:

    ```c
    unsigned int s, s2;

    struct sockaddr_un remote, local = {
        .sun_family = AF_UNIX,
        // .sun_path = SOCK_PATH,   // Can't do assignment to an array
    };

    int len;

    s = socket(_AF_UNIX_, SOCK_STREAM, 0);
    ```

    Al doilea argument, `SOCK_STREAM`, îi spune lui `socket()` să creeze
    un socket de tip stream. Da, socket-urile de datagrame (`SOCK_DGRAM`)
    sunt suportate în domeniul Unix, dar aici o să vorbesc doar despre
    socket-urile de tip stream. Pentru curioși, vezi [Beej’s Guide to Network Programming](https://beej.us/guide/bgnet)[^2]
    pentru o descriere bună a socket-urilor de datagrame neconectate, care
    se aplică perfect și socket-urilor Unix. Singurul lucru care se
    schimbă e că acum folosești un `struct sockaddr_un` în loc de un `struct sockaddr_in`.

    Încă o notă: toate aceste apeluri returnează `-1` la eroare și
    setează variabila globală `errno` ca să arate ce a mers prost. Nu
    uita să verifici erorile.

2.  **Apelează `bind()`:** Ai primit un descriptor de socket din apelul
    la `socket()`, iar acum vrei să-l legi de o adresă din domeniul Unix.
    (Adresa asta, cum am zis mai devreme, e un fișier special pe disc.)

    ```c
    strcpy(local.sun_path, "/home/beej/mysocket");
    unlink(local.sun_path);
    len = strlen(local.sun_path) + sizeof(local.sun_family);

    bind(s, (struct sockaddr *)&local, len);
    ```

    Asta asociază descriptorul de socket „`s`” cu adresa de socket Unix
    „`/home/beej/mysocket`”. Observă că am apelat `unlink()` înainte de
    `bind()` ca să ștergem socket-ul dacă există deja. Vei primi o eroare
    `EINVAL` dacă fișierul e deja acolo.

3.  **Apelează `listen()`:** Asta îi spune socket-ului să asculte
    conexiunile care vin de la programele client:

    ```text
    listen(s, 5);
    ```

    Al doilea argument, `5`, e numărul de conexiuni care pot sta la coadă
    înainte să apelezi `accept()`, mai jos. Dacă sunt deja atâtea
    conexiuni care așteaptă să fie acceptate, clienții în plus vor primi
    eroarea `ECONNREFUSED`.

4.  **Apelează `accept()`:** Asta va accepta o conexiune de la un client.
    Funcția returnează *un alt descriptor de socket*! Vechiul descriptor
    ascultă în continuare conexiuni noi, dar cel nou e conectat la
    client:

    ```c
    len = sizeof(remote);
    s2 = accept(s, &remote, &len);
    ```

    Când `accept()` se întoarce, variabila `remote` va fi umplută cu
    `struct sockaddr_un` al celeilalte părți, iar `len` va fi setat la
    lungimea lui. Descriptorul `s2` e conectat la client și e gata pentru
    `send()` și `recv()`, cum e descris în [ghidul de programare în
    rețea](https://beej.us/guide/bgnet)[^3].

5.  **Ocupă-te de conexiune și întoarce-te la `accept()`:** De obicei,
    aici vei vrea să comunici cu clientul (noi doar îi trimitem înapoi
    tot ce ne trimite), să închizi conexiunea, apoi să faci `accept()` la
    una nouă.

    ```c
    while (len = recv(s2, &buf, 100, 0), len > 0)
        send(s2, &buf, len, 0);

    /* loop back to accept() from here */
    ```

6.  **Închide conexiunea:** Poți închide conexiunea fie apelând
    `close()`, fie apelând [`shutdown`](https://man.archlinux.org/man/shutdown.2)[^4].

După toate astea, iată niște cod pentru un server de ecou,
[`echos.c`](https://beej.us/guide/bgipc/source/examples/echos.c)[^5]. Tot ce face e să aștepte o conexiune pe un
socket Unix (numit, în cazul ăsta, „echo_socket”).

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>
#include <sys/types.h>
#include <sys/socket.h>
#include <sys/un.h>
#include <unistd.h>

#define SOCK_PATH "echo_socket"

int main(void)
{
    int s, s2, len;
    struct sockaddr_un remote, local = {
            .sun_family = AF_UNIX,
            // .sun_path = SOCK_PATH,   // Can't do assignment to an array
    };
    char str[100];

    if ((s = socket(AF_UNIX, SOCK_STREAM, 0)) == -1) {
            perror("socket");
            exit(1);
    }

    strcpy(local.sun_path, SOCK_PATH);
    unlink(local.sun_path);
    len = strlen(local.sun_path) + sizeof(local.sun_family);
    if (bind(s, (struct sockaddr *)&local, len) == -1) {
            perror("bind");
            exit(1);
    }

    if (listen(s, 5) == -1) {
            perror("listen");
            exit(1);
    }

    for(;;) {
            int done, n;
            printf("Waiting for a connection...\n");
            socklen_t slen = sizeof(remote);
            if ((s2 = accept(s, (struct sockaddr *)&remote, &slen)) == -1) {
                    perror("accept");
                    exit(1);
            }

            printf("Connected.\n");

            done = 0;
            do {
                    n = recv(s2, str, sizeof(str), 0);
                    if (n <= 0) {
                            if (n < 0) perror("recv");
                            done = 1;
                    }

                    if (!done) 
                            if (send(s2, str, n, 0) < 0) {
                                    perror("send");
                                    done = 1;
                            }
            } while (!done);

            close(s2);
    }

    return 0;
}
```

Cum vezi, toți pașii de mai sus sunt în acest program: apelezi
`socket()`, apelezi `bind()`, apelezi `listen()`, apelezi `accept()` și
faci niște `send()`-uri și `recv()`-uri prin rețea.

## 13.3 Ce ai de făcut ca să fii client {#133-what-to-do-to-be-a-client}

Trebuie să existe un program care să vorbească cu serverul de mai sus,
nu? Doar că la client e mult mai ușor, pentru că nu trebuie să faci
niciun `listen()` sau `accept()` enervant. Iată pașii:

1.  Apelezi `socket()` ca să obții un socket din domeniul Unix prin care
    să comunici.

2.  Pregătești un `struct sockaddr_un` cu adresa celeilalte părți (unde
    ascultă serverul) și apelezi `connect()` cu el ca argument.

3.  Dacă nu apar erori, ești conectat la cealaltă parte! Folosește
    `send()` și `recv()` cât poftește inima!

Ce zici de niște cod care să vorbească cu serverul de ecou de mai sus?
Nicio grijă, prieteni, iată [`echoc.c`](https://beej.us/guide/bgipc/source/examples/echoc.c)[^6]:

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>
#include <sys/types.h>
#include <sys/socket.h>
#include <sys/un.h>
#include <unistd.h>

#define SOCK_PATH "echo_socket"

int main(void)
{
    int s, len;
    struct sockaddr_un remote = {
        .sun_family = AF_UNIX,
        // .sun_path = SOCK_PATH,   // Can't do assignment to an array
    };
    char str[100];

    if ((s = socket(AF_UNIX, SOCK_STREAM, 0)) == -1) {
        perror("socket");
        exit(1);
    }

    printf("Trying to connect...\n");

    strcpy(remote.sun_path, SOCK_PATH);
    len = strlen(remote.sun_path) + sizeof(remote.sun_family);
    if (connect(s, (struct sockaddr *)&remote, len) == -1) {
        perror("connect");
        exit(1);
    }

    printf("Connected.\n");

    /* size in fgets() includes the null byte */
    while(printf("> "), fgets(str, sizeof(str), stdin), !feof(stdin)) {
        if (send(s, str, strlen(str)+1, 0) == -1) {
            perror("send");
            exit(1);
        }

        if ((len=recv(s, str, sizeof(str)-1, 0)) > 0) {
            str[len] = '\0';
            printf("echo> %s", str);
        } else {
            if (len < 0) perror("recv");
            else printf("Server closed connection\n");
            exit(1);
        }
    }

    close(s);

    return 0;
}
```

În codul clientului, sigur vei observa că sunt folosite doar câteva
apeluri de sistem ca să pregătim lucrurile: `socket()` și `connect()`.
Fiindcă clientul nu va face `accept()` la nicio conexiune care vine, nu
are nevoie să facă `listen()`. Desigur, clientul tot folosește `send()`
și `recv()` ca să transfere date. Cam asta e tot.

## 13.4 `socketpair()`: pipe-uri full-duplex rapide {#134-socketpairquick-full-duplex-pipes}

Ce-ar fi dacă ai vrea un [`pipe()`](pipes.md), dar ai vrea să folosești un
singur pipe ca să trimiți și să primești date de la *ambele capete*?
Fiindcă pipe-urile merg într-un singur sens (cu excepții în SYSV), nu
poți face asta! Există totuși o soluție: folosește un socket din
domeniul Unix, fiindcă ele pot duce date în ambele sensuri.

Ce bătaie de cap, totuși! Să scrii tot codul ăla cu `listen()` și
`connect()` și toate cele doar ca să trimiți date în ambele sensuri! Dar
ghici ce! Nu e nevoie!

Exact, există o bijuterie de apel de sistem numit `socketpair()`, care e
atât de drăguț încât îți returnează o pereche de *socket-uri deja
conectate*! Nu e nevoie de nicio muncă în plus din partea ta; poți folosi
imediat acești descriptori de socket pentru comunicarea între procese.

De exemplu, hai să pregătim două procese. Primul îi trimite un `char`
celui de-al doilea, iar al doilea face caracterul literă mare și i-l
trimite înapoi. Iată niște cod simplu care face exact asta, numit
[`spair.c`](https://beej.us/guide/bgipc/source/examples/spair.c)[^7] (fără verificarea erorilor, ca să fie clar):

```c numbers
#include <stdio.h>
#include <stdlib.h>
#include <ctype.h>
#include <errno.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/socket.h>

int main(void)
{
    int sv[2]; /* the pair of socket descriptors */
    char buf; /* for data exchange between processes */

    if (socketpair(AF_UNIX, SOCK_STREAM, 0, sv) == -1) {
            perror("socketpair");
            exit(1);
    }

    if (!fork()) {  /* child */
            read(sv[1], &buf, 1);
            printf("child: read '%c'\n", buf);
            buf = toupper(buf);  /* make it uppercase */
            write(sv[1], &buf, 1);
            printf("child: sent '%c'\n", buf);

    } else { /* parent */
            write(sv[0], "b", 1);
            printf("parent: sent 'b'\n");
            read(sv[0], &buf, 1);
            printf("parent: read '%c'\n", buf);
            wait(NULL); /* wait for child to die */
    }

    return 0;
}
```

Sigur, e un mod scump de a face un caracter literă mare, dar ce contează
cu adevărat e faptul că aici ai o comunicare simplă.

Încă un lucru de observat e că `socketpair()` primește atât un domeniu
(`AF_UNIX`), cât și un tip de socket (`SOCK_STREAM`). Acestea pot fi
orice valori permise, în funcție de ce rutine din kernel vrei să se
ocupe de codul tău și dacă vrei socket-uri de tip stream sau de
datagrame. Am ales socket-uri `AF_UNIX` pentru că ăsta e un document
despre socket-uri Unix și, din ce am auzit, sunt puțin mai rapide decât
socket-urile `AF_INET`.

În sfârșit, poate te întrebi de ce folosesc `write()` și `read()` în loc
de `send()` și `recv()`. Ei bine, pe scurt, am fost leneș. Vezi tu,
folosind aceste apeluri de sistem, nu trebuie să dau argumentul `flags`
pe care îl folosesc `send()` și `recv()`, și oricum îl setez mereu la
zero. Desigur, descriptorii de socket sunt doar file descriptori ca
oricare alții, așa că răspund foarte bine la multe apeluri de sistem care
lucrează cu fișiere.

[^1]: <https://beej.us/guide/bgnet>

[^2]: <https://beej.us/guide/bgnet>

[^3]: <https://beej.us/guide/bgnet>

[^4]: <https://man.archlinux.org/man/shutdown.2>

[^5]: <https://beej.us/guide/bgipc/source/examples/echos.c>

[^6]: <https://beej.us/guide/bgipc/source/examples/echoc.c>

[^7]: <https://beej.us/guide/bgipc/source/examples/spair.c>
