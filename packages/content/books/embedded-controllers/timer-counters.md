# Bits & Pieces: Timer/Counters

## 28.1 Introduction

Virtually all microcontrollers contain one or more hardware timer/counter function blocks. These can be used for a variety of functions including generating time delays, counting input events, generating simple pulse or PWM waveforms, and triggering software interrupts. In general, there are multiple ways to configure these blocks. Often, they are set up as simple up counters that are clocked by the system clock. In some instances they may be run asynchronously from an external clock source.

The ATmega 328P contains three of these blocks: two eight bit units named TC0 and TC2 (Timer Counter 0 and 2), and one 16 bit unit, TC1. A functional block diagram of an eight bit unit is shown in Figure 28.1. The 16 bit unit is similar but offers extended abilities.

![Block diagram of an 8-bit timer/counter: the control logic and clock select, the TCNTn counter compared with the OCRnA and OCRnB registers, and the waveform generators that drive the OCnA and OCnB pins](pictures/figure-28-1.png "Figure 28.1, timer/counter functional block diagram (eight bit)")

First, there are a couple of registers used to program the operation of the block. These are `TCCRnA` and `TCCRnB` (Timer Counter Control Registers A and B) where *n* is the timer/counter number (0, 1 or 2 here, although other microcontrollers in the series may have more). These bits are usually “set and forget”, that is, they are set/cleared for a given use and not touched again unless the unit needs to be reprogrammed for a different use. More detail on these will be presented momentarily. There are also two registers that are used with software interrupts, `TIFRn` and `TIMSKn` (Timer Interrupt Flag Register and Timer Interrupt MaSK register) that aren’t shown here. We will examine these in the section on software interrupts. The other key registers are `TCNTx` (Timer CouNT) along with `OCRnA` and `OCRnB` (Output Compare Registers A and B).

In its most basic operation the unit increments the `TCNTn` register with each tick of the system clock. Eventually, this register will reach its maximum value and overflow, resulting in zero, effectively resetting the register and the count continues up from there. This maximum value is 255 for an eight bit unit (i.e., 11111111 binary) and 65535 for a 16 bit unit. Optionally, the unit may be programmed to inspect the values contained in the `OCRn` registers and compare them to the current contents of `TCNTn` to see if they match. Both the overflow and the compare match can be used trigger some action, e.g., a waveform level change or software interrupt. The compare match section feeds a pulse waveform generator that in turn feeds an output pin. This section is shown in Figure 28.2.

![Circuit of the compare match output: the waveform generator and the OCnx, PORT and DDR flip-flops, with a multiplexer choosing between the first two for the OCnx pin and DDR turning on the buffer in front of it](pictures/figure-28-2.png "Figure 28.2, timer/counter compare match output circuitry")

The box marked “OCnx Pin” is a physical pin on the microcontroller. As it would be impractical to have single purpose pins for every function in the microcontroller, the waveform function is mapped onto the general purpose IO pins. Compare this section to the GPIO block diagram discussed in chapter 19. Note the `PORT` and `DDR` flip-flops in particular. The waveform generator feeds a flip flop which then feeds a multiplexer along with the `PORT` flip flop. This signal is then fed to a tri-state buffer controlled by the `DDR` which leads to the physical output pin. As there are three timer/counters and each has two compare match registers, there are a total of six physical output pins available for waveform generation. The mapping assignments are shown in Figure 28.3.

| OCnx | PORT.bit | Arduino Pin |
| --- | --- | --- |
| OC0A | D.6 | 6 |
| OC0B | D.5 | 5 |
| OC1A | B.1 | 9 |
| OC1B | B.2 | 10 |
| OC2A | B.3 | 11 |
| OC2B | D.3 | 3 |

*Figure 28.3, waveform pin assignments*

The following discussion will focus on timer/counter number two. This is because timer/counter units zero and one are already used for common Arduino system calls such as `delay()`. Reprogramming the timer/counters could alter the operation of those functions and procedures. Timer/counter number two is a little safer to experiment with in that regard although be aware that all three units are used to cover the six PWM capable output pins on the Uno (i.e., via `analogWrite()`).

The two control registers (`TCCRnA/B`) indicate the mode of operation. The registers are shown in Figures 28.4 and 28.5 for unit number two. The control registers for the other timer/counter units are similar and details may be found in the Appendix.

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Function | COM2A1 | COM2A0 | COM2B1 | COM2B0 | - | - | WGM21 | WGM20 |

*Figure 28.4, TCCR2A register (Atmel 2014)*

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Function | FOC2A | FOC2B | - | - | WGM22 | CS22 | CS21 | CS20 |

*Figure 28.5, TCCR2B register (Atmel 2014)*

The first items of interest are the `CS` bits. These are the Clock preScale bits and they allow for longer timer periods by dividing down the system clock before it feeds the counter. For example, if the controller is running at 16 MHz then each clock tick represents 1/16 MHz or 62.5 nanoseconds. Counting up from 0 to 255 would yield a maximum delay of only 62.5 nanoseconds times 256, or 16 microseconds. If the prescaler is set to eight, each tick is stretched by a factor of eight yielding a maximum delay of 128 microseconds in this example. The prescaler settings for TC2 are shown in Figure 28.6.

| CS22 | CS21 | CS20 | Divide By |
| --- | --- | --- | --- |
| 0 | 0 | 0 | TC Stopped |
| 0 | 0 | 1 | 1 (no prescale) |
| 0 | 1 | 0 | 8 |
| 0 | 1 | 1 | 32 |
| 1 | 0 | 0 | 64 |
| 1 | 0 | 1 | 128 |
| 1 | 1 | 0 | 256 |
| 1 | 1 | 1 | 1024 |

*Figure 28.6, prescaler settings for TC2*

Turning to the Waveform Generation Mode (`WGM`) bits, there are normal mode, a compare mode (`CTC` or Clear Timer on Compare) and two forms of pulse width modulation. We will examine Normal and Fast PWM modes here and CTC mode in the chapter covering interrupts. Note that the `WGM` bits are spread across both control registers rather than residing in a single register. The `WGM` bits are detailed in Figure 28.7.

| WGM22 | WGM21 | WGM20 | Mode |
| --- | --- | --- | --- |
| 0 | 0 | 0 | Normal |
| 0 | 0 | 1 | Phase Correct PWM, Top=0xff |
| 0 | 1 | 0 | CTC |
| 0 | 1 | 1 | Fast PWM, Top=0xff |
| 1 | 0 | 0 | Reserved |
| 1 | 0 | 1 | Phase Correct PWM, Top=OCRA |
| 1 | 1 | 0 | Reserved |
| 1 | 1 | 1 | Fast PWM, Top=OCRA |

*Figure 28.7, waveform generation mode bits for TC2*

Finally let’s consider the Compare Output Mode (`COM`) bits found in `TCCR2A`. There are two bits for `OC2A` and two for `OC2B`, and although the settings are similar they are not identical (for details, see the Atmel documentation). The settings for `OC2A` are found in Figures 28.8 through 28.10 for three waveform generation modes and describe how the output pin signal responds. Note that in all three of these modes if both `COM` bits are clear then the output pin, `OC2A`, is disconnected from the timer/counter and operates in ordinary IO form. With other settings of the `COM` bits, `OC2A` is controlled by the waveform generator. It is important to note that the associated `DDR` must still be set for output mode in order for the waveform to reach the output pin. Examine the block diagram of Figure 28.2 for verification.

| COM2A1 | COM2A0 | Description |
| --- | --- | --- |
| 0 | 0 | Normal, OC2A disconnected |
| 0 | 1 | Toggle OC2A on Compare Match |
| 1 | 0 | Clear OC2A on Compare Match |
| 1 | 1 | Set OC2A on Compare Match |

*Figure 28.8, non-PWM, Compare Output Mode for TC2*

| COM2A1 | COM2A0 | Description |
| --- | --- | --- |
| 0 | 0 | Normal, OC2A disconnected |
| 0 | 1 | WGM22=0: Normal, OC2A disconnected<br>WGM22=1: Toggle OC2A on Compare Match<br>(Reserved operation for OC2B) |
| 1 | 0 | Clear OC2A on Compare Match, Set OC2A on 0x00<br>(non-inverting mode) |
| 1 | 1 | Set OC2A on Compare Match, Clear OC2A on 0x00<br>(inverting mode) |

*Figure 28.9, Fast PWM, Compare Output Mode for TC2*

| COM2A1 | COM2A0 | Description |
| --- | --- | --- |
| 0 | 0 | Normal, OC2A disconnected |
| 0 | 1 | WGM22=0: Normal, OC2A disconnected<br>WGM22=1: Toggle OC2A on Compare Match<br>(Reserved operation for OC2B) |
| 1 | 0 | Clear OC2A on Compare Match when up-counting, Set when down-counting |
| 1 | 1 | Set OC2A on Compare Match when up-counting, Set when down-counting |

*Figure 28.10, Phase Correct PWM, Compare Output Mode for TC2*

## 28.2 Normal Mode

Normal mode (`WGM22:0` are clear) is the simplest mode of operation. The TC simply counts up until it overflows and wraps around back to zero. On overflow, the `TOV2` flag (Timer OVerflow) is set in the `TIFR2` flag register. More precisely, this bit will be set in the same clock cycle as when the timer/counter register `TCNT2` becomes zero. There are no access restrictions on `TCNT2`. Your code may overwrite the contents of this register at any time in order to alter the counting behavior.

A short code example follows. The program uses TC2 to create a time delay similar to the `delay()` function. This delay is then used to blink an LED connected to `PORTB.0`.

```c
/* Simple LED blinker using TC2 to create a time delay
   Active high LED connected to PORTB.0 */

#define LEDMASK 0x01
#define COUNTOFFSET 15

void setup()
{
  DDRB |= LEDMASK;

  TCCR2A=0;    // normal mode
  TCCR2B=0x07; // 1024x prescale
}

void mydelay(int x)
{
  while(x)
  {
    TCNT2=COUNTOFFSET;  //count up from here to 255 then overflow
    TIFR2=1<<TOV2;      // clear flag, bit is set on overflow
    while( !(TIFR2&(1<<TOV2)) ); // wait for overflow bit
    x--;
  }
}

void loop()
{
  PORTB |= LEDMASK;
  mydelay(120);
  PORTB &= ~LEDMASK;
  mydelay(30);
}
```

The `setup()` function sets the direction for the LED driver pin to output, places TC2 into normal mode and sets the clock prescaler to 1024. This means that each count will occur at a rate just slower than 16 kHz given the 16 MHz clock of the Uno. The `mydelay()` function initializes the counter’s main register at a predefined value (`COUNTOFFSET`). It will count from there to 255 after which point it will overflow and set the `TOV2` flag. We ensure that this bit is clear before continuing using the seemingly backward command `TIFR2=1<<TOV2;` It first appears that this command should set the flag bit but it does indeed clear it (as verified in the Atmel documentation). At this point we busy-wait on this bit waiting for it to be set. In this example it will take 241 counts to overflow or about 15 milliseconds. This process is then iterated `x` times to achieve a longer and variable delay. Note that larger values of `COUNTOFFSET` will yield shorter blink times.

## 28.3 Fast PWM Mode

This is the “fast” pulse width modulation mode that can drive an output pin directly. Fast PWM is faster than phase correct PWM because fast PWM performs a single slope (i.e., up only) count. Phase correct PWM uses an up-then-down dual slope counting technique. We will not examine phase correct PWM here.

To use fast PWM mode to drive an output pin, first remember to set the corresponding `DDR` bit to output mode (see Figure 28.3). Following this, the `WGM` and `COM` bits need to be set according to Figures 28.7 and 28.9 as well as the desired prescaler CS bits from Figure 28.6. Finally a value for the output compare registers (`OCR2A` and `OCR2B`) needs to be set. The value of the `OCR2x` registers will determine the duty cycles of the resulting pulse waveform. Basically, `TCNT2` will count up in the normal fashion, overflowing and recycling as usual. When the contents of `TCNT2` match those of an associated output compare register, then the corresponding output pin will change to the appropriate state. The duty cycle is defined by the total count range (256) and the compare register value plus one. An example is seen below.

```c
/* Waveform at external pins OC2A and OC2B (PORTB.3/PORTD.3)
   Fast PWM mode, non-inverting */

void setup()
{
  // enable output drivers for OC2A/B!
  DDRB |= 0x08;
  DDRD |= 0x08;

  // the following is done in two steps for clarity
  TCCR2A = (1<<WGM21) | (1<<WGM20);     // specify fast PWM
  TCCR2A|= ((1<<COM2A1) | (1<<COM2B1)); // add in non-inverting output

  TCCR2B = (1<<CS22);                   // prescale by 64x

  OCR2A = 128; // set duty cycles (0 through 255)
  OCR2B = 100;
}

void loop()
{
   // nothing to do here!
}
```

An interesting new twist here is that there is nothing in the main `loop()` function! Once the timer/counter is set up it runs without further attention, truly “set and forget” operation. In this case, the output frequency will be the main clock of 16 MHz divided by the 64x prescaler and then divided by the total count of 256. This yields approximately 977 Hz. The duty cycle for output A is (128+1)/256 or about 50.4%. For output B the result is (100+1)/256 or approximately 39.5%.

The preceding code was downloaded to an Arduino Uno and an oscilloscope was attached to the two output pins. The resulting waveforms are shown in Figure 28.11. Note the relative accuracy of the timing computations compared to those measured by the oscilloscope.

It is worthwhile to note that the values of the output compare registers could be changed programmatically, for example via a potentiometer connected to an analog input pin. This would effectively recreate an alternate form of the `analogWrite()` function.

![Oscilloscope screen with two square waves of about 977 Hz, the red one with a duty cycle of 50% and the blue one of 39%](pictures/figure-28-11.png "Figure 28.11, Fast PWM output waveforms")
