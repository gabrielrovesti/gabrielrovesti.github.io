---
title: "MIDI Standard"
lang: en
pages: 13
---

# MIDI Standard

![Image on page 1, not described yet](images/b9e8c88a9c2a.webp)

![Image on page 1, not described yet](images/aaa0d5f55854.webp)

![Image on page 2, not described yet](images/49deac6ebffb.webp)

## Overview

### • MIDI: definition and general features

### • Types of information

### • Types of messages and structure

### • Channel/system messages

### • General MIDI mode

### • Devices and connections (with example)

### • Conclusions

![Image on page 2, not described yet](images/b8c355c208e1.webp)

![Image on page 3, not described yet](images/49deac6ebffb.webp)

## MIDI: what is it?

![Image on page 3, not described yet](images/e83b30822d0e.webp)

![Image on page 3, not described yet](images/0f0032cd57af.webp)

Source: midi.org

- Communication protocol allowing electronic instruments to connect/exchange real-time data
- Represents musical scores using a specific scripting language - Efficient compression, ideal for web and background music - Coding not completely standard and requires specific equipment - Mainly used for music composition and supports only western music

![Image on page 3, not described yet](images/0fdd99471cca.webp)

![Image on page 4, not described yet](images/49deac6ebffb.webp)

## Types of information

- **Channels**
- *Means* through which send music events

![Image on page 4, not described yet](images/43a1719b728d.webp)

- **Tracks**
- (Container of) *Sequences* of MIDI messages
- Each track is associated to one or more channels
- **Patches**
- *Pitch* produced by a generator

Source: Audio e Multimedia – Valle/Lombardo - Each channel is associated to one patch

![Image on page 4, not described yet](images/97c235c3edfa.webp)

![Image on page 5, not described yet](images/49deac6ebffb.webp)

## Types of messages

![Image on page 5, not described yet](images/e844fd4f1797.webp)

Source: Audio e Multimedia – Valle/Lombardo

![Image on page 5, not described yet](images/0036b25d17ad.webp)

![Image on page 6, not described yet](images/49deac6ebffb.webp)

## Structure of messages

![Image on page 6, not described yet](images/51e6f3ed5290.webp)

Source: Audio e Multimedia – Valle/Lombardo

![Image on page 6, not described yet](images/7bc9d0f0b128.webp)

![Image on page 7, not described yet](images/49deac6ebffb.webp)

## Channel messages

- **Voice messages**

![Image on page 7, not described yet](images/9110a3fda8de.webp)

- Musical events to be played by an instrument
- There are different types
- *Note On / Note Off*
- *Channel / Polyphonic Key*

*Pressure*

- *Pitch Bend / Program / Control*

*Change*

- **Mode messages**
- How an instrument behaves when voices messages arrive
- There are different types

Source: Wikiaudio - *Omni On / Omni Off*

- *Mono / Poly*

![Image on page 7, not described yet](images/88a612d8ad77.webp)

![Image on page 8, not described yet](images/49deac6ebffb.webp)

## System messages

- **Common messages**
- *General system functions* across the system
- There are different types

![Image on page 8, not described yet](images/cae717cbeb58.webp)

- *Song Select / Song Position Pointer*
- *Tune Request*
- **Real-time messages**
- Synchronization of different system modules
- There are different types
- *MIDI Clock*
- *System Reset*
- *Start/Continue/Stop*

Source: Wikiaudio - **Exclusive messages**

- Non-standard messages for specific manufacturers

![Image on page 8, not described yet](images/c55d6d282ba6.webp)

![Image on page 9, not described yet](images/49deac6ebffb.webp)

## General MIDI Mode

![Image on page 9, not described yet](images/1bd8899b4731.webp)

- Encoding specifying a priori channels/patches/timbres association
- All compliant MIDI instruments meet a certain set of features and presets
- GM attaches specific interpretations to many parameters
- There is no standard way to associate patches to a particular channel
- E.g., Roland/Yamaha defined

Source: Wikipedia their own internal standards

![Image on page 9, not described yet](images/047405225094.webp)

![Image on page 10, not described yet](images/49deac6ebffb.webp)

## Devices and connections

### - MIDI also establishes which physical connections should be made (interfaces), via DIN connectors

### - There are three types of ports: In/Out/Thru

### - They can easily form a network providing interconnectivity between different devices (e.g., daisy chaining, Thru Boxes)

![Image on page 10, not described yet](images/14f78b4478d9.webp)

Source: MIDI 1.0 Specifications

![Image on page 10, not described yet](images/1b5af2d92eff.webp)

![Image on page 11, not described yet](images/49deac6ebffb.webp)

## A MIDI System Example

![Image on page 11, not described yet](images/e2c2a194e384.webp)

Source: academictutorials.com

![Image on page 11, not described yet](images/2c74ed698bbc.webp)

![Image on page 12, not described yet](images/49deac6ebffb.webp)

## Conclusions

Pros

- Very flexible and editable in instruments configuration - Files are very small and generally sound good
- It allows for easy editing for both professionals/amateurs - Can be used both for modern and vintage technology

![Image on page 12, not described yet](images/290967a4b22f.webp)

Cons

- It depends on the quality of chosen playback devices - Encodes only standard music and uses only 60 channels - Limited addressing with 16 channels
- Requires specific hardware

![Image on page 12, not described yet](images/53729e945482.webp)

![Image on page 13, not described yet](images/49deac6ebffb.webp)

## Thanks for your attention!

### Questions?

#### References and bibliography:

#### • Audio e Multimedia – Valle e Lombardo

#### • MIDI Standard – Wikipedia (italian/english versions)

#### • midi.org

#### • The MIDI Protocol - Musical Instrument Digital Interface (slides)

![Image on page 13, not described yet](images/926f1d462711.webp)

![Image on page 13, not described yet](images/7755edfe02fd.webp)
