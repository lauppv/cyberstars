```cpp
#define LED_BIT 5

void setup() {
  DDRB |= (1 << LED_BIT);
}

void loop() {
  PORTB |= (1 << LED_BIT);
  PORTB &= ~(1 << LED_BIT);
  delayMicroseconds(100);
}
```
