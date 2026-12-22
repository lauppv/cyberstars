# Bits & Pieces: digitalRead()

## 24.1 Introduction

The discussion that follows deals strictly with two-state high/low logic level sensing. For continuously variable analog signals see the Bits & Pieces entry covering `analogRead()`. Through the `pinMode()` function, or by directly accessing the appropriate data direction register bits (`DDRx`), the general purpose IO connections can be configured to read the state of external switches or logic levels. With the Arduino Uno, 5 volts represents a logic high while 0 volts represents a logic low. An added capacity of the ATmega 328P on the Uno is the ability to include an optional internal pull-up resistor at the input pin. This allows connection of a simple passive short-to-ground switch (i.e. the input pin floats high when the switch is open and goes low when the switch is engaged).

To read individual pin inputs the Arduino system offers the `digitalRead()` function. Multiple pins can be read simultaneously by directly accessing the appropriate register, which we will examine afterward. Below is a copy of the online documentation for the `digitalRead()` function:

> **digitalRead()**[^1]
>
> **Description**
>
> Reads the value from a specified digital pin, either [HIGH](http://arduino.cc/en/Reference/Constants) or [LOW](http://arduino.cc/en/Reference/Constants).
>
> **Syntax**
>
> digitalRead( pin )
>
> **Parameters**
>
> pin: the number of the digital pin you want to read (*int*)
>
> **Returns**
>
> [HIGH](http://arduino.cc/en/Reference/Constants) or [LOW](http://arduino.cc/en/Reference/Constants)
>
> **Example**
>
> ```c
> int ledPin = 13; // LED connected to digital pin 13
> int inPin = 7;   // pushbutton connected to digital pin 7
> int val = 0;     // variable to store the read value
>
> void setup()
> {
>   pinMode(ledPin, OUTPUT);    // sets the digital pin 13 as output
>   pinMode(inPin, INPUT);      // sets the digital pin 7 as input
> }
> void loop()
> {
>   val = digitalRead(inPin);   // read the input pin
>   digitalWrite(ledPin, val);  // sets the LED to the button's value
> }
> ```
>
> Sets pin 13 to the same value as the pin 7, which is an input.
>
> **Note**
>
> If the pin isn't connected to anything, digitalRead() can return either HIGH or LOW (and this can change randomly).
>
> The analog input pins can be used as digital pins, referred to as A0, A1, etc.
>
> **See also**
>
> - [pinMode](http://arduino.cc/en/Reference/PinMode)()
> - [digitalWrite](http://arduino.cc/en/Reference/DigitalWrite)()
> - [Tutorial: Digital Pins](http://arduino.cc/en/Tutorial/DigitalPins)

*Figure 24.1, digitalRead docs*

A slightly cleaned-up version of the source code follows (found in the file wiring_digital.c):

```c
int digitalRead( uint8_t pin )
{
	uint8_t timer, bit, port;

	timer = digitalPinToTimer( pin );
	bit =   digitalPinToBitMask( pin );
	port =  digitalPinToPort( pin );

	if (port == NOT_A_PIN)			return LOW;

	if (timer != NOT_ON_TIMER)		turnOffPWM(timer);

	if (*portInputRegister(port) & bit) return HIGH;

	return LOW;
}

static void turnOffPWM( uint8_t timer )
{
	switch ( timer )
	{
		case TIMER0A:   cbi( TCCR0A, COM0A1 );    break;
		case TIMER0B:   cbi( TCCR0A, COM0B1 );    break;

		// and so forth for all available timers, not shown
	}
}
```

*Figure 24.2, digitalRead code*

The first three lines convert the Arduino pin designator to the appropriate ATmega 328P port, bit number and timer. If the port is invalid, the function exits.

```c
	timer = digitalPinToTimer( pin );
	bit =   digitalPinToBitMask( pin );
	port =  digitalPinToPort( pin );

	if (port == NOT_A_PIN)			return LOW;
```

The timer is important because the Arduino system preconfigures the Uno’s three on-board timers for use with the `analogWrite()` function through a pulse width modulation scheme. This affects six of the possible pins. For proper operation of the digital read, these timers need to be turned off. We saw this same bit of code inside the `digitalWrite()` function.

```c
	if (timer != NOT_ON_TIMER)		turnOffPWM(timer);
```

At this point the contents of the input register are read (the direct name of the input register is `PINx`) and then ANDed with the requested bit. This removes all of the other bits so we can return either a simple high or low.

```c
	if (*portInputRegister(port) & bit) return HIGH;

	return LOW;
```

The function used to turn off the pulse width modulation timers is little more than a `switch/case` statement. If the specified Arduino pin is hooked up to a timer internally, that timer is found in the switch statement and a `cbi()` call is executed on the appropriate timer-counter control register. The `cbi()` function translates to a single assembly language instruction to clear the specified bit in the control register, thus turning off that timer.

```c
static void turnOffPWM( uint8_t timer )
{
	switch (timer)
	{
		case TIMER0A:	cbi(TCCR0A, COM0A1);    break;
		case TIMER0B:	cbi(TCCR0A, COM0B1);    break;
		case TIMER1A:	cbi(TCCR1A, COM1A1);    break;
		case TIMER1B:	cbi(TCCR1A, COM1B1);    break;
		case TIMER2A:	cbi(TCCR2A, COM2A1);    break;
		case TIMER2B:	cbi(TCCR2A, COM2B1);    break;
	}
}
```

In some applications, several bits need to be read at once, for example when reading parallel data. This can be performed through a direct access of the appropriate `PINx` register. `PINx` is rather like the fraternal twin of the `PORTx` register. While `PORTx` is used to write digital data to an external connection, `PINx` is where you read digital data from an external connection. Just as there are four output port registers, A through D, there are four input pin registers, A through D. Not all microcontrollers are configured this way. Some of them use the same register for both reading and writing (the function being controlled by the associated data direction register).

Here is how to directly access a single bit on a non-timer connected pin. First, clear the desired data direction register bit to activate input mode. Second, if desired, set the same bit in the associated port register to enable the optional pull-up resistor. If you don’t want the pull-up, leave that bit clear. Finally, read the desired bit in the pin register and AND it with the bit mask to remove the other bits. For example, to read bit 4 (0x10 or 00010000 in binary) on port B:

```c
DDRB &= (~0x10);		// activate input mode
PORTB |= 0x10;		// enable pull-up or use the bitSet macro
				// bitSet( PORTB, 4 );
value = PINB & 0x10;	// retrieve data
```

It is only minor work to alter this for multiple bits. To read both bits 0 and 4 but without the pull-up resistors (bit pattern 00010001 or 0x11):

```c
DDRB &= (~0x11);		// activate input mode
PORTB &= (~0x11);		// disable pull-up
value = PINB & 0x11;	// retrieve data bits
```

or if you want the bits separately:

```c
value0 = PINB & 0x01;	// retrieve data bit 0
value4 = PINB & 0x10;	// retrieve data bit 4
```

## 24.2 A Practical Example: Round-Robin Switch

Let’s take a look at how we might implement a *round-robin* switch. A round-robin switch works in a circular manner; stepping through a sequence of settings and returning back to the start once the sequence is completed. For our example, we shall consider a single momentary contact pushbutton that cycles through a series of fan speeds: off, low, medium and high. The system will start in the off state and each successive press of the button will advance the state from low through high. Once high is reached, a further press will cycle the state back to off and the process continues in like manner. Each speed setting will be indicated via its own LED and only one LED will be on at any given time. To keep the code clean, will only examine the pushbutton and LED portion of the code and not consider how we might control the speed of a fan. Further, we shall assume that an appropriate hardware debounce circuit is incorporated with the pushbutton (e.g., a 74HC14 Schmitt with RC network) and that depressing the button will produce a logical high at our Arduino input pin. Also, the LED drivers are assumed to be active high (i.e., a high on an output pin of the Arduino will light an LED).

The first thing to remember is that a typical microcontroller is capable of checking the state of an input pin in a fraction of a microsecond. Consequently, we cannot simply check the pin to see if it is a logical high, and if so, cycle through to the next fan speed. In the fraction of a second it would take for a human to press and release the button, the microcontroller could loop through the pin checking code thousands of times, cycling the fan speed for each loop’s check. The final fan speed would be anyone’s guess. Instead, we need to look for the low to high transition as this happens only once with each button press. Indeed, this also points up the need for switch debouncing. Without it, a single press could result in over a dozen low to high edges due to switch contact chatter resulting in a random fan setting. One way to perform the positive going edge detection is to use two variables, one for the current state of the switch and a second for the prior state of the switch (i.e., the state that was measured immediately prior to the current state). If the current state is high (on or pressed) and the prior state is low (off or not pressed) then we know we have detected a positive going edge and we can perform our processing. Note that on the next iteration of the loop, the current state will be high but the prior state will now also be high (i.e., the former current state from the prior loop iteration) and thus no processing is performed. At this point it would not matter how long the user kept their finger on the button as all current and prior states will be high. When the user finally releases the button the current state will be low with a prior state of high. This is the negative going edge and, again, we have no need to process it. The next loop iteration will produce current and prior states of low with no need to process. Eventually, when the user presses the button again we’ll see a current state of high with a prior state of low and we’ll process this edge.

We’ll need three variables for the states, namely the current and prior pushbutton states and another for the LEDs (which indicate fan speed). The pushbuttons can be thought of as Boolean variables (0/1) while the LED variable will range from 0 through 3, 0 being “off” and 3 being “high”. For simplicity, we’ll use globals for these, `unsigned char`s will do nicely. The four LEDs will be positioned off of Arduino Uno pins 8 through 11 (PORTB.0:3) and the pushbutton will be connected to pin 12 (PORTB.4). The `setup()` function will have to set the proper directions for these port bits. This would require five separate calls to `pinMode()` but only two simple operations if we operate directly. Here is the beginning portion:

```c
// declare the state variables and initialize at 0 for “off”
unsigned char currentstate=0;
unsigned char priorstate=0;
unsigned char ledstate=0;

// define some values for the LED/fan state. These are conveniently
// chosen to be the FAN/LED bit positions in PORTB
#define FAN_OFF	0
#define FAN_LO	1
#define FAN_MED	2
#define FAN_HIGH	3

// declare bit masks for the four LED bits and pushbutton
#define LED_OFF  0x01
#define LED_LOW  0x02
#define LED_MED  0x04
#define LED_HIGH 0x08
#define PBUTTON  0x10

// the LED_XXX masks could also be defined like so:
// #define LED_OFF (1<<FAN_OFF)

// a convenience
#define LED_ALL  (LED_OFF|LED_LOW|LED_MED|LED_HIGH)


setup()
{
	// set for output
	DDRB |= LED_ALL;
	// set for input
	DDRB &= ~PBUTTON;

	// light up the “off” LED
	PORTB |= LED_OFF;
	// by default, outputs are 0 but if for some reason the other
	// LEDs could be on, be sure to set them to off before continuing
	// PORTB &= ~(LED_LOW|LED_MED|LED_HIGH);
}
```

The looping code needs to check for the proper current state/prior state pair. If it is not found, there is nothing to do. If it is found, we need to turn off the existing LED and then check the current LED/fan state, increment to the next state and light that LED. There are a couple ways to do this. The first is perhaps an obvious solution using a switch/case construct. The second method is a bit more compact (pun intended).

```c
loop()
{
	// get current button state
	currentstate = PINB & PBUTTON;

	// do we have a positive going edge?
	if( currentstate && !priorstate )
	{
		switch( ledstate )
		{
			case FAN_OFF:
				PORTB &= ~LED_OFF;  // turn off old LED
				PORTB |= LED_LOW;	  // turn on new LED
				ledstate = FAN_LOW; // increment speed
				break;

			case FAN_LOW:
				PORTB &= ~LED_LOW;
				PORTB |= LED_MED;
				ledstate = FAN_MED;
				break;

			case FAN_MED:
				PORTB &= ~LED_MED;
				PORTB |= LED_HIGH;
				ledstate = FAN_HIGH;
				break;

			case FAN_HIGH:
				PORTB &= ~LED_HIGH;
				PORTB |= LED_OFF;
				ledstate = FAN_OFF;
				break;
		}
	}

	// update state for next loop iteration
	priorstate = currentstate;
}
```

The alternate version can be found on the next page. Note the code savings. Instead of checking for each fan state, we turn off all LEDs and increment the fan state. If the state would increment past the maximum then we make sure to set it to the off state. This new state tells us which LED to light. This version works with little code because of the way in which we chose our bit positions. This is not always possible (or even desirable) but can be a handy technique from time to time.

```c
loop()
{
	// get current button state
	currentstate = PINB & PBUTTON;

	// do we have a positive going edge?
	if( currentstate && !priorstate )
	{
		// increment to new state
		if( ledstate < FAN_HIGH )
			ledstate++;
		else
			ledstate = FAN_OFF;

		// lazy: turn off all LEDs
		PORTB &= ~LED_ALL;
		// turn on new LED
		PORTB |= (1<<ledstate);
	}

	// update state for next loop iteration
	priorstate = currentstate;
}
```

## 24.3 Exercise

In closing, here’s an interesting question. If the round-robin switch had numerous states, say a dozen or so, a single increment button might prove a little frustrating to the user. For example, if they accidentally go past the desired setting then they’re forced to go all the way around again to effectively “back up”. To alleviate this we could add a decrement pushbutton alongside our existing increment pushbutton. How would the code example presented above need to be altered to respond to a two button configuration? If at first this appears to be too daunting of a challenge, then break it into two parts. Initially, consider how the preceding code would need to be altered in order to change the operation of the fan speed increment button into a fan speed decrement button. That is, instead of button pushes producing the sequence *off-low-med-high-off* etc., implement the button to produce *off-high-med-low-off* etc. Once this is completed, determine how to combine this new implementation with the existing example code.

![xkcd comic. One person asks: "Hey, can you do me a favor?" The other answers "Commented!" and holds up a hand like two slashes. The first one says "Huh?" and then, now green like a comment in code: "Wait, what does that gesture even mean?"](pictures/xkcd-156-commented.png)

[http://xkcd.com/156/](http://xkcd.com/156/)

[^1]: [http://arduino.cc/en/Reference/DigitalRead](http://arduino.cc/en/Reference/DigitalRead)
