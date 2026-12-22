# Bits & Pieces: Analog Input Circuitry

## 25.1 Introduction

As useful as digital input/output ports are, there is also a need for continuously variable or analog ports. Controllers are, of course, inherently digital devices but that doesn’t mean that analog signals are out of bounds. There is considerable variation in what is available on any given microcontroller, though. On some units, analog to digital and digital to analog circuitry must be added to the controller system as peripheral devices. This is particularly true for less expensive controllers or for more specialized applications that require extreme performance (for example, a high definition digital audio recorder or playback device). Most general purpose controllers have an analog to digital converter (ADC) and some also include a digital to analog converter (DAC). The resolution and speed of these converters can vary quite a bit from controller to controller. In this chapter we shall focus on the ADC system found in the ATmega series. While our discussion will be quite specific, the concepts presented apply to many other controllers made by other manufacturers. Only the performance and operational details may differ.

A typical use of an ADC is to capture the value of an external sensor or user input device at a particular point in time. For instance, we may wish to measure the output voltage from a temperature or light sensor. Regarding a user interface device, one possibility is to measure the voltage developed across a potentiometer (the outer terminals connected to power and ground, the wiper attached to the analog input port). As the user rotates the pot, the voltage shifts. This voltage could represent all manner of variables from the loudness setting for music playback to the speed of a motor. These sorts of applications can be considered “snapshot” or single conversion uses. That is, we don’t spend all of our time continuously converting the port voltage to digital values the way we would with, say, a waveform capture device. In the case of something like a temperature sensor, we simply perform conversions as we need them. For user interface devices, as long as we can obtain values at a sufficiently fast rate, the control will appear continuous to the user. In some applications this may require no more than a dozen or so conversions per second. This is compared to tens of thousands of conversions per second for something like digitizing audio signals.

Of course, we may need to have several user interface devices. Consider something as common as a stereo receiver. Typically we would find knobs for volume, balance, bass, treble and so forth. It would be very impractical to have a single knob that controls everything and a series of buttons alongside it to indicate the current function of the knob. Alternately, in an industrial setting we might need to monitor temperatures at several locations along with other environmental parameters. While we could use one ADC for each of these, it makes far more sense to use a single ADC and multiplex it to several external pins. Think of these as multiple input channels. We select the channel (sensor) we want, make the measurement and continue on.

This is not to say that we only use this “snapshot” mode. There are other applications that require continuous monitoring of the external signal and other techniques of obtaining the measurement. Consequently, ADC systems can be configured for a single on-demand conversion as above, they can be free-running or the conversion can be triggered by some other event. Because of these demands, the circuitry and programming interface for analog inputs tends to be much more involved (and much more flexible) than we’ve seen for digital inputs. For example, ADC systems often have several registers and bits devoted to specifying parameters such as the sample acquisition mode, the conversion speed, data justification, pin muxing and so forth.

## 25.2 ATmega ADC system

A block diagram of the ATmega ADC system is found in Figure 25.1.

![Block diagram of the analog to digital converter: the input multiplexer with pins ADC0 to ADC7, the reference selection, the sample and hold comparator, the 10-bit DAC, the conversion logic, the prescaler and the ADC registers on the data bus](pictures/figure-25-1.jpg "Figure 25.1, ADC circuitry (Atmel 2014)")

The heart of the system is a single successive approximation DAC with 10 bit resolution. Maximum conversion speed at full resolution is about 15 k samples per second. Clearly this is insufficient for applications such as CD quality audio or video but is more than fast enough for most sensor and user interface monitoring. The converter performance specifications include 0.5 LSB integral non-linearity error and ±2 LSB absolute accuracy. An on-board reference is available although an external reference may also be used. The converter includes a sample-and-hold system to stabilize the measurement for rapidly changing input signals. There is an eight channel mux although only six of these channels are used on some packages (the package used on the standard configuration of the Arduino Uno board uses six). The input circuitry is optimized for sources that have an output impedance of 10 KΩ or less. It is also very important to recognize that the system is unipolar and will only respond to positive voltages. If the signal to be measured is bipolar, some manner of DC level shifting will be required.

There are several registers associated with the ADC system. These are shown in Figure 25.2.

| `Register` | `Bit 7` | `Bit 6` | `Bit 5` | `Bit 4` | `Bit 3` | `Bit 2` | `Bit 1` | `Bit 0` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ADCSRA` | `ADEN` | `ADSC` | `ADATE` | `ADIF` | `ADIE` | `ADPS2` | `ADPS1` | `ADPS0` |
| `ADCSRB` | `-` | `ACME` | `-` | `-` | `-` | `ADTS2` | `ADTS1` | `ADTS0` |
| `ADMUX` | `REFS1` | `REFS0` | `ADLAR` | `-` | `MUX3` | `MUX2` | `MUX1` | `MUX0` |
| `ADCH` | `ADC9/-` | `ADC8/-` | `ADC7/-` | `ADC6/-` | `ADC5/-` | `ADC4/-` | `ADC3/9` | `ADC2/8` |
| `ADCL` | `ADC1/7` | `ADC0/6` | `-/ADC5` | `-/ADC4` | `-/ADC3` | `-/ADC2` | `-/ADC1` | `-/ADC0` |

*Figure 26.2, ADC registers*

`ADCSRA` and `ADCSRB` are the Analog-Digital Control and Status Registers. Here are their bit descriptions:

- `ADEN`: ENable. Set to one to enable to Analog-Digital system.
- `ADSC` : Start Conversion. Set to one to start a conversion. When the conversion is complete, the hardware will reset this bit to zero. Writing zero to this bit will have no effect.
- `ADATE`: Auto Trigger Enable. Set to one for auto trigger mode. A rising edge on the selected trigger signal will start a conversion. The trigger source is selected via the `ADTS` bits in the `ADCSRB` register (below).
- `ADIF`: Interrupt Flag. This is used with interrupt mode. This bit is set when a conversion is complete and the data registers are updated. This bit is cleared by the hardware when executing the interrupt handler routine. Use with `ADIE`.
- `ADIE`: Interrupt Enabled. Set to one to enable the ADC conversion interrupt. Use with `ADIF`.
- `ADPS2-0`: Prescaler bits. These bits are used to divide down the system clock to the ADC clock. 000 and 001 yield division by two and increasing values double the clock divide with 111 yielding divide by 128.
- `ACME`: Analog Comparator Multiplexer Enabled. Setting these bits allows any of the eight multiplexed ADC pins to replace the negative input to the analog comparator.
- `ADTS2-0`: Trigger Source. If `ADATE` is set to one, these bits determine the trigger source. 000 is free running mode, 001 triggers from the analog comparator, 010 uses External Interrupt Request 0, and the remaining values set various timer/counter sources.

`ADMUX` is the Analog-Digital MUltipleXer selection register. It is also used for reference selection and data justification. The bit descriptions follow:

- `REFS1-0`: REFerence voltages. 00 yields the `AREF` pin, 01 yields `AVCC`, 11 yields internal 1.1 volt reference and 10 is reserved.
- `ADLAR`: Left Adjust Result. Setting this bit will left justify the output bits in the `ADCH/ADCL` registers. Setting to zero right justifies.
- `MUX3-0`: MUltipleXer. These bits select the input pin. 000 selects `ADC0`, 001 selects `ADC1` and so on to 1000 selecting `ADC8` (the temperature sensor). 1110 selects the 1.1 volt reference and 1111 selects ground. All other values are reserved.

Finally we have `ADCH` and `ADCL`, the ADC High and Low output registers. There are two registers because this is a 10 bit converter but the registers only hold eight bits each. There are two modes of operation in conjunction with the `ADLAR` bit in the `ADMUX` register. If `ADLAR` is set then the top eight bits will be placed into `ADCH` and the bottom two bits will be placed at the top of `ADCL`. If `ADLAR` is cleared then the bottom eight bits will be found in `ADCL` and the top two bits will be found at the bottom of `ADCH`. Just think of the two registers as a single 16 bit register with the bits pushed to the left or right as shown in Figure 26.3.

|  | `ADCH` |  |  |  |  |  |  |  | `ADCL` |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ADLAR` | `Bit 15` | `Bit 14` | `Bit 13` | `Bit 12` | `Bit 11` | `Bit 10` | `Bit 9` | `Bit 8` | `Bit 7` | `Bit 6` | `Bit 5` | `Bit 4` | `Bit 3` | `Bit 2` | `Bit 1` | `Bit 0` |
| `1` | `ADC9` | `ADC8` | `ADC7` | `ADC6` | `ADC5` | `ADC4` | `ADC3` | `ADC2` | `ADC1` | `ADC0` | `-` | `-` | `-` | `-` | `-` | `-` |
| `0` | `-` | `-` | `-` | `-` | `-` | `-` | `ADC9` | `ADC8` | `ADC7` | `ADC6` | `ADC5` | `ADC4` | `ADC3` | `ADC2` | `ADC1` | `ADC0` |

*Figure 26.3, data justification*

If only eight bits of resolution are needed, it is possible to left justify and read just `ADCH`, ignoring `ADCL`.

Single conversion operation is fairly straightforward. First, set up your initialization section. This begins with setting `ADEN` to enable the system. Then decide on the proper prescale value. The chip specifications indicate that the successive approximation circuitry will perform best with an ADC clock in the range of 50 kHz to 200 kHz. A typical conversion will take 13 ADC clock cycles (the first conversion will take 25 due to initialization overhead). Once this is determined, set `ADLAR` for data justification and `REFS` for the reference voltage. Then set the `ADMUX` bits to determine the input channel. Finally, set `ADSC` to start a conversion. You can wait on this bit or come back to it later. When the conversion is complete the hardware will reset it to zero. At that point read the value from `ADCL` and combine (shift and OR) with the value read from `ADCH` into a 16 bit integer. Note that you *must* read `ADCL` before reading `ADCH`. Reading `ADCL` locks the ADC registers preventing the hardware from overwriting the registers on a subsequent conversion. Reading `ADCH` unlocks them.

We will take a closer look at the software process in the next chapter.
