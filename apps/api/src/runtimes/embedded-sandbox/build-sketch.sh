#!/bin/sh
# Builds a sketch for the ATmega328P of an Arduino Uno, the board the Embedded
# Programming course's rover carries. Two uses, both with the same flags:
#   build-sketch.sh core   at image build: the Arduino core and its bundled
#                          libraries into /opt/embedded/core.a, once
#   build-sketch.sh        per build: /work/sketch.cpp into a hex file on
#                          stdout, the compiler's messages on stderr
# Exit status: 0 built, 1 the compiler or the linker said no, 2 too big for
# the chip (stderr then holds "SIZE <flash> <ram>").
set -eu

AVR=/usr/share/arduino/hardware/arduino/avr
LIBS="Wire SPI SoftwareSerial EEPROM"
INCLUDES="-I$AVR/cores/arduino -I$AVR/variants/standard"
for lib in $LIBS; do INCLUDES="$INCLUDES -I$AVR/libraries/$lib/src"; done
# DECIMAL_DIG: the core's WString.cpp needs it, and avr-gcc 5.4 only knows
# the builtin's name
FLAGS="-Os -mmcu=atmega328p -DF_CPU=16000000L -DARDUINO=10807 -DARDUINO_AVR_UNO \
-DARDUINO_ARCH_AVR -DDECIMAL_DIG=__DECIMAL_DIG__ -ffunction-sections -fdata-sections $INCLUDES"
CXXFLAGS="$FLAGS -std=gnu++11 -fno-exceptions -fno-threadsafe-statics -fpermissive"
# What an Uno's bootloader leaves for a program, and the chip's memory
FLASH_MAX=32256
RAM_MAX=2048

if [ "${1:-}" = core ]; then
  out=/opt/embedded/core
  mkdir -p "$out"
  for dir in "$AVR/cores/arduino" $(for lib in $LIBS; do echo "$AVR/libraries/$lib/src" "$AVR/libraries/$lib/src/utility"; done); do
    [ -d "$dir" ] || continue
    for f in "$dir"/*.c; do [ -e "$f" ] && avr-gcc $FLAGS -w -std=gnu11 -c "$f" -o "$out/$(basename "$f").o"; done
    for f in "$dir"/*.cpp; do [ -e "$f" ] && avr-g++ $CXXFLAGS -w -c "$f" -o "$out/$(basename "$f").o"; done
    for f in "$dir"/*.S; do [ -e "$f" ] && avr-gcc $FLAGS -x assembler-with-cpp -c "$f" -o "$out/$(basename "$f").o"; done
  done
  avr-ar rcs /opt/embedded/core.a "$out"/*.o
  rm -rf "$out"
  exit 0
fi

cd /work
# No caret lines: they would quote the source a message points at, which for
# an #include of another file is that file. No warnings, and no more errors
# than the student is shown (MAX_ERRORS in embedded-build.ts): a sketch with a
# mistake on every line would otherwise write megabytes, past what the API
# reads of a build's messages
avr-g++ $CXXFLAGS -w -fmax-errors=20 -fno-diagnostics-show-caret -fdiagnostics-color=never \
  -c sketch.cpp -o sketch.o || exit 1
avr-gcc -Os -mmcu=atmega328p -Wl,--gc-sections sketch.o /opt/embedded/core.a -lm \
  -o sketch.elf || exit 1
# Berkeley columns: text data bss. Flash holds the code and the data's first
# values, memory the data and the bss
set -- $(avr-size --format=berkeley sketch.elf | tail -n 1)
flash=$(($1 + $2))
ram=$(($2 + $3))
if [ "$flash" -gt "$FLASH_MAX" ] || [ "$ram" -gt "$RAM_MAX" ]; then
  echo "SIZE $flash $ram" >&2
  exit 2
fi
avr-objcopy -O ihex -R .eeprom sketch.elf /dev/stdout
