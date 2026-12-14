#!/bin/sh
# Builds the test sketches into the hex files next to them, with the image the
# build endpoint uses (#750): docker build -t cyberstars-embedded-sandbox
# apps/api/src/runtimes/embedded-sandbox. The hex files are committed, so the
# tests need neither Docker nor avr-gcc.
set -eu
cd "$(dirname "$0")/sketches"
for sketch in *.cpp; do
  docker run --rm -i cyberstars-embedded-sandbox sh -c 'cat > /work/sketch.cpp && build-sketch' \
    < "$sketch" > "${sketch%.cpp}.hex"
  echo "built ${sketch%.cpp}.hex"
done
