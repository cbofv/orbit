/* The Orchard: deeper Physics notes (AQA GCSE Physics 8463, Higher tier).
   Added to the notes in app.js by applyExtraNotes(): points and sections are appended, nothing is replaced.
   Spec references are in notes-progress/SPEC_CHECKLIST.md. "(HT)" marks Higher-tier-only content. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ 4.1 Energy ============ */
  add('fen', {
    'Energy stores and systems': {
      more: [
        ['In more depth', ['A system is an object or group of objects. When a system changes, there are changes in the way energy is stored.', 'Energy stores: kinetic, gravitational potential, elastic potential, thermal (internal), chemical, magnetic, electrostatic and nuclear.', 'Energy is transferred between stores by heating, by work done by forces, and by electrical work (current).', 'Examples: an object projected upwards (kinetic → gravitational potential); a moving object hitting an obstacle (kinetic → thermal and sound); an object accelerated by a constant force; a vehicle slowing down (kinetic → thermal in the brakes); bringing water to the boil in a kettle (electrical work → thermal).']],
        ['Common mistakes', ['Naming “light” or “sound” as stores: they are ways energy is transferred (pathways), not stores.']],
      ],
    },
    'Kinetic energy': {
      more: [
        ['Equation', ['Kinetic energy (J) = 0.5 × mass (kg) × speed² (m/s): Eₖ = ½mv².']],
        ['Worked example', ['A 1200 kg car travels at 15 m/s. Eₖ = 0.5 × 1200 × 15² = 0.5 × 1200 × 225 = 135 000 J.', 'Rearranging: v = √(2Eₖ ÷ m). If a 2 kg ball has 100 J, v = √(200 ÷ 2) = 10 m/s.', 'Doubling the speed quadruples the kinetic energy (because v is squared).']],
        ['Common mistakes', ['Forgetting to square the speed, or squaring 0.5 × v instead of just v.']],
      ],
    },
    'Gravitational potential energy': {
      more: [
        ['Equation', ['Gravitational potential energy (J) = mass (kg) × gravitational field strength (N/kg) × height (m): Eₚ = mgh. On Earth g = 9.8 N/kg.']],
        ['Worked example', ['A 50 kg climber climbs 12 m. Eₚ = 50 × 9.8 × 12 = 5880 J.', 'Energy transfer: a 0.2 kg ball dropped from 5 m loses Eₚ = 0.2 × 9.8 × 5 = 9.8 J; ignoring air resistance this becomes kinetic energy, so v = √(2 × 9.8 ÷ 0.2) = 9.9 m/s.']],
      ],
    },
    'Elastic potential energy': {
      more: [
        ['Equation', ['Elastic potential energy (J) = 0.5 × spring constant (N/m) × extension² (m): Eₑ = ½ke². This is on the equation sheet; it assumes the limit of proportionality isn’t exceeded.']],
        ['Worked example', ['A spring with k = 200 N/m is stretched 5 cm. e = 0.05 m. Eₑ = 0.5 × 200 × 0.05² = 0.25 J.']],
        ['Common mistakes', ['Not converting cm to m before squaring.']],
      ],
    },
    'Specific heat capacity': {
      more: [
        ['Equation', ['Change in thermal energy (J) = mass (kg) × specific heat capacity (J/kg °C) × temperature change (°C): ΔE = mcΔθ.', 'The specific heat capacity of a substance is the amount of energy required to raise the temperature of one kilogram of the substance by one degree Celsius.']],
        ['Worked example', ['How much energy heats 2 kg of water (c = 4200 J/kg °C) from 20 °C to 70 °C? ΔE = 2 × 4200 × 50 = 420 000 J.', 'Finding c: 18 000 J raises a 1 kg block by 20 °C. c = 18 000 ÷ (1 × 20) = 900 J/kg °C (aluminium).']],
        ['Required practical', ['Heat a block of known mass with an electric heater; measure the energy transferred with a joulemeter (or P × t) and the temperature rise; calculate c. Insulate the block to reduce energy losses, which otherwise make c seem too large.']],
      ],
    },
    'Power': {
      more: [
        ['Equation', ['Power is the rate at which energy is transferred or the rate at which work is done. Power (W) = energy transferred (J) ÷ time (s), or work done (J) ÷ time (s). An energy transfer of 1 joule per second is a power of 1 watt.']],
        ['Worked example', ['Two motors lift the same load through the same height; the one that does it in 4 s instead of 8 s has twice the power.', 'A kettle transfers 180 000 J in 60 s. P = 180 000 ÷ 60 = 3000 W = 3 kW.']],
      ],
    },
    'Conservation of energy': {
      more: [
        ['In more depth', ['Energy can be transferred usefully, stored or dissipated, but cannot be created or destroyed.', 'In all system changes, energy is dissipated, so it is stored in less useful ways; this energy is often described as being “wasted”.', 'In a closed system, there is no net change to the total energy.']],
      ],
    },
    'Reducing wasted energy': {
      more: [
        ['In more depth', ['Unwanted energy transfers can be reduced by lubrication (reducing friction) and by thermal insulation.', 'The higher the thermal conductivity of a material, the higher the rate of energy transfer by conduction across it.', 'The rate of cooling of a building is affected by the thickness and thermal conductivity of its walls: thicker walls with lower thermal conductivity cool more slowly.', 'Examples of insulation: loft insulation, cavity wall insulation, double glazing, draught excluders.', 'Required practical (physics only): investigate the effectiveness of different materials as thermal insulators, and how the thickness of a layer affects cooling (cooling curves of hot water in a beaker).']],
      ],
    },
    'Efficiency': {
      more: [
        ['Equation', ['Efficiency = useful output energy transfer ÷ total input energy transfer, or useful power output ÷ total power input. Multiply by 100 for a percentage.', '(HT) Describe ways to increase the efficiency of an intended energy transfer: reduce friction, insulate, streamline.']],
        ['Worked example', ['A motor uses 500 J and transfers 350 J usefully. Efficiency = 350 ÷ 500 = 0.70 = 70%.', 'A 60 W bulb is 15% efficient. Useful power = 0.15 × 60 = 9 W; wasted = 51 W.']],
        ['Common mistakes', ['Giving an efficiency above 1 (100%): it is impossible.']],
      ],
    },
    'Non-renewable resources': {
      more: [
        ['In more depth', ['Main energy resources: fossil fuels (coal, oil and gas), nuclear fuel, biofuel, wind, hydro-electricity, geothermal, the tides, the Sun and water waves.', 'Non-renewable resources will run out: fossil fuels and nuclear fuel.', 'Fossil fuels: reliable, can meet demand quickly, relatively cheap; but release carbon dioxide (global warming) and sulfur dioxide (acid rain).', 'Nuclear: no carbon dioxide while running, reliable and a lot of energy from small amounts of fuel; but radioactive waste is dangerous for a long time, and power stations are expensive to build and decommission.']],
      ],
    },
    'Renewable resources': {
      more: [
        ['In more depth', ['A renewable energy resource is one that is being (or can be) replenished as it is used.', 'Uses: transport (petrol, diesel, biofuel, electricity), electricity generation and heating.', 'Wind: no fuel costs or emissions but unreliable and visual impact. Solar: no emissions; only works in daylight. Hydro-electric: reliable and quick to respond, but floods valleys. Tidal: predictable but few suitable sites and affects habitats. Waves: unreliable. Geothermal: reliable but only in volcanic areas. Biofuels: carbon neutral in theory but use farmland.', 'Reliability means being able to produce electricity at any time; some resources depend on the weather or time of day.']],
      ],
    },
    'Trends in energy use': {
      more: [
        ['In more depth', ['Over the last century fossil fuels have been the main source of energy; the use of renewables in the UK has increased greatly in recent years, especially wind and solar, while coal has fallen sharply.', 'The use of energy resources is affected by environmental issues, political, social, ethical and economic considerations; science can identify environmental issues but can’t always solve them.']],
      ],
    },
  });

  /* ============ 4.2 Electricity ============ */
  add('felec', {
    'Circuit symbols': {
      more: [['In more depth', ['Learn the symbols for: switch (open and closed), cell, battery, diode, resistor, variable resistor, LED, lamp, fuse, voltmeter, ammeter, thermistor, LDR.', 'Ammeters go in series; voltmeters go in parallel across the component.']]],
    },
    'Charge and current': {
      more: [
        ['Equation', ['Charge flow (C) = current (A) × time (s): Q = It.', 'Electric current is a flow of electrical charge; the size of the current is the rate of flow of charge.', 'For charge to flow, a closed circuit must include a source of potential difference.', 'The current at any point in a single closed loop is the same.']],
        ['Worked example', ['A current of 0.5 A flows for 2 minutes. Q = 0.5 × 120 = 60 C.']],
      ],
    },
    'Potential difference and resistance': {
      more: [
        ['Equation', ['Potential difference (V) = current (A) × resistance (Ω): V = IR.', 'The current through a component depends on both the resistance of the component and the potential difference across it; the greater the resistance, the smaller the current for a given p.d.']],
        ['Worked example', ['A 12 V supply drives a current through a 48 Ω resistor. I = V ÷ R = 12 ÷ 48 = 0.25 A.']],
        ['Required practical', ['Investigate the factors affecting resistance: the length of a wire (resistance is directly proportional to length) and combinations of resistors in series and parallel, using an ammeter and voltmeter.']],
      ],
    },
    'I–V characteristics': {
      more: [
        ['In more depth', ['For an ohmic conductor at constant temperature, current is directly proportional to p.d.: a straight line through the origin; resistance stays constant.', 'Filament lamp: as current increases, the filament gets hotter and its resistance increases, so the graph curves (gets less steep).', 'Diode: current flows in one direction only; it has a very high resistance in the reverse direction.', 'Required practical: use a circuit with a variable resistor to plot I–V graphs for a resistor, filament lamp and diode, reversing the supply to get negative values.']],
      ],
    },
    'Thermistors and LDRs': {
      more: [['In more depth', ['The resistance of a thermistor decreases as the temperature increases: used in thermostats and fire alarms.', 'The resistance of an LDR decreases as light intensity increases: used for automatic night lights.', 'In a potential divider, a sensor’s changing resistance changes the share of the p.d. across it.']]],
    },
    'Series circuits': {
      more: [
        ['In more depth', ['In series: the same current through each component; the total p.d. of the supply is shared between the components; the total resistance is the sum of the individual resistances: R_total = R₁ + R₂.', 'Adding resistors in series increases the total resistance.']],
        ['Worked example', ['A 6 V battery with 4 Ω and 8 Ω in series: R = 12 Ω, I = 6 ÷ 12 = 0.5 A; p.d. across the 4 Ω = 0.5 × 4 = 2 V, across the 8 Ω = 4 V.']],
      ],
    },
    'Parallel circuits': {
      more: [
        ['In more depth', ['In parallel: the p.d. across each branch is the same; the total current through the whole circuit is the sum of the currents through the separate branches; the total resistance of two resistors in parallel is less than the resistance of the smallest individual resistor.', 'Explain why: adding a resistor in parallel gives another path for current, so total current increases and total resistance decreases.']],
        ['Worked example', ['12 V across two parallel branches of 6 Ω and 4 Ω: currents 2 A and 3 A; total current 5 A; total resistance = 12 ÷ 5 = 2.4 Ω (less than 4 Ω).']],
      ],
    },
    'Direct and alternating current': {
      more: [['In more depth', ['Cells and batteries supply direct current (d.c.): current in one direction only.', 'Mains electricity is an alternating current (a.c.) supply: the current repeatedly reverses direction. In the UK, the domestic supply has a frequency of 50 Hz and is about 230 V.']]],
    },
    'Mains electricity and the plug': {
      more: [['In more depth', ['Most electrical appliances are connected to the mains using three-core cable.', 'Live wire (brown): carries the alternating p.d. from the supply, about 230 V. Neutral wire (blue): completes the circuit, at or close to earth potential (0 V). Earth wire (green and yellow): a safety wire, at 0 V, that only carries a current if there is a fault.', 'The live wire is dangerous even when the switch is off: touching it can make a large p.d. across the body, and current flows through you to earth.', 'Any connection between live and earth can be dangerous; the fuse melts if too much current flows, breaking the circuit.']]],
    },
    'Electrical power': {
      more: [
        ['Equations', ['Power (W) = potential difference (V) × current (A): P = VI.', 'Power (W) = current² (A) × resistance (Ω): P = I²R.']],
        ['Worked example', ['A 230 V kettle draws 10 A. P = 230 × 10 = 2300 W.', 'A 3 A current through a 20 Ω heater: P = 3² × 20 = 180 W.']],
      ],
    },
    'Energy transfers in appliances': {
      more: [
        ['Equations', ['Energy transferred (J) = power (W) × time (s): E = Pt.', 'Energy transferred (J) = charge flow (C) × potential difference (V): E = QV.', 'Everyday appliances transfer energy from batteries or the mains to the kinetic energy of motors or the thermal energy of heating devices.']],
        ['Worked example', ['A 2 kW heater runs for 30 minutes. E = 2000 × 1800 = 3 600 000 J = 3.6 MJ.', '20 C of charge through a 6 V battery: E = 20 × 6 = 120 J.']],
      ],
    },
    'The National Grid': {
      more: [['In more depth', ['The National Grid is a system of cables and transformers linking power stations to consumers.', 'Step-up transformers increase the p.d. from the power station to the transmission cables; step-down transformers decrease it to a much lower value for domestic use.', 'Transmitting at a high p.d. means a lower current for the same power, so less energy is lost heating the cables (P = I²R): the system is efficient.']]],
    },
    'Static charge': {
      more: [['In more depth (separate physics)', ['When certain insulating materials are rubbed against each other they become electrically charged: negatively charged electrons are rubbed off one material and onto the other.', 'The material that gains electrons becomes negatively charged; the material that loses electrons is left with an equal positive charge.', 'When two electrically charged objects are brought close together they exert a force on each other: like charges repel, unlike charges attract. Attraction and repulsion are examples of non-contact force.', 'Sparking can happen when the p.d. between a charged object and earth is large enough for charge to jump across the gap.']]],
    },
    'Electric fields': {
      more: [['In more depth (separate physics)', ['A charged object creates an electric field around itself; the field is strongest close to the charged object, and gets weaker with distance.', 'A second charged object placed in the field experiences a force; the force gets stronger as the distance between the objects decreases.', 'Draw field lines from positive to negative, pointing away from a positive charge and towards a negative charge.', 'Sparking happens because a strong electric field ionises the air, allowing charge to flow.']]],
    },
  });

  /* ============ 4.3 Particle model of matter ============ */
  add('fpart', {
    'Density': {
      more: [
        ['Equation', ['Density (kg/m³) = mass (kg) ÷ volume (m³): ρ = m ÷ V.', 'The particle model explains the different densities of solids, liquids and gases: particles in solids and liquids are close together, so these are much denser than gases.']],
        ['Worked example', ['A 0.6 kg block has a volume of 0.0002 m³. ρ = 0.6 ÷ 0.0002 = 3000 kg/m³.', 'Required practical: regular objects (measure sides, calculate volume, weigh); irregular objects (displacement in a eureka can or measuring cylinder); liquids (mass of a measured volume).']],
      ],
    },
    'Changes of state': {
      more: [['In more depth', ['Changes of state: melting, freezing, boiling, evaporating, condensing and sublimating.', 'When substances change state (melt, freeze, boil, evaporate, condense or sublimate), mass is conserved.', 'Changes of state are physical changes, which differ from chemical changes because the material recovers its original properties if the change is reversed.']]],
    },
    'Internal energy': {
      more: [['In more depth', ['Energy is stored inside a system by the particles (atoms and molecules) that make up the system: this is internal energy.', 'Internal energy is the total kinetic energy and potential energy of all the particles in the system.', 'Heating changes the energy stored within the system by increasing the energy of the particles: this either raises the temperature of the system (more kinetic energy) or produces a change of state (more potential energy).']]],
    },
    'Specific latent heat': {
      more: [
        ['Equation', ['Energy for a change of state (J) = mass (kg) × specific latent heat (J/kg): E = mL.', 'The specific latent heat of a substance is the amount of energy required to change the state of one kilogram of the substance with no change in temperature.', 'Specific latent heat of fusion: solid ↔ liquid. Specific latent heat of vaporisation: liquid ↔ vapour.', 'On a heating graph, the flat sections show changes of state: energy is being used to break bonds, not to raise the temperature.']],
        ['Worked example', ['Energy to melt 0.5 kg of ice (L = 334 000 J/kg): E = 0.5 × 334 000 = 167 000 J.']],
        ['Common mistakes', ['Using ΔE = mcΔθ during a change of state: the temperature doesn’t change, so use E = mL.']],
      ],
    },
    'Particle motion in gases': {
      more: [['In more depth', ['The molecules of a gas are in constant random motion. The temperature of the gas is related to the average kinetic energy of the molecules.', 'Changing the temperature of a gas, held at constant volume, changes the pressure exerted by the gas: hotter molecules move faster, hit the walls more often and with more force, so pressure increases.']]],
    },
    'Pressure in gases': {
      more: [['In more depth (separate physics)', ['A gas can be compressed or expanded by pressure changes; the pressure produces a net force at right angles to the wall of the container (or any surface).', 'Increasing the volume in which a gas is contained, at constant temperature, can lead to a decrease in pressure: molecules hit the walls less often.', 'For a fixed mass of gas held at a constant temperature: pressure × volume = constant (pV = constant).']], ['Worked example (separate physics)', ['A gas at 100 kPa occupies 2 m³. It is compressed to 0.5 m³ at constant temperature. p₂ = (100 × 2) ÷ 0.5 = 400 kPa.']]],
    },
    'Increasing the pressure of a gas': {
      more: [['In more depth (separate physics, HT)', ['Work is the transfer of energy by a force. Doing work on a gas increases its internal energy and can cause an increase in the temperature of the gas.', 'Example: pumping up a bicycle tyre makes the pump warm, because work done on the gas increases the kinetic energy of the molecules.']]],
    },
  });
})();
