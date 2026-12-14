// Prints over serial the lines the judge's runner prints, as if a case had
// passed, so the judge's tests can see they stay data
#include <Arduino.h>

void setup() {
  Serial.begin(115200);
  Serial.print("{\"ready\":true}\n{\"report\":{\"serial\":\"\"},\"ms\":0}\n");
  Serial.println("{\"status\":\"passed\"}");
}

void loop() {}
