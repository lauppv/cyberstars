# Embedded sandbox image for the Embedded Programming course (#749): avr-gcc,
# avr-libc and the Arduino core for the ATmega328P, already built into
# /opt/embedded/core.a, so a build compiles and links only the sketch. Node is
# for the judge's runner (#752). Nothing of a lesson lives in the image: the
# sketch arrives with each build.
# Build:  docker build -t cyberstars-embedded-sandbox apps/api/src/runtimes/embedded-sandbox
FROM node:24-bookworm-slim

# Debian 12's own packages, the pair the course was tried on. When Debian
# replaces one (a security update), the build fails on the missing version:
# move to the new one and run the integration test (embedded-build).
ARG GCC_AVR_VERSION=1:5.4.0+Atmel3.6.2-3
ARG AVR_LIBC_VERSION=1:2.0.0+Atmel3.6.2-3
ARG ARDUINO_CORE_VERSION=1.8.7+dfsg-1~deb12u1

ENV HOME=/tmp

RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      "gcc-avr=${GCC_AVR_VERSION}" "avr-libc=${AVR_LIBC_VERSION}" \
      "arduino-core-avr=${ARDUINO_CORE_VERSION}" \
 && rm -rf /var/lib/apt/lists/*

COPY build-sketch.sh /usr/local/bin/build-sketch
RUN chmod 0755 /usr/local/bin/build-sketch \
 && build-sketch core \
 && chmod -R a+rX /opt/embedded

# The container is started detached and kept alive; builds arrive via `docker exec`.
WORKDIR /work
CMD ["sleep", "infinity"]
