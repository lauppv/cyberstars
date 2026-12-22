# Lucrul cu fișiere în C {#c-file-io}

## 13.1 Introducere {#131-introduction}

Lucrul cu fișiere la nivel înalt în C folosește funcții precum `fopen()`, `fclose()`, `fread()`, `fwrite`, `fprintf()`, `fgetc()` și așa mai departe. Ele folosesc o variabilă de tipul `FILE` ca să acceseze fișierele de pe disc. Îți permit să citești date din fișierele de pe disc și să scrii date în ele, foarte asemănător cu felul în care trimiți date pe ecran cu `printf()` sau iei date de la tastatură cu `scanf()`.

Mai aproape de noi, avem lucrul cu fișiere la nivel jos. Acesta folosește un descriptor de fișier, care este, practic, doar un întreg. Oricum, funcțiile de nivel înalt le apelează de fapt pe cele de nivel jos. Sunt cinci lucruri pe care trebuie să le faci cu fișierele. Mai întâi, le deschizi, ca să ai acces la un fișier existent sau ca să creezi unul nou. Apoi citești date din fișier sau scrii date în el. S-ar putea să ai nevoie și să te muți prin fișier, poate ca să recitești niște date sau ca să sari peste ele. La final, când ai terminat cu fișierul, trebuie să-l închizi. Ca să deschizi un fișier, folosește:

```c
fh = open( name, mode );
```

unde

```c
char *name: /* disk name of file */
int fh:     /* file descriptor */
int mode;   /* a define */
```

`fh` este descriptorul de fișier de care ai nevoie la apelurile de citire/scriere care urmează. Va fi `>= O` dacă totul e OK, `-1` la eroare.

Exemple de moduri:

`O_RDONLY` doar citire\
`O_WRONLY` doar scriere\
`O_CREAT` creează fișierul dacă nu există

Ca să citești/scrii date, folosește:

```c
count = read( fh, buffer, len );
count = write( fh, buffer, len );
```

`fh` este descriptorul de fișier returnat de `open()`, `buffer` este adresa de unde se iau/unde se pun datele (adică lucrul pe care îl copiezi pe disc sau căruia îi faci o copie de pe disc), `len` este numărul de bytes de citit/scris, iar `count` este numărul de bytes citiți/scriși de fapt.

O construcție des întâlnită este:

```c
if( (count = read( fh, buf, len )) != len )
{
        //...there was an error, process it...
}
```

Poți și să sari dintr-un loc în altul în fișier:

```c
apos = lseek( fh, rpos, mode );
```

unde

|  |  |
| --- | --- |
| `long apos:` | poziția absolută (`-1` la eroare) |
| `long rpos:` | poziția relativă |
| `mode:` | `0` pentru relativ la începutul fișierului (`rpos >= 0`) |
|  | `1` pentru relativ la poziția curentă |
|  | `2` pentru relativ la sfârșit (`rpos <= 0`) |

Reține că poziția ta curentă este `= lseek( fh, O, 1 );`

Când ai terminat cu fișierul, trebuie să-l închizi:

```c
error = close( fh );
```

`error` este `O` dacă totul a mers OK, `-1` altfel.

C îți permite să ai mai multe fișiere deschise în același timp, pentru citire și scriere. O să ai nevoie de câte un descriptor de fișier pentru fiecare fișier deschis în același timp (pot fi refolosiți mai târziu, dacă vrei).

Mai jos este un program cu care poți cerceta conținutul aproape oricărui fel de fișier. Folosește mai multe tehnici pe care le-am văzut pe parcursul cursului. Unele linii au trecut pe rândul următor.

```c
/*                   headdump.c

   This program spits out the first 128 bytes of a file in hex, decimal, and
   string form (non printable chars are printed out as periods). */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

#define CHUNKSIZE 128

unsigned char buf[CHUNKSIZE];

char *szerrmsgs[] = {
   "No errors on %s\n",
   "USAGE: %s <filename>\n",
   "Could not open %s\n",
   "Seek error on %s\n",
   "Position error on %s\n",
   "Rewind error on %s\n",
   "Read error on %s\n"
   };

void my_exit( FILE *fp, int err, char *pc )
{
   if( fp )    fclose( fp );
   if( err )   printf( szerrmsgs[err], pc ); /* don't bother if all OK */
   exit( err );
}

void main( int argc, char *argv[] )
{
   int   size, c=0, x;
   FILE  *fp=0;

   if( (argc < 2) || ( !strcmp(argv[1], "?") ) )
      my_exit( fp, 1, argv[0] );

   if( fp = fopen( argv[1], "r" ) )
   {
      /* Find out how big the file is. If it's < CHUNKSIZE then read in
         what's available */
      if( -1 != fseek( fp, 0, 2 ) )    /* seek to end */
      {
         if( -1 != (size = ftell( fp )) )
         {
            if( size > CHUNKSIZE )  size = CHUNKSIZE;
            if( -1 != fseek( fp, 0, 0 ) )    /* seek to start */
            {
               if( fread( buf, 1, size, fp ) == (unsigned int)size )
               {
                  /* print this out as 8 chars by 16 (or so) lines, first hex,
                     then decimal, then string */
                  while( c < size )
                  {
                     /* print out line as hex */
                     printf("%3d: %02x%02x %02x%02x %02x%02x %02x%02x ", c,buf[c],buf[c+1],buf[c+2],buf[c+3],buf[c+4],buf[c+5],buf[c+6],buf[c+7] );

                     /* print out line as decimal */
                     printf("   %03d%03d %03d%03d %03d%03d %03d%03d ", buf[c],buf[c+1],buf[c+2],buf[c+3],buf[c+4],buf[c+5],buf[c+6],buf[c+7] );

                     /* print out line as string. check the chars and if not
                        printable, replace with periods */
                     for( x=0; x<8; x++ )
                     {
                        if( !isprint( buf[c+x] ) )
                           buf[c+x] = '.';
                     }
                     printf("   %c%c%c%c%c%c%c%c\n",buf[c],buf[c+1],buf[c+2], buf[c+3],buf[c+4],buf[c+5],buf[c+6], buf[c+7] );

                     c+=8;
                  }
               }
               else
                  my_exit( fp, 6, argv[0] );
            }
            else
               my_exit( fp, 5, argv[0] );
         }
         else
            my_exit( fp, 4, argv[0] );
      }
      else
         my_exit( fp, 3, argv[0] );
   }
   else
      my_exit( fp, 2, argv[1] );

   my_exit( fp, 0, argv[1] );
}
```
