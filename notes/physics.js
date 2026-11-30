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
  /* ============ 4.4 Atomic structure ============ */
  add('fatom', {
    'Structure of the atom': {
      more: [['In more depth', ['Atoms are very small, with a radius of about 1 × 10⁻¹⁰ m; the nucleus has a radius less than 1/10 000 of the atom, but contains almost all the mass.', 'The basic structure is a positively charged nucleus of protons and neutrons, surrounded by negatively charged electrons.', 'Electrons are arranged at different distances from the nucleus (energy levels); the arrangement may change with the absorption of electromagnetic radiation (moving further from the nucleus) or by the emission of electromagnetic radiation (moving closer).', 'If an atom loses one or more outer electrons it becomes a positive ion.', 'Atomic number = number of protons; mass number = protons + neutrons; isotopes have the same number of protons but different numbers of neutrons.']]],
    },
    'Development of the model': {
      more: [['In more depth', ['New experimental evidence may lead to a scientific model being changed or replaced.', 'Tiny spheres → plum pudding model (after the electron was discovered) → nuclear model (Rutherford’s alpha scattering: most went straight through, so the atom is mostly empty space; some deflected, so the nucleus is positive; a few bounced back, so the mass is concentrated in the nucleus) → Bohr’s electron shells → protons → neutrons (Chadwick, about 20 years later).']]],
    },
    'Radioactive decay': {
      more: [['In more depth', ['Some atomic nuclei are unstable; the nucleus gives out radiation as it changes to become more stable. This is a random process called radioactive decay.', 'Activity is the rate at which a source of unstable nuclei decays, measured in becquerel (Bq): 1 Bq = 1 decay per second.', 'Count-rate is the number of decays recorded each second by a detector (for example a Geiger–Muller tube).']]],
    },
    'Alpha, beta and gamma': {
      more: [['In more depth', ['Alpha (α): two neutrons and two protons (a helium nucleus); stopped by a sheet of paper or a few cm of air; strongly ionising.', 'Beta (β): a high-speed electron ejected from the nucleus as a neutron turns into a proton; stopped by a few mm of aluminium; travels about 1 m in air; moderately ionising.', 'Gamma (γ): electromagnetic radiation from the nucleus; reduced by thick lead or concrete; travels far in air; weakly ionising.', 'A neutron (n) may also be emitted.', 'Choose a source for a use from its penetration and ionising power: alpha for smoke alarms, beta for thickness control, gamma for sterilising and tracers.']]],
    },
    'Nuclear equations': {
      more: [['In more depth', ['Nuclear equations show radioactive decay using symbols with mass number on top and atomic number below.', 'Alpha decay: the mass number falls by 4 and the atomic number by 2: ²¹⁹₈₆Rn → ²¹⁵₈₄Po + ⁴₂He.', 'Beta decay: the mass number stays the same and the atomic number increases by 1: ¹⁴₆C → ¹⁴₇N + ⁰₋₁e.', 'The emission of a gamma ray does not cause the mass or the charge of the nucleus to change.']], ['Common mistakes', ['Forgetting that both the top and bottom numbers must balance on each side.']]],
    },
    'Half-life': {
      more: [
        ['In more depth', ['Radioactive decay is random: you can’t predict which nucleus will decay next, but you can predict how many will decay in a given time for a large number.', 'The half-life of a radioactive isotope is the time it takes for the number of nuclei of the isotope in a sample to halve, or the time it takes for the count rate from a sample containing the isotope to fall to half its initial level.', '(HT) Express the net decline as a ratio: after 3 half-lives, 1/8 remains.', 'Radioactive isotopes have a very wide range of half-life values (separate physics): isotopes with short half-lives are used in medicine; those with long half-lives remain hazardous for a long time.']],
        ['Worked example', ['A sample has an activity of 800 Bq and a half-life of 2 hours. After 6 hours (3 half-lives): 800 → 400 → 200 → 100 Bq.', 'From a graph: find the time for the activity to fall from 80 to 40 counts/s; check by also finding the time from 40 to 20.']],
      ],
    },
    'Contamination and irradiation': {
      more: [['In more depth', ['Radioactive contamination is the unwanted presence of materials containing radioactive atoms on other materials; the hazard comes from the decay of the contaminating atoms, and the type of radiation emitted affects the level of hazard.', 'Irradiation is the process of exposing an object to nuclear radiation; the irradiated object does not become radioactive.', 'Precautions: gloves and tongs, shielding, keeping a distance, limiting exposure time, film badges for workers.', 'It is important for the findings of studies into the effects of radiation on humans to be published and shared with other scientists so that they can be checked by peer review.']]],
    },
    'Background radiation': {
      more: [['In more depth (separate physics)', ['Background radiation is around us all the time. It comes from natural sources such as rocks (radon gas) and cosmic rays from space, and from man-made sources such as fallout from nuclear weapons testing and nuclear accidents.', 'The level of background radiation and radiation dose may be affected by occupation and/or location; dose is measured in sieverts (Sv), with 1000 millisieverts (mSv) = 1 Sv.', 'Subtract the background count from measured count rates.']]],
    },
    'Uses of nuclear radiation': {
      more: [['In more depth (separate physics)', ['Nuclear radiations are used in medicine for exploration of internal organs (tracers, usually gamma emitters with short half-lives, such as technetium-99m) and control or destruction of unwanted tissue (radiotherapy using gamma beams, or implants).', 'Evaluate the perceived risks and benefits: radiation can cause cell damage and cancer, but the benefit of diagnosis or treatment usually outweighs the small risk.']]],
    },
    'Nuclear fission': {
      more: [['In more depth (separate physics)', ['Nuclear fission is the splitting of a large and unstable nucleus (for example uranium or plutonium).', 'Spontaneous fission is rare; usually, for fission to occur the unstable nucleus must first absorb a neutron.', 'The nucleus undergoing fission splits into two smaller nuclei, roughly equal in size, and emits two or three neutrons plus gamma rays; energy is released.', 'All of the fission products have kinetic energy. The neutrons may go on to start a chain reaction.', 'In a nuclear reactor the chain reaction is controlled (control rods absorb neutrons; the moderator slows them) so that the energy released is steady; an explosion is caused by an uncontrolled chain reaction in a nuclear weapon.']]],
    },
    'Nuclear fusion': {
      more: [['In more depth (separate physics)', ['Nuclear fusion is the joining of two light nuclei to form a heavier nucleus; in this process some of the mass may be converted into the energy of radiation.', 'Fusion powers stars. It requires extremely high temperatures and pressures to overcome the repulsion between positive nuclei, which is why it is hard to achieve in a power station.']]],
    },
  });

  /* ============ 4.5 Forces ============ */
  add('fforce', {
    'Scalars and vectors': {
      more: [['In more depth', ['Scalar quantities have magnitude only (speed, distance, mass, energy, time, temperature).', 'Vector quantities have magnitude and an associated direction (velocity, displacement, force, acceleration, momentum, weight).', 'A vector can be represented by an arrow: the length shows the magnitude and the direction shows the direction.']]],
    },
    'Contact and non-contact forces': {
      more: [['In more depth', ['A force is a push or pull that acts on an object due to the interaction with another object. All forces between objects are either contact forces (the objects physically touching: friction, air resistance, tension, normal contact force) or non-contact forces (the objects physically separated: gravitational, electrostatic, magnetic).', 'Force is a vector quantity.']]],
    },
    'Weight and gravity': {
      more: [
        ['Equation', ['Weight (N) = mass (kg) × gravitational field strength (N/kg): W = mg.', 'Weight is the force acting on an object due to gravity; it acts through the centre of mass. Weight and mass are directly proportional.', 'Weight is measured using a calibrated spring-balance (newtonmeter).']],
        ['Worked example', ['A 65 kg person on Earth (g = 9.8 N/kg) weighs 65 × 9.8 = 637 N. On the Moon (g = 1.6 N/kg) they weigh 104 N but their mass is still 65 kg.']],
      ],
    },
    'Resultant forces': {
      more: [['In more depth', ['A number of forces acting on an object may be replaced by a single force with the same effect: the resultant force.', 'Forces in the same direction add; forces in opposite directions subtract.', '(HT) Free body diagrams show the magnitude and direction of the forces acting on an object; scale drawings of vectors can find the resultant of two forces at an angle, and resolve a single force into two components at right angles.', '(HT) An object is in equilibrium if the forces on it are balanced: the vector diagram forms a closed triangle.']]],
    },
    'Work done': {
      more: [
        ['Equation', ['Work done (J) = force (N) × distance moved along the line of action of the force (m): W = Fs.', 'One joule of work is done when a force of one newton causes a displacement of one metre: 1 J = 1 N m.', 'Work done against the frictional forces acting on an object causes a rise in the temperature of the object.']],
        ['Worked example', ['Pushing a box with a force of 40 N for 5 m: W = 40 × 5 = 200 J.']],
      ],
    },
    'Elasticity': {
      more: [
        ['Equation', ['Force (N) = spring constant (N/m) × extension (m): F = ke, as long as the limit of proportionality is not exceeded.', 'More than one force is needed to change the shape of an object by stretching, bending or compressing.', 'Elastic deformation: the object returns to its original shape when the forces are removed. Inelastic deformation: it doesn’t.', 'A force that stretches or compresses a spring does work, and elastic potential energy is stored; if not inelastically deformed, the work done equals the elastic potential energy stored.']],
        ['Worked example', ['A 6 N load stretches a spring 0.04 m. k = 6 ÷ 0.04 = 150 N/m.', 'Required practical: hang masses on a spring, measure the extension each time with a ruler and pointer, plot force against extension; the gradient up to the limit of proportionality is k.']],
      ],
    },
    'Moments': {
      more: [
        ['Equation (separate physics)', ['Moment of a force (N m) = force (N) × perpendicular distance from the pivot to the line of action of the force (m): M = Fd.', 'If an object is balanced, the total clockwise moment about a pivot equals the total anticlockwise moment about that pivot.']],
        ['Worked example (separate physics)', ['A 400 N child sits 1.5 m from the pivot of a seesaw. Where must a 600 N adult sit? 400 × 1.5 = 600 × d, so d = 1 m.']],
      ],
    },
    'Levers and gears': {
      more: [['In more depth (separate physics)', ['A simple lever and a simple gear system can both be used to transmit the rotational effects of forces.', 'Levers act as force multipliers: a small effort far from the pivot can lift a large load close to it.', 'Gears: a small gear driving a large gear turns it more slowly but with a bigger moment (force multiplier); a large gear driving a small gear makes it turn faster with a smaller moment.']]],
    },
    'Pressure in fluids': {
      more: [
        ['Equations (separate physics)', ['A fluid can be a liquid or a gas. The pressure in fluids causes a force normal (at right angles) to any surface.', 'Pressure (Pa) = force normal to a surface (N) ÷ area of that surface (m²): p = F ÷ A.', '(HT) Pressure due to a column of liquid (Pa) = height (m) × density (kg/m³) × g (N/kg): p = hρg. Pressure increases with depth and with density.']],
        ['Worked example (separate physics)', ['(HT) The pressure 10 m below the surface of water (ρ = 1000 kg/m³): p = 10 × 1000 × 9.8 = 98 000 Pa (plus atmospheric pressure).']],
      ],
    },
    'Upthrust and atmospheric pressure': {
      more: [['In more depth (separate physics)', ['(HT) A partially (or totally) submerged object experiences a greater pressure on the bottom surface than on the top surface, creating a resultant force upwards: upthrust.', '(HT) An object floats if its weight equals the upthrust; it sinks if its weight is greater. Objects less dense than the fluid float.', 'The atmosphere is a thin layer of air round the Earth that gets less dense with altitude. Air molecules colliding with a surface create atmospheric pressure; the number of air molecules (and so the weight of air) above a surface decreases as height increases, so atmospheric pressure decreases with height.']]],
    },
    'Distance, displacement, speed and velocity': {
      more: [
        ['In more depth', ['Distance is how far an object moves (scalar); displacement includes both distance and direction (vector).', 'Speed doesn’t involve direction (scalar); velocity is speed in a given direction (vector). An object moving in a circle at constant speed has a changing velocity.', 'Typical speeds: walking 1.5 m/s, running 3 m/s, cycling 6 m/s; sound in air 330 m/s; wind speed varies.', 'Distance travelled (m) = speed (m/s) × time (s): s = vt.']],
        ['Worked example', ['A cyclist travels 3 km in 10 minutes. v = 3000 ÷ 600 = 5 m/s.']],
      ],
    },
    'Acceleration': {
      more: [
        ['Equations', ['Acceleration (m/s²) = change in velocity (m/s) ÷ time taken (s): a = Δv ÷ t.', 'Final velocity² − initial velocity² = 2 × acceleration × distance: v² − u² = 2as (on the equation sheet).', 'Near the Earth’s surface any object falling freely under gravity has an acceleration of about 9.8 m/s².']],
        ['Worked example', ['A car goes from 5 m/s to 25 m/s in 8 s. a = (25 − 5) ÷ 8 = 2.5 m/s².', 'A ball dropped from rest falls 20 m: v² = 0 + 2 × 9.8 × 20 = 392, v = 19.8 m/s.']],
      ],
    },
    'Distance–time graphs': {
      more: [['In more depth', ['The gradient (slope) of a distance–time graph is the speed.', 'Horizontal line: stationary; straight sloping line: constant speed; curve: changing speed (acceleration).', '(HT) If an object is accelerating, its speed at any instant is found by drawing a tangent and measuring its gradient.']]],
    },
    'Velocity–time graphs': {
      more: [['In more depth', ['The gradient of a velocity–time graph is the acceleration; a negative gradient is deceleration.', '(HT) The area under a velocity–time graph is the distance travelled (displacement); count squares or split into rectangles and triangles.']], ['Worked example', ['(HT) A car accelerates uniformly from 0 to 20 m/s in 10 s. Distance = area of triangle = ½ × 10 × 20 = 100 m.']]],
    },
    'Terminal velocity': {
      more: [['In more depth (separate physics)', ['An object falling through a fluid initially accelerates due to the force of gravity; eventually the resultant force will be zero and the object will move at its terminal velocity.', 'As speed increases, air resistance (drag) increases until it equals the weight. A parachute increases drag, so the terminal velocity is lower.']]],
    },
    'Newton’s first law': {
      more: [['In more depth', ['If the resultant force acting on an object is zero and the object is stationary, it remains stationary; if it is moving, it continues to move at the same speed and in the same direction (constant velocity).', 'So an object’s velocity only changes if a resultant force acts on it; a driving force is balanced by resistive forces when a vehicle travels at a steady speed.', '(HT) Inertia is the tendency of objects to continue in their state of rest or uniform motion.']]],
    },
    'Newton’s second law': {
      more: [
        ['Equation', ['Resultant force (N) = mass (kg) × acceleration (m/s²): F = ma.', 'The acceleration of an object is proportional to the resultant force acting on it, and inversely proportional to the mass of the object.', '(HT) Inertial mass is a measure of how difficult it is to change the velocity of an object: the ratio of force over acceleration.', 'Required practical: investigate the effect of varying the force on the acceleration of an object of constant mass, and the effect of varying the mass with a constant force (trolley, light gates, pulley and masses).']],
        ['Worked example', ['A 1500 kg car accelerates at 2 m/s². F = 1500 × 2 = 3000 N.', 'Estimate: a sprinter (70 kg) accelerating at about 5 m/s² needs a resultant force of about 350 N.']],
      ],
    },
    'Newton’s third law': {
      more: [['In more depth', ['Whenever two objects interact, the forces they exert on each other are equal and opposite.', 'The pair of forces act on different objects and are the same type of force (for example both gravitational).', 'Example: you push on the ground backwards; the ground pushes you forwards. A book on a table is not an example of a third-law pair (weight and normal force act on the same object).']]],
    },
    'Stopping distances': {
      more: [
        ['In more depth', ['Stopping distance = thinking distance + braking distance.', 'Thinking distance depends on reaction time (typically 0.2–0.9 s) and speed. Reaction time is increased by tiredness, drugs, alcohol and distractions.', 'Braking distance depends on speed, the condition of the brakes and tyres, and the road (wet or icy roads reduce friction).', 'When a force is applied to the brakes, work done by the friction force between the brake and the wheel reduces the kinetic energy of the vehicle and the temperature of the brakes increases.', 'The greater the speed, the greater the braking force needed to stop in a certain distance; large decelerations may lead to brakes overheating and/or loss of control.', '(HT) Estimate the forces involved in decelerating road vehicles using F = ma and v² − u² = 2as.']],
        ['Worked example', ['Thinking distance at 20 m/s with a reaction time of 0.7 s = 20 × 0.7 = 14 m.', '(HT) A 1000 kg car decelerates from 20 m/s to rest in 40 m: a = (0 − 400) ÷ (2 × 40) = −5 m/s², so braking force = 1000 × 5 = 5000 N.']],
      ],
    },
    'Momentum': {
      more: [
        ['Equation (HT)', ['Momentum (kg m/s) = mass (kg) × velocity (m/s): p = mv. Momentum is a vector.']],
        ['Worked example (HT)', ['A 0.15 kg ball moving at 20 m/s has momentum 0.15 × 20 = 3 kg m/s.']],
      ],
    },
    'Conservation of momentum': {
      more: [
        ['In more depth (HT)', ['In a closed system, the total momentum before an event is equal to the total momentum after the event: conservation of momentum.', 'Events include collisions and explosions. In an explosion starting from rest, total momentum is zero before, so the parts move off in opposite directions with equal and opposite momenta.']],
        ['Worked example (HT)', ['A 2 kg trolley at 3 m/s hits a stationary 1 kg trolley and they stick together. Momentum before = 2 × 3 = 6 kg m/s. After: 6 = 3 × v, so v = 2 m/s.']],
      ],
    },
    'Changes in momentum': {
      more: [
        ['In more depth (separate physics, HT)', ['When a force acts on an object that is moving, or able to move, a change in momentum occurs: force = change in momentum ÷ time taken, F = mΔv ÷ Δt.', 'The longer the time over which the change in momentum happens, the smaller the force.', 'Safety features (air bags, seat belts, crumple zones, gymnasium crash mats, cycle helmets, cushioned surfaces for playgrounds) increase the time of impact, so reduce the rate of change of momentum and the force.']],
        ['Worked example (HT)', ['A 60 kg person stopping from 15 m/s in 0.1 s: F = 60 × 15 ÷ 0.1 = 9000 N. With an air bag making it 0.5 s: F = 1800 N.']],
      ],
    },
  });
  /* ============ 4.6 Waves ============ */
  add('fwave', {
    'Transverse and longitudinal waves': {
      more: [['In more depth', ['Waves may be either transverse or longitudinal.', 'In transverse waves the oscillations are perpendicular to the direction of energy transfer: ripples on water, all electromagnetic waves, S-waves.', 'In longitudinal waves the oscillations are parallel to the direction of energy transfer, showing areas of compression and rarefaction: sound waves in air, P-waves.', 'Waves transfer energy, not matter: for ripples on a water surface it is the wave, not the water, that travels; for sound in air it is the wave, not the air.']]],
    },
    'Properties of waves': {
      more: [
        ['Equations', ['Wave speed (m/s) = frequency (Hz) × wavelength (m): v = fλ.', 'Period (s) = 1 ÷ frequency (Hz): T = 1/f.', 'Amplitude: the maximum displacement of a point on a wave from its undisturbed position. Wavelength: the distance from a point on one wave to the equivalent point on the next. Frequency: the number of waves passing a point each second. Wave speed: the speed at which energy is transferred.']],
        ['Worked example', ['A wave has a frequency of 50 Hz and wavelength 0.3 m. v = 50 × 0.3 = 15 m/s. Period = 1 ÷ 50 = 0.02 s.', 'Required practical: measure frequency, wavelength and speed of water waves in a ripple tank (strobe light, ruler) and waves in a solid (vibrating string with a signal generator).', 'Measuring the speed of sound: two microphones and an oscilloscope, or an echo method (time × speed = 2 × distance).']],
      ],
    },
    'Reflection and refraction': {
      more: [['In more depth', ['Waves can be reflected at the boundary between two different materials, absorbed or transmitted.', 'Angle of incidence = angle of reflection, measured from the normal. Specular reflection from a smooth surface; diffuse (scattered) reflection from a rough surface.', 'Refraction: a change in direction when a wave crosses a boundary at an angle, because the wave changes speed; it bends towards the normal when it slows down.', '(HT) Explain refraction with wave fronts: one side of the wave front slows first, so the wave front turns.', 'Required practical (separate physics): investigate reflection and refraction of light by different substances using a ray box and glass block, measuring angles with a protractor.']]],
    },
    'Sound waves': {
      more: [['In more depth (separate physics, HT)', ['Sound waves can travel through solids, causing vibrations in the solid. Within the ear, sound waves cause the eardrum and other parts to vibrate, which causes the sensation of sound.', 'The conversion of sound waves to vibrations of solids works over a limited frequency range, which restricts the limits of human hearing: about 20 Hz to 20 kHz.', 'Sound travels faster in solids than in liquids, and faster in liquids than in gases.']]],
    },
    'Ultrasound and seismic waves': {
      more: [['In more depth (separate physics, HT)', ['Ultrasound waves have a frequency higher than the upper limit of hearing for humans. They are partially reflected when they meet a boundary between two different media; the time taken for the reflections to reach a detector can be used to determine how far away the boundary is. Used for medical and industrial imaging.', 'Seismic waves are produced by earthquakes. P-waves are longitudinal and can travel at different speeds through solids and liquids. S-waves are transverse and cannot travel through a liquid.', 'The study of seismic waves (the S-wave shadow zone) provided new evidence that led to discoveries about parts of the Earth that are not directly observable: the outer core is liquid.', 'Echo sounding, using high-frequency sound waves, is used to detect objects in deep water and measure water depth.']], ['Worked example (HT)', ['An ultrasound pulse returns after 0.0002 s in tissue where sound travels at 1500 m/s. Distance to boundary = (1500 × 0.0002) ÷ 2 = 0.15 m.']]],
    },
    'The electromagnetic spectrum': {
      more: [['In more depth', ['Electromagnetic waves are transverse waves that transfer energy from the source of the waves to an absorber.', 'They form a continuous spectrum; all types travel at the same velocity through a vacuum (space) or air: 3 × 10⁸ m/s.', 'In order of increasing frequency (decreasing wavelength): radio, microwaves, infrared, visible light (red to violet), ultraviolet, X-rays, gamma rays.', 'Our eyes only detect visible light, a limited range of the spectrum.', 'Different wavelengths are absorbed, transmitted, refracted or reflected differently by different substances.']]],
    },
    'Uses of EM waves': {
      more: [['In more depth', ['Radio waves: television and radio. Microwaves: satellite communications and cooking food. Infrared: electrical heaters, cooking food, infrared cameras. Visible light: fibre optic communications. Ultraviolet: energy-efficient lamps, sun tanning. X-rays and gamma rays: medical imaging and treatments.', '(HT) Each use depends on the properties: microwaves pass through the atmosphere to satellites; infrared is absorbed by surfaces and heats them; X-rays pass through soft tissue but are absorbed by bone.']]],
    },
    'Dangers of EM waves': {
      more: [['In more depth', ['Changes in atoms and the nuclei of atoms can result in electromagnetic waves being generated or absorbed over a wide frequency range; gamma rays originate from changes in the nucleus.', 'Ultraviolet waves, X-rays and gamma rays can have hazardous effects on human body tissue; the effects depend on the type of radiation and the size of the dose.', 'Ultraviolet waves can cause skin to age prematurely and increase the risk of skin cancer.', 'X-rays and gamma rays are ionising radiation that can cause the mutation of genes and cancer.', 'Radiation dose (in sieverts) is a measure of the risk of harm resulting from an exposure of the body to the radiation.']]],
    },
    'Radio waves and circuits': {
      more: [['In more depth (HT)', ['Radio waves can be produced by oscillations in electrical circuits.', 'When radio waves are absorbed they may create an alternating current with the same frequency as the radio wave itself, so radio waves can themselves induce oscillations in an electrical circuit (in a receiving aerial).']]],
    },
    'Lenses': {
      more: [
        ['In more depth (separate physics)', ['A lens forms an image by refracting light. In a convex (converging) lens, parallel rays of light are brought to a focus at the principal focus; the distance from the lens to the principal focus is the focal length.', 'Rays of light spread out from a concave (diverging) lens, appearing to come from a virtual principal focus.', 'The image produced by a convex lens can be either real or virtual; the image produced by a concave lens is always virtual.', 'Magnification = image height ÷ object height (no units).', 'Draw ray diagrams: a ray parallel to the axis passes through the principal focus; a ray through the centre of the lens carries straight on.']],
        ['Worked example (separate physics)', ['An object 2 cm tall forms an image 6 cm tall. Magnification = 6 ÷ 2 = 3.']],
      ],
    },
    'Visible light and colour': {
      more: [['In more depth (separate physics)', ['Each colour within the visible light spectrum has its own narrow band of wavelength and frequency.', 'Reflection from a smooth surface in a single direction is specular; reflection from a rough surface causes scattering (diffuse reflection).', 'Colour filters work by absorbing certain wavelengths (and colour) and transmitting other wavelengths (and colour).', 'The colour of an opaque object is determined by which wavelengths of light are more strongly reflected; wavelengths not reflected are absorbed. If all are reflected equally the object appears white; if all are absorbed, black.', 'Objects that transmit light are either transparent or translucent.']]],
    },
    'Black body radiation': {
      more: [['In more depth (separate physics)', ['All bodies (objects), no matter what temperature, emit and absorb infrared radiation; the hotter the body, the more infrared radiation it radiates in a given time.', 'A perfect black body is an object that absorbs all of the radiation incident on it; it doesn’t reflect or transmit any. Since a good absorber is also a good emitter, a perfect black body would be the best possible emitter.', 'The intensity and wavelength distribution of any emission depends on the temperature of the body.', '(HT) A body at constant temperature absorbs radiation at the same rate as it emits radiation; its temperature increases when it absorbs faster than it emits.', '(HT) The temperature of the Earth depends on many factors, including the rates of absorption and emission of radiation and reflection of radiation into space.', 'Required practical: investigate how the amount of infrared radiation absorbed or radiated by a surface depends on the nature of that surface (Leslie cube with an infrared detector: matt black emits most, shiny silver least).']]],
    },
  });

  /* ============ 4.7 Magnetism and electromagnetism ============ */
  add('fmag', {
    'Poles and fields': {
      more: [['In more depth', ['The poles of a magnet are the places where the magnetic forces are strongest. When two magnets are brought close together they exert a force on each other: like poles repel, unlike poles attract (non-contact forces).', 'A permanent magnet produces its own magnetic field. An induced magnet is a material that becomes a magnet when placed in a magnetic field; induced magnetism always causes a force of attraction, and the material loses most or all of its magnetism quickly when removed.', 'The region around a magnet where a force acts on another magnet or a magnetic material (iron, steel, cobalt and nickel) is the magnetic field; it is strongest at the poles.', 'Field lines go from north to south; plot them with a compass. A compass points north because the Earth has a magnetic field (its core is magnetic).']]],
    },
    'Electromagnets': {
      more: [['In more depth', ['When a current flows through a conducting wire a magnetic field is produced around the wire: concentric circles, with direction given by the right-hand grip rule; the strength depends on the current and the distance from the wire.', 'Shaping a wire to form a solenoid increases the strength of the magnetic field; inside a solenoid the field is strong and uniform, and outside it is like a bar magnet.', 'Adding an iron core increases the strength of the field: an electromagnet. It can be switched on and off.', 'Uses: electric bells, relays, cranes for scrap iron, door locks.']]],
    },
    'Fleming’s left-hand rule': {
      more: [
        ['In more depth (HT)', ['When a conductor carrying a current is placed in a magnetic field the magnet producing the field and the conductor exert a force on each other: the motor effect.', 'Fleming’s left-hand rule: first finger = field (N to S), second finger = current (+ to −), thumb = motion (force).', 'The size of the force can be increased by increasing the strength of the magnetic field or the current.', 'Force (N) = magnetic flux density (T) × current (A) × length (m): F = BIl, for a conductor at right angles to the field.']],
        ['Worked example (HT)', ['A 0.5 m wire carrying 3 A in a 0.2 T field: F = 0.2 × 3 × 0.5 = 0.3 N.']],
      ],
    },
    'Electric motors': {
      more: [['In more depth (HT)', ['A coil of wire carrying a current in a magnetic field tends to rotate: the basis of an electric motor.', 'Forces on opposite sides of the coil act in opposite directions (current flows in opposite directions), producing a turning effect.', 'A split-ring commutator reverses the current every half turn so the coil keeps turning in the same direction.', 'Speed is increased by more current, a stronger field or more turns on the coil.']]],
    },
    'Loudspeakers': {
      more: [['In more depth (separate physics, HT)', ['Loudspeakers and headphones use the motor effect to convert variations in current in electrical circuits to the pressure variations in sound waves.', 'An alternating current in the coil, which sits in the field of a permanent magnet, makes the coil and attached cone move back and forth, creating sound waves at the same frequency.']]],
    },
    'The generator effect': {
      more: [['In more depth (HT)', ['If an electrical conductor moves relative to a magnetic field, or if there is a change in the magnetic field around a conductor, a potential difference is induced across the ends of the conductor. If it is part of a complete circuit, a current is induced.', 'An induced current generates a magnetic field that opposes the original change, either the movement of the conductor or the change in magnetic field.', 'The induced p.d. (and current) is increased by moving faster, using a stronger magnet or more turns of wire.']]],
    },
    'Alternators and dynamos': {
      more: [['In more depth (separate physics, HT)', ['The generator effect is used in an alternator to generate a.c. (slip rings) and in a dynamo to generate d.c. (split-ring commutator).', 'Draw and interpret graphs of p.d. against time: an alternator gives a wave that changes direction; a dynamo gives a series of humps on one side.']]],
    },
    'Microphones': {
      more: [['In more depth (separate physics, HT)', ['Microphones use the generator effect to convert the pressure variations in sound waves into variations in current in electrical circuits.', 'Sound waves make a diaphragm and attached coil vibrate in a magnetic field, inducing a varying p.d.']]],
    },
    'Transformers': {
      more: [
        ['In more depth (HT)', ['A basic transformer consists of a primary coil and a secondary coil wound on an iron core; iron is used because it is easily magnetised.', 'An alternating current in the primary coil produces a changing magnetic field in the core, which induces an alternating p.d. in the secondary coil.', 'Vp ÷ Vs = np ÷ ns. A step-up transformer has more turns on the secondary (Vs > Vp); a step-down has fewer.', 'If transformers were 100% efficient, the electrical power output would equal the power input: Vp × Ip = Vs × Is.']],
        ['Worked example (HT)', ['A transformer has 200 primary turns and 4000 secondary turns, with 230 V input. Vs = 230 × 4000 ÷ 200 = 4600 V.', 'If Ip = 10 A: Is = (230 × 10) ÷ 4600 = 0.5 A.']],
      ],
    },
  });

  /* ============ 4.8 Space physics ============ */
  add('fspace', {
    'The solar system': {
      more: [['In more depth (separate physics)', ['Within our solar system there is one star, the Sun, plus the eight planets and the dwarf planets that orbit the Sun; natural satellites, the moons, orbit planets.', 'Our solar system is a small part of the Milky Way galaxy.', 'The Sun was formed from a cloud of dust and gas (nebula) pulled together by gravitational attraction.']]],
    },
    'Life cycle of a star': {
      more: [['In more depth (separate physics)', ['Nebula → protostar (gravity pulls dust and gas together; temperature rises) → main sequence star (fusion of hydrogen into helium; the outward pressure from fusion balances the inward pull of gravity, so it is stable for a long time).', 'A star about the size of the Sun: red giant → white dwarf → black dwarf.', 'A star much larger than the Sun: red super giant → supernova → neutron star, or black hole if very massive.', 'Fusion processes in stars produce all of the naturally occurring elements; elements heavier than iron are produced in a supernova. The explosion of a massive star (supernova) distributes the elements throughout the universe.']]],
    },
    'Orbital motion': {
      more: [['In more depth (separate physics)', ['Gravity provides the force that allows planets and satellites (both natural and artificial) to maintain their circular orbits.', '(HT) For circular orbits, the force of gravity can lead to changing velocity but unchanged speed: the direction keeps changing, so the object is accelerating towards the centre.', '(HT) For a stable orbit, the radius must change if the speed changes: a satellite closer to the planet must travel faster.']]],
    },
    'Red-shift and the Big Bang': {
      more: [['In more depth (separate physics)', ['There is an observed increase in the wavelength of light from most distant galaxies: red-shift.', 'The further away the galaxies, the faster they are moving away, and the bigger the observed increase in wavelength.', 'This provides evidence that space itself (the universe) is expanding and supports the Big Bang theory: the universe began from a very small region that was extremely hot and dense.', 'Since 1998 onwards, observations of supernovae suggest that distant galaxies are receding ever faster; there is still much about the universe that is not understood, for example dark mass and dark energy.', 'Cosmic microwave background radiation is further evidence for the Big Bang.']]],
    },
  });

  /* ============ Equations, practicals and exam skills ============ */
  add('feq', {
    'Equations you are given': { more: [['How to use the sheet', ['Know which equations are given (for example v² − u² = 2as, Eₑ = ½ke², ΔE = mcΔθ, E = mL, F = BIl, pV = constant, Vp/Vs = np/ns) and which you must recall.', 'Even given equations need correct units and rearranging, so practise them.']]] },
  });
  add('frp', {
    'Specific heat capacity practical': { more: [['Method and tips', ['Measure the mass of the block; insert heater and thermometer; insulate; record the starting temperature; switch on and record the joulemeter reading and temperature; calculate c = ΔE ÷ (mΔθ).', 'Sources of error: energy lost to the surroundings; poor thermal contact (use oil in the thermometer hole).']]] },
    'Thermal insulation': { more: [['Method and tips', ['Wrap beakers of hot water with different materials (or different thicknesses); measure the temperature every few minutes; compare cooling curves.', 'Controls: same volume and starting temperature of water, same lid, same time.']]] },
    'Resistance': { more: [['Method and tips', ['Measure current and p.d. for different lengths of wire using crocodile clips on a metre ruler; R = V ÷ I; plot R against length (straight line through the origin).', 'Use a low current to stop the wire heating up and changing its resistance.']]] },
    'I–V characteristics practical': { more: [['Method and tips', ['Series circuit with a variable resistor, ammeter and the component, with a voltmeter across the component; record I for different V; reverse the supply for negative values; plot I against V.']]] },
    'Density practical': { more: [['Method and tips', ['Regular solid: measure with a ruler or vernier callipers. Irregular solid: displacement in a eureka can. Liquid: mass of a known volume using a measuring cylinder on a balance (zeroed).']]] },
    'Force and extension': { more: [['Method and tips', ['Clamp a spring next to a vertical ruler; add masses one at a time; measure extension at eye level; plot force against extension; find k from the gradient of the straight section.']]] },
    'Acceleration': { more: [['Method and tips', ['Trolley pulled by a hanging mass over a pulley; light gates or a ticker timer measure acceleration; move masses from the trolley to the hanger to change the force while keeping total mass constant.']]] },
    'Waves': { more: [['Method and tips', ['Ripple tank: measure wavelength over several waves with a strobe and ruler, frequency by counting waves in 10 s; v = fλ. String: vibration generator, measure the length of several loops to find λ.']]] },
    'Light': { more: [['Method and tips', ['Ray box and glass block on paper; draw round the block, mark rays with crosses, draw the normal, measure angles of incidence and refraction with a protractor.']]] },
    'Radiation and absorption': { more: [['Method and tips', ['Leslie cube filled with hot water; infrared detector at a fixed distance from each face; compare readings (matt black highest).']]] },
  });
  add('fsk', {
    'Calculations': { more: [['How to score full marks', ['Write the equation, substitute with units converted (kJ to J, cm to m, minutes to s), rearrange, give the answer with the unit and sensible significant figures.', 'Common conversions: 1 kW = 1000 W; 1 MJ = 1 000 000 J; 1 hour = 3600 s; 1 g = 0.001 kg.']]] },
    'Graphs': { more: [['How to score full marks', ['Gradients: use a large triangle; tangents for curves (HT). Areas under velocity–time graphs give distance (HT).', 'Plot points accurately, draw a line or smooth curve of best fit, label axes with units.']]] },
  });
})();
