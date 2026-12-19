# 14 Alte resurse despre IPC {#14-more-ipc-resources}

## 14.1 Cărți {#141-books}

Iată câteva cărți care descriu unele dintre procedurile despre care am
vorbit în ghidul ăsta, dar și detalii despre Unix în particular:

Bach, Maurice J. *The Design of the UNIX Operating System*. Publicată de
Prentice-Hall, 1986. ISBN [0132017997](https://beej.us/guide/url/unixdesign)[^1].

W. Richard Stevens. *Unix Network Programming, volumes 1-2*. Publicată
de Prentice Hall. ISBN-uri pentru volumele 1-2: [0131411551](https://beej.us/guide/url/unixnet1)[^2],
[0130810819](https://beej.us/guide/url/unixnet2)[^3].

W. Richard Stevens. *Advanced Programming in the UNIX Environment*.
Publicată de Addison Wesley. ISBN [0201433079](https://beej.us/guide/url/advunix)[^4].

## 14.2 Altă documentație online {#142-other-online-documentation}

[**Pagina volumului 2 din UNIX Network
Programming**](http://www.kohala.com/start/unpv22e/unpv22e.html)[^5]: conține
codul sursă din cartea super-excelentă a lui Stevens.

[**The Linux Programmer’s
Guide**](http://tldp.org/LDP/lpg/node7.html)[^6]: o secțiune detaliată despre IPC.

[**UNIX System Calls and Subroutines using
C**](https://users.cs.cf.ac.uk/Dave.Marshall/C/)[^7]: conține ceva
informații despre IPC.

[**The Linux Kernel**](https://tldp.org/LDP/tlk/ipc/ipc.html)[^8]: cum
implementează kernelul Linux IPC-ul.

## 14.3 Pagini de manual Linux {#143-linux-man-pages}

Acestea sunt pagini de manual (man pages) din Linux. Dacă folosești
altă variantă de Unix, te rog uită-te la paginile tale de manual, pentru
că acestea s-ar putea să nu fie valabile pe sistemul tău.

- [`accept()`](https://man.archlinux.org/man/accept.2)[^9],
- [`bind()`](https://man.archlinux.org/man/bind.2)[^10],
- [`connect()`](https://man.archlinux.org/man/connect.2)[^11],
- [`dup()`](https://man.archlinux.org/man/dup.2)[^12],
- [`exec()`](https://man.archlinux.org/man/exec.2)[^13],
- [`exit()`](https://man.archlinux.org/man/exit.2)[^14],
- [`fcntl()`](https://man.archlinux.org/man/fcntl.2)[^15],
- [`fileno()`](https://man.archlinux.org/man/fileno.3)[^16],
- [`fork()`](https://man.archlinux.org/man/fork.2)[^17],
- [`ftok()`](https://man.archlinux.org/man/ftok.3)[^18],
- [`getpagesize()`](https://man.archlinux.org/man/getpagesize.2)[^19],
- [`ipcrm`](https://man.archlinux.org/man/ipcrm.8)[^20],
- [`ipcs`](https://man.archlinux.org/man/ipcs.8)[^21],
- [`kill`](https://man.archlinux.org/man/kill.1)[^22],
- [`kill()`](https://man.archlinux.org/man/kill.2)[^23],
- [`listen()`](https://man.archlinux.org/man/listen.2)[^24],
- [`lockf()`](https://man.archlinux.org/man/lockf.2)[^25],
- [`lseek()`](https://man.archlinux.org/man/lseek.2)[^26] (pentru câmpul `l_whence` din `struct flock`),
- [`mknod`](https://man.archlinux.org/man/mknod.1)[^27],
- [`mknod()`](https://man.archlinux.org/man/mknod.2)[^28],
- [`mmap()`](https://man.archlinux.org/man/mmap.2)[^29],
- [`msgctl()`](https://man.archlinux.org/man/msgctl.2)[^30],
- [`msgget()`](https://man.archlinux.org/man/msgget.2)[^31],
- [`msgsnd()`](https://man.archlinux.org/man/msgsnd.2)[^32],
- [`munmap()`](https://man.archlinux.org/man/munmap.2)[^33],
- [`open()`](https://man.archlinux.org/man/open.2)[^34],
- [`pipe()`](https://man.archlinux.org/man/pipe.2)[^35],
- [`ps`](https://man.archlinux.org/man/ps.1)[^36],
- [`raise()`](https://man.archlinux.org/man/raise.3)[^37],
- [`read()`](https://man.archlinux.org/man/read.2)[^38],
- [`recv()`](https://man.archlinux.org/man/recv.2)[^39],
- [`semctl()`](https://man.archlinux.org/man/semctl.2)[^40],
- [`semget()`](https://man.archlinux.org/man/semget.2)[^41],
- [`semop()`](https://man.archlinux.org/man/semop.2)[^42],
- [`send()`](https://man.archlinux.org/man/send.2)[^43],
- [`shmat()`](https://man.archlinux.org/man/shmat.2)[^44],
- [`shmctl()`](https://man.archlinux.org/man/shmctl.2)[^45],
- [`shmdt()`](https://man.archlinux.org/man/shmdt.2)[^46],
- [`shmget()`](https://man.archlinux.org/man/shmget.2)[^47],
- [`sigaction()`](https://man.archlinux.org/man/sigaction.2)[^48],
- [`signal()`](https://man.archlinux.org/man/signal.2)[^49],
- [semnale](https://man.archlinux.org/man/signal.7)[^50],
- [`sigpending()`](https://man.archlinux.org/man/sigpending.2)[^51],
- [`sigprocmask()`](https://man.archlinux.org/man/sigprocmask.2)[^52],
- [sigsetops](https://man.archlinux.org/man/sigsetopts.2)[^53],
- [`sigsuspend()`](https://man.archlinux.org/man/sigsuspend.2)[^54],
- [`socket()`](https://man.archlinux.org/man/socket.2)[^55],
- [`socketpair()`](https://man.archlinux.org/man/socketpair.2)[^56],
- [`stat()`](https://man.archlinux.org/man/stat.2)[^57],
- [`wait()`](https://man.archlinux.org/man/wait.2)[^58],
- [`waitpid()`](https://man.archlinux.org/man/waitpid.2)[^59],
- [`write()`](https://man.archlinux.org/man/write.2)[^60].

[^1]: <https://beej.us/guide/url/unixdesign>

[^2]: <https://beej.us/guide/url/unixnet1>

[^3]: <https://beej.us/guide/url/unixnet2>

[^4]: <https://beej.us/guide/url/advunix>

[^5]: <http://www.kohala.com/start/unpv22e/unpv22e.html>

[^6]: <http://tldp.org/LDP/lpg/node7.html>

[^7]: <https://users.cs.cf.ac.uk/Dave.Marshall/C/>

[^8]: <https://tldp.org/LDP/tlk/ipc/ipc.html>

[^9]: <https://man.archlinux.org/man/accept.2>

[^10]: <https://man.archlinux.org/man/bind.2>

[^11]: <https://man.archlinux.org/man/connect.2>

[^12]: <https://man.archlinux.org/man/dup.2>

[^13]: <https://man.archlinux.org/man/exec.2>

[^14]: <https://man.archlinux.org/man/exit.2>

[^15]: <https://man.archlinux.org/man/fcntl.2>

[^16]: <https://man.archlinux.org/man/fileno.3>

[^17]: <https://man.archlinux.org/man/fork.2>

[^18]: <https://man.archlinux.org/man/ftok.3>

[^19]: <https://man.archlinux.org/man/getpagesize.2>

[^20]: <https://man.archlinux.org/man/ipcrm.8>

[^21]: <https://man.archlinux.org/man/ipcs.8>

[^22]: <https://man.archlinux.org/man/kill.1>

[^23]: <https://man.archlinux.org/man/kill.2>

[^24]: <https://man.archlinux.org/man/listen.2>

[^25]: <https://man.archlinux.org/man/lockf.2>

[^26]: <https://man.archlinux.org/man/lseek.2>

[^27]: <https://man.archlinux.org/man/mknod.1>

[^28]: <https://man.archlinux.org/man/mknod.2>

[^29]: <https://man.archlinux.org/man/mmap.2>

[^30]: <https://man.archlinux.org/man/msgctl.2>

[^31]: <https://man.archlinux.org/man/msgget.2>

[^32]: <https://man.archlinux.org/man/msgsnd.2>

[^33]: <https://man.archlinux.org/man/munmap.2>

[^34]: <https://man.archlinux.org/man/open.2>

[^35]: <https://man.archlinux.org/man/pipe.2>

[^36]: <https://man.archlinux.org/man/ps.1>

[^37]: <https://man.archlinux.org/man/raise.3>

[^38]: <https://man.archlinux.org/man/read.2>

[^39]: <https://man.archlinux.org/man/recv.2>

[^40]: <https://man.archlinux.org/man/semctl.2>

[^41]: <https://man.archlinux.org/man/semget.2>

[^42]: <https://man.archlinux.org/man/semop.2>

[^43]: <https://man.archlinux.org/man/send.2>

[^44]: <https://man.archlinux.org/man/shmat.2>

[^45]: <https://man.archlinux.org/man/shmctl.2>

[^46]: <https://man.archlinux.org/man/shmdt.2>

[^47]: <https://man.archlinux.org/man/shmget.2>

[^48]: <https://man.archlinux.org/man/sigaction.2>

[^49]: <https://man.archlinux.org/man/signal.2>

[^50]: <https://man.archlinux.org/man/signal.7>

[^51]: <https://man.archlinux.org/man/sigpending.2>

[^52]: <https://man.archlinux.org/man/sigprocmask.2>

[^53]: <https://man.archlinux.org/man/sigsetopts.2>

[^54]: <https://man.archlinux.org/man/sigsuspend.2>

[^55]: <https://man.archlinux.org/man/socket.2>

[^56]: <https://man.archlinux.org/man/socketpair.2>

[^57]: <https://man.archlinux.org/man/stat.2>

[^58]: <https://man.archlinux.org/man/wait.2>

[^59]: <https://man.archlinux.org/man/waitpid.2>

[^60]: <https://man.archlinux.org/man/write.2>
