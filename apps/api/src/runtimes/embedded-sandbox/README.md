# Embedded sandbox

The image the Embedded Programming course (#749) builds a student's sketch in:
`build-sketch.sh` compiles it for the ATmega328P of an Arduino Uno and prints
the hex file the browser's emulator runs. See the Dockerfile for how to build
it (489 MB) and `apps/api/src/services/embedded-build.ts` for how the API uses it.

## What it ships, and under which licence

Nothing of these is in the repository: the image installs Debian 12's packages.

| Package (Debian 12)                                     | Version                    | Licence                                                  |
| ------------------------------------------------------- | -------------------------- | -------------------------------------------------------- |
| `node:24-bookworm-slim` (Node.js)                       | 24                         | MIT                                                      |
| `gcc-avr` (GCC for AVR)                                 | 1:5.4.0+Atmel3.6.2-3       | GPL-3.0-or-later, with the GCC Runtime Library Exception |
| `binutils-avr` (assembler, linker)                      | 2.26.20160125+Atmel3.6.2-4 | GPL-3.0-or-later                                         |
| `avr-libc` (the C library)                              | 1:2.0.0+Atmel3.6.2-3       | Modified BSD                                             |
| `arduino-core-avr` (the Arduino core and its libraries) | 1.8.7+dfsg-1~deb12u1       | LGPL-2.1-or-later                                        |

The compiler only builds the sketch; what ends up in a student's hex file is
their own code, avr-libc's and the Arduino core's. The core is LGPL: the hex
goes only to the student who wrote the sketch, and the core's source is the
Debian package's (`apt-get source arduino-core-avr`) or
[ArduinoCore-avr](https://github.com/arduino/ArduinoCore-avr), from which a
student can rebuild it with their own sketch.
