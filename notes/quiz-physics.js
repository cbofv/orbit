/* Orbit: hand-written flashcards for Physics (AQA 8463).
   Every subtopic has its own multiple-choice questions. The three wrong answers are written for
   each question: believable mistakes of the same kind and length as the right answer. The last
   item is the reason, shown after answering. See README.md, "How the flashcards are written". */
(function () {
  /* Q(topic, { subtopic: [[question, right answer, wrong, wrong, wrong, why], …] }) */
  const Q = (topic, subs) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { quiz: v }])) });
  Q('fen', {
    'Energy stores and systems': [
      ['Which is an energy store?', 'Gravitational potential', 'Electrical work', 'Radiation', 'Heating', 'The others are transfer pathways.'],
      ['Which is a way energy is transferred?', 'Electrical work', 'Kinetic store', 'Chemical store', 'Elastic potential store', 'Pathways: mechanical, electrical, heating, radiation.'],
      ['A ball is thrown upwards. Which energy transfer happens as it rises?', 'Kinetic store → gravitational potential store', 'Gravitational potential store → kinetic store', 'Chemical store → elastic potential store', 'Thermal store → kinetic store', 'It slows as it rises.'],
      ['A car brakes. Where does its kinetic energy go?', 'Thermal store of the brakes and surroundings', 'Chemical store of the fuel', 'Gravitational potential store of the car', 'Elastic potential store of the tyres', 'Friction does work.'],
      ['How many joules are in 1 MJ?', '1 000 000 J', '1000 J', '100 000 J', '1 000 000 000 J', 'Mega = million.'],
      ['What is a system?', 'An object or group of objects being studied', 'Any electrical circuit', 'A store with no energy', 'The surroundings of an object', 'Energy is redistributed when it changes.']
    ],
    'Kinetic energy': [
      ['What is the kinetic energy equation?', 'Eₖ = ½mv²', 'Eₖ = mgh', 'Eₖ = ½ke²', 'Eₖ = mv', 'Learn this one.'],
      ['What happens to kinetic energy if speed doubles?', 'It quadruples', 'It doubles', 'It halves', 'It stays the same', 'Speed is squared: 2² = 4.'],
      ['What happens to kinetic energy if mass doubles?', 'It doubles', 'It quadruples', 'It halves', 'It stays the same', 'Directly proportional to mass.'],
      ['What is the kinetic energy of a 2 kg ball moving at 3 m/s?', '9 J', '6 J', '18 J', '3 J', '0.5 × 2 × 3² = 9.'],
      ['What unit must speed be in for Eₖ = ½mv²?', 'm/s', 'km/h', 'mph', 'm/s²', 'And mass in kg.']
    ],
    'Gravitational potential energy': [
      ['What is the GPE equation?', 'Eₚ = mgh', 'Eₚ = ½mv²', 'Eₚ = mcΔθ', 'Eₚ = Fd', 'Mass × g × height.'],
      ['What is g on Earth?', '9.8 N/kg', '98 N/kg', '1 N/kg', '0.98 N/kg', 'Use the value given.'],
      ['A 5 kg box is lifted 2 m (g = 10 N/kg). What GPE does it gain?', '100 J', '10 J', '50 J', '20 J', '5 × 10 × 2.'],
      ['When an object falls (no air resistance), what happens?', 'GPE lost = kinetic energy gained', 'GPE lost = thermal energy gained', 'Kinetic energy lost = GPE gained', 'Total energy decreases', 'Conservation of energy.'],
      ['Which height is used for GPE on a slope?', 'Vertical height change', 'Distance along the slope', 'Horizontal distance', 'Length of the slope + height', 'Only vertical counts.']
    ],
    'Elastic potential energy': [
      ['What is the elastic potential energy equation?', 'Eₑ = ½ke²', 'Eₑ = ke', 'Eₑ = ½mv²', 'Eₑ = mgh', 'e is extension.'],
      ['What does the spring constant k measure?', 'Force needed per metre of extension', 'Length of the spring', 'Energy stored per kilogram', 'Mass the spring can hold', 'Stiffer = bigger k.'],
      ['When is Eₑ = ½ke² valid?', 'Up to the limit of proportionality', 'Only for stiff springs', 'Only after the spring is permanently stretched', 'Only in a vacuum', 'Beyond it, it stops being linear.'],
      ['A spring with k = 100 N/m is stretched 0.1 m. What energy is stored?', '0.5 J', '5 J', '10 J', '1 J', '0.5 × 100 × 0.01.'],
      ['How is extension calculated?', 'New length − original length', 'Original length − new length', 'New length + original length', 'New length ÷ original length', 'In metres.']
    ],
    'Specific heat capacity': [
      ['What is specific heat capacity?', 'Energy to raise 1 kg by 1 °C', 'Energy to melt 1 kg', 'Energy to raise 1 g by 100 °C', 'Temperature of 1 kg of material', 'Units J/kg °C.'],
      ['What is the equation for thermal energy change?', 'ΔE = mcΔθ', 'E = mL', 'E = Pt', 'E = QV', 'Δθ is temperature change.'],
      ['Why does water heat up slowly?', 'It has a high specific heat capacity', 'It has a low specific heat capacity', 'It has a high density', 'It conducts heat well', 'About 4200 J/kg °C.'],
      ['How much energy heats 2 kg of water by 10 °C? (c = 4200 J/kg °C)', '84 000 J', '42 000 J', '8400 J', '840 000 J', '2 × 4200 × 10.'],
      ['A material with high specific heat capacity…', 'gives out more energy as it cools', 'heats up very quickly', 'always has high density', 'cannot store thermal energy', 'Useful for storage heaters.']
    ],
    'Power': [
      ['What is power?', 'Rate of energy transfer', 'Total energy transferred', 'Force × distance', 'Energy per kilogram', 'Measured in watts.'],
      ['What is 1 watt?', '1 joule per second', '1 joule per minute', '1 newton per metre', '1 coulomb per second', 'Amp is 1 C/s.'],
      ['A motor transfers 600 J in 30 s. What is its power?', '20 W', '18 000 W', '630 W', '570 W', 'P = E ÷ t.'],
      ['Two motors lift the same load to the same height. The more powerful one…', 'does it in less time', 'does more work', 'transfers less energy', 'lifts it higher', 'Same energy, less time.'],
      ['How many watts is 2.5 kW?', '2500 W', '250 W', '25 000 W', '25 W', 'kilo = 1000.']
    ],
    'Conservation of energy': [
      ['What does conservation of energy state?', 'Energy cannot be created or destroyed', 'Energy is always wasted', 'Energy can be made from nothing', 'Useful energy is always conserved', 'Only transferred, stored or dissipated.'],
      ['What is a closed system?', 'No energy enters or leaves', 'A system with no moving parts', 'A circuit that is switched off', 'A system with no thermal store', 'No net change in total energy.'],
      ['What does “dissipated” mean?', 'Spread out to surroundings, less useful', 'Destroyed completely', 'Stored in a chemical store', 'Transferred usefully', 'Usually as thermal energy.'],
      ['Why is no device 100% efficient?', 'Some energy is always dissipated', 'Energy is destroyed in devices', 'Devices create extra energy', 'Energy can’t be transferred', 'Usually by heating.']
    ],
    'Reducing wasted energy': [
      ['How does lubrication reduce wasted energy?', 'It reduces friction between moving parts', 'It insulates the parts', 'It increases air resistance', 'It cools the motor', 'Oil or grease.'],
      ['What does higher thermal conductivity mean?', 'Faster energy transfer by conduction', 'Slower energy transfer by conduction', 'More energy stored', 'Higher melting point', 'Metals are good conductors.'],
      ['How can a house cool more slowly?', 'Thicker walls with lower thermal conductivity', 'Thinner walls with higher thermal conductivity', 'Thicker walls with higher thermal conductivity', 'Thinner walls with lower thermal conductivity', 'Both factors matter.'],
      ['Which reduces energy wasted by vehicles?', 'Streamlining', 'Adding extra mass', 'Removing lubrication', 'Using thinner tyres only', 'Less air resistance.']
    ],
    'Efficiency': [
      ['What is the efficiency equation?', 'Useful output ÷ total input', 'Total input ÷ useful output', 'Useful output − total input', 'Wasted output ÷ total input', 'Can also use power.'],
      ['A motor uses 200 J and gives 150 J useful. What is its efficiency?', '75%', '25%', '133%', '50%', '150 ÷ 200.'],
      ['What unit does efficiency have?', 'None', 'Joules', 'Watts', 'J/s', 'It is a ratio.'],
      ['A device is 40% efficient with 500 J input. How much is wasted?', '300 J', '200 J', '40 J', '460 J', 'Useful = 200 J, so 300 J wasted.'],
      ['(HT) Which would improve efficiency?', 'Lubricating moving parts', 'Increasing friction', 'Removing insulation', 'Adding more mass', 'Less dissipated.']
    ],
    'Non-renewable resources': [
      ['Which is non-renewable?', 'Nuclear fuel', 'Biofuel', 'Geothermal', 'Hydro-electric', 'Plus coal, oil, gas.'],
      ['Which is an advantage of fossil fuels?', 'Reliable and can meet sudden demand', 'No carbon dioxide released', 'They will never run out', 'No waste is produced', 'Also relatively cheap.'],
      ['Which is a disadvantage of nuclear power?', 'Radioactive waste stays dangerous for a long time', 'It releases lots of carbon dioxide', 'It is unreliable in calm weather', 'It produces acid rain', 'Also high decommissioning costs.'],
      ['Burning coal releases sulfur dioxide. What does this cause?', 'Acid rain', 'Global dimming only', 'Ozone depletion', 'Radioactive waste', 'CO₂ causes climate change.']
    ],
    'Renewable resources': [
      ['Which is a disadvantage of wind power?', 'Unreliable: no electricity when not windy', 'Releases carbon dioxide', 'Produces radioactive waste', 'Will run out', 'Also visual and noise impact.'],
      ['Which renewable resource is reliable and predictable?', 'Tidal', 'Wind', 'Solar', 'Wave', 'Tides come twice a day.'],
      ['Why is geothermal not used much in the UK?', 'Only practical in volcanic areas', 'It releases too much CO₂', 'It is unreliable', 'It produces nuclear waste', 'E.g. Iceland uses it.'],
      ['What is a disadvantage of hydro-electric power?', 'Flooding a valley destroys habitats', 'It is unreliable', 'It is slow to start up', 'It releases sulfur dioxide', 'But reliable and quick to start.'],
      ['Why is biofuel described as “carbon neutral”?', 'The plants absorbed the CO₂ they release', 'It releases no CO₂ at all', 'It contains no carbon', 'It is made underground', 'In theory only.']
    ],
    'Trends in energy use': [
      ['What has happened to UK coal use recently?', 'Fallen sharply', 'Risen sharply', 'Stayed the same', 'Doubled', 'Wind and solar have grown.'],
      ['Why is the UK moving to renewables?', 'Concern about climate change', 'Renewables are always cheaper to build', 'Fossil fuels are banned', 'Renewables are always reliable', 'Also targets and supply.'],
      ['What can limit the switch to renewables?', 'Building costs and public opinion', 'Renewables produce too much CO₂', 'There is no wind in the UK', 'Science can’t identify problems', 'Political and economic factors.'],
      ['What has been the main energy resource over the past century?', 'Fossil fuels', 'Nuclear power', 'Wind power', 'Solar power', 'Still large but falling.']
    ]
  });
  Q('felec', {
    'Circuit symbols': [
      ['How must an ammeter be connected?', 'In series', 'In parallel', 'Across the cell', 'Either way', 'It measures current.'],
      ['How must a voltmeter be connected?', 'In parallel', 'In series', 'Before the switch', 'Next to the cell', 'Across a component.'],
      ['What does a diode do?', 'Lets current flow one way only', 'Stores charge', 'Changes resistance with light', 'Melts if current is too big', 'Triangle pointing at a bar.'],
      ['Which component’s resistance changes with temperature?', 'Thermistor', 'LDR', 'Diode', 'Fuse', 'LDR is light.'],
      ['What does a fuse do?', 'Melts if current is too big', 'Lets current flow one way only', 'Changes resistance with light', 'Measures potential difference', 'Breaks the circuit.']
    ],
    'Charge and current': [
      ['What is current?', 'Rate of flow of charge', 'Energy per unit charge', 'Opposition to current', 'Energy per second', 'In amperes.'],
      ['What is the charge equation?', 'Q = It', 'Q = VI', 'Q = V ÷ R', 'Q = Pt', 'Charge = current × time.'],
      ['A 2 A current flows for 10 s. How much charge flows?', '20 C', '5 C', '0.2 C', '12 C', '2 × 10.'],
      ['What is the unit of charge?', 'Coulomb (C)', 'Ampere (A)', 'Volt (V)', 'Ohm (Ω)', '1 A = 1 C/s.'],
      ['How does current vary in a single closed loop?', 'It is the same everywhere', 'It falls after each component', 'It is highest near the cell', 'It is zero after a resistor', 'Charge isn’t used up.']
    ],
    'Potential difference and resistance': [
      ['What is Ohm’s law equation?', 'V = IR', 'V = I ÷ R', 'V = IR²', 'V = Q ÷ t', 'Learn this.'],
      ['A 3 Ω resistor has 2 A through it. What is the p.d.?', '6 V', '1.5 V', '0.67 V', '5 V', '2 × 3.'],
      ['For a fixed p.d., what happens if resistance increases?', 'Current decreases', 'Current increases', 'Current stays the same', 'P.d. doubles', 'I = V ÷ R.'],
      ['How does wire length affect resistance?', 'Resistance is directly proportional to length', 'Longer wires have lower resistance', 'Length has no effect', 'Resistance is proportional to length²', 'Double length, double resistance.'],
      ['What is potential difference?', 'Energy transferred per unit charge', 'Charge flow per second', 'Opposition to current', 'Energy per unit time', 'Measured in volts.']
    ],
    'I–V characteristics': [
      ['What does the I–V graph of a fixed resistor look like?', 'Straight line through the origin', 'Curve that gets flatter', 'Flat until a threshold, then steep', 'Horizontal line', 'Constant resistance.'],
      ['Why does a filament lamp’s I–V graph curve?', 'Resistance increases as it heats up', 'Resistance decreases as it heats up', 'It only conducts one way', 'Current stays constant', 'Ions vibrate more.'],
      ['What does a diode’s I–V graph show?', 'Current flows in one direction only', 'Current is proportional to p.d.', 'Resistance increases with p.d.', 'Equal current both ways', 'Very high resistance in reverse.'],
      ['How do you find resistance from an I–V graph?', 'R = V ÷ I at one point', 'The gradient of the line', 'The area under the line', 'V × I at one point', 'Not the gradient.']
    ],
    'Thermistors and LDRs': [
      ['What happens to a thermistor’s resistance as temperature rises?', 'It decreases', 'It increases', 'It stays the same', 'It becomes infinite', 'Used in thermostats.'],
      ['What happens to an LDR’s resistance in brighter light?', 'It decreases', 'It increases', 'It stays the same', 'It reverses', 'Used in night lights.'],
      ['Which device uses an LDR?', 'Automatic street light', 'Fire alarm', 'Car engine temperature sensor', 'Thermostat', 'The others use thermistors.'],
      ['Which device uses a thermistor?', 'Thermostat', 'Burglar alarm beam', 'Automatic night light', 'Camera light meter', 'The others use LDRs.']
    ],
    'Series circuits': [
      ['How does current vary in a series circuit?', 'Same through every component', 'Shared between components', 'Highest in the biggest resistor', 'Zero after the first component', 'One loop.'],
      ['How is total resistance in series calculated?', 'R₁ + R₂', '1/R₁ + 1/R₂', 'R₁ × R₂', 'Smaller than either', 'Resistances add.'],
      ['Which component gets the biggest p.d. in series?', 'The one with the biggest resistance', 'The one with the smallest resistance', 'The one nearest the cell', 'They all get the same', 'V = IR with the same I.'],
      ['What happens if one bulb breaks in a series circuit?', 'All the bulbs go out', 'The others get brighter', 'Only that bulb goes out', 'The current increases', 'The loop is broken.'],
      ['A 6 V cell has two identical resistors in series. What is the p.d. across each?', '3 V', '6 V', '12 V', '2 V', 'Shared equally.']
    ],
    'Parallel circuits': [
      ['How does p.d. vary in a parallel circuit?', 'Same across each branch', 'Shared between branches', 'Highest in the biggest resistor', 'Zero in the second branch', 'Equals supply p.d.'],
      ['How does total resistance compare in parallel?', 'Less than the smallest resistor', 'More than the largest resistor', 'Equal to the sum of resistors', 'Equal to the largest resistor', 'More paths for current.'],
      ['What happens to total current if a resistor is added in parallel?', 'It increases', 'It decreases', 'It stays the same', 'It becomes zero', 'Total resistance falls.'],
      ['Which branch carries the biggest current?', 'The one with the smallest resistance', 'The one with the biggest resistance', 'The one furthest from the cell', 'They all carry the same', 'I = V ÷ R.'],
      ['Why are household appliances wired in parallel?', 'Each gets 230 V and can be switched separately', 'So they share the p.d. equally', 'To increase total resistance', 'To use less current overall', 'Independent control.']
    ]
  });
  Q('felec', {
    'Direct and alternating current': [
      ['What is the frequency of UK mains?', '50 Hz', '60 Hz', '230 Hz', '100 Hz', '60 Hz is the USA.'],
      ['What is the p.d. of UK mains?', 'About 230 V', 'About 110 V', 'About 12 V', 'About 400 000 V', 'a.c.'],
      ['What is alternating current?', 'Current that keeps reversing direction', 'Current that flows one way only', 'Current from a battery', 'Current that stays constant', 'Mains is a.c.'],
      ['How does d.c. look on an oscilloscope?', 'A flat horizontal line', 'A wave above and below zero', 'A vertical line', 'A series of spikes', 'Constant p.d.'],
      ['Which supplies direct current?', 'A battery', 'The mains socket', 'The National Grid', 'A power station generator', 'Cells give d.c.']
    ],
    'Mains electricity and the plug': [
      ['What colour is the live wire?', 'Brown', 'Blue', 'Green and yellow', 'Black', 'Carries 230 V.'],
      ['What colour is the neutral wire?', 'Blue', 'Brown', 'Green and yellow', 'Red', 'Completes the circuit.'],
      ['What does the earth wire do?', 'Safety: carries current only if there is a fault', 'Carries the supply p.d.', 'Completes the circuit normally', 'Melts if current is too big', 'Green and yellow.'],
      ['Which wire is the fuse connected to?', 'Live', 'Neutral', 'Earth', 'Any of them', 'Breaks the dangerous wire.'],
      ['Why is touching the live wire dangerous?', 'Large p.d. across your body drives a current through you', 'The wire is very hot and causes serious burns', 'It is at 0 V, so charge flows out of your body', 'It stores static charge that sparks onto your skin', 'You are at 0 V.']
    ],
    'Electrical power': [
      ['Which power equation uses current and p.d.?', 'P = VI', 'P = I²R', 'P = E ÷ t', 'P = QV', 'Learn this.'],
      ['A kettle uses 230 V and 10 A. What is its power?', '2300 W', '23 W', '240 W', '220 W', '230 × 10.'],
      ['What is P = I²R used for?', 'Power from current and resistance', 'Power from charge and time', 'Energy from power and time', 'Charge from current and time', 'Heating in wires.'],
      ['If current through a wire doubles, the heating effect…', 'quadruples', 'doubles', 'halves', 'stays the same', 'Current is squared.']
    ],
    'Energy transfers in appliances': [
      ['What is the equation for energy from power and time?', 'E = Pt', 'E = QV', 'E = VI', 'E = mcΔθ', 'Learn this.'],
      ['What is the equation for energy from charge and p.d.?', 'E = QV', 'E = Pt', 'E = IR', 'E = Q ÷ V', 'Learn this.'],
      ['A 2000 W heater runs for 60 s. How much energy does it transfer?', '120 000 J', '33 J', '2060 J', '1940 J', '2000 × 60.'],
      ['10 C of charge moves through a p.d. of 12 V. How much energy is transferred?', '120 J', '1.2 J', '22 J', '0.83 J', '10 × 12.'],
      ['What affects the energy an appliance transfers?', 'Its power and how long it is on', 'Only its colour', 'Only the plug type', 'Only its mass', 'E = Pt.']
    ],
    'The National Grid': [
      ['What do step-up transformers do?', 'Increase the p.d. for transmission', 'Decrease the p.d. for homes', 'Increase the current in cables', 'Change a.c. to d.c.', 'To about 400 000 V.'],
      ['Why is electricity transmitted at high p.d.?', 'Low current means less energy wasted heating cables', 'High current means less energy wasted', 'It travels faster', 'It makes cables cooler by increasing current', 'P = I²R.'],
      ['What do step-down transformers do?', 'Decrease the p.d. to about 230 V', 'Increase the p.d. to 400 000 V', 'Increase the power', 'Store energy', 'Safe for homes.'],
      ['What is the National Grid?', 'Cables and transformers linking power stations to consumers', 'A network of batteries storing energy for the whole country', 'The power stations that generate electricity in the UK', 'The wiring and sockets inside homes and other buildings', 'Nationwide system.']
    ],
    'Static charge': [
      ['What moves when insulators are rubbed together?', 'Electrons', 'Protons', 'Neutrons', 'Nuclei', 'Protons stay in the nucleus.'],
      ['An object gains electrons. What charge does it have?', 'Negative', 'Positive', 'Neutral', 'It depends on the material', 'Electrons are negative.'],
      ['What happens between two negatively charged objects?', 'They repel', 'They attract', 'Nothing', 'They swap charge instantly', 'Like charges repel.'],
      ['What causes sparking?', 'A large p.d. between a charged object and earth', 'Protons jumping across the gap', 'Rubbing two metals together', 'Neutrons moving through the air', 'Charge jumps the gap.']
    ],
    'Electric fields': [
      ['What is an electric field?', 'A region where a charge feels a force', 'A path for current to flow', 'A region with no charge', 'The area around a magnet', 'Around charged objects.'],
      ['Which way do field lines point?', 'Away from positive, towards negative', 'Away from negative, towards positive', 'In circles around the charge', 'Always upwards', 'Direction on a positive charge.'],
      ['Where is an electric field strongest?', 'Close to the charged object', 'Far from the charged object', 'Equally everywhere', 'Only at the surface of the earth', 'Field lines closer.'],
      ['How does a strong field cause sparking?', 'It ionises the air so it conducts', 'It heats the air until it burns', 'It removes protons from the air', 'It makes air an insulator', 'Charge then flows.']
    ]
  });
  Q('fpart', {
    'Density': [
      ['What is the density equation?', 'ρ = m ÷ V', 'ρ = V ÷ m', 'ρ = m × V', 'ρ = m ÷ V²', 'Learn this.'],
      ['A 200 g block has a volume of 50 cm³. What is its density?', '4 g/cm³', '0.25 g/cm³', '10 000 g/cm³', '150 g/cm³', '200 ÷ 50.'],
      ['Why are gases much less dense than solids?', 'Their particles are far apart', 'Their particles are smaller', 'Their particles have less mass', 'Their particles don’t move', 'About 1000 × less dense.'],
      ['When does an object float in water?', 'When it is less dense than water', 'When it is denser than water', 'When it is heavy', 'When it is a solid', 'Water is 1000 kg/m³.'],
      ['What is 1 g/cm³ in kg/m³?', '1000 kg/m³', '1 kg/m³', '100 kg/m³', '0.001 kg/m³', 'Water’s density.']
    ],
    'Changes of state': [
      ['What is sublimation?', 'Solid to gas directly', 'Gas to solid directly', 'Liquid to gas', 'Solid to liquid', 'E.g. dry ice.'],
      ['What happens to mass during a change of state?', 'It stays the same', 'It increases', 'It decreases', 'It depends on the state', 'Particles are conserved.'],
      ['Why is a change of state a physical change?', 'The material recovers its properties if reversed', 'A new substance forms with different properties', 'The particles break apart into separate atoms', 'Mass is lost as the particles change their size', 'Not chemical.'],
      ['How does boiling differ from evaporation?', 'Boiling happens throughout the liquid at the boiling point', 'Boiling only happens at the surface', 'Evaporation needs the boiling point', 'They are the same thing', 'Evaporation at the surface, any temperature.']
    ],
    'Internal energy': [
      ['What is internal energy?', 'Total kinetic and potential energy of the particles', 'Only the kinetic energy of the particles', 'Only the temperature of a substance', 'The energy needed to melt it', 'Both parts.'],
      ['What happens to particles when temperature rises?', 'They gain kinetic energy', 'They lose potential energy', 'They stop moving', 'They get larger', 'Move faster.'],
      ['During a change of state, what happens to temperature?', 'It stays the same', 'It rises steadily', 'It falls steadily', 'It doubles', 'Energy breaks bonds instead.'],
      ['Which part of internal energy increases when ice melts?', 'Potential energy', 'Kinetic energy', 'Gravitational energy', 'Chemical energy', 'Bonds are broken.']
    ],
    'Specific latent heat': [
      ['What is specific latent heat?', 'Energy to change state of 1 kg with no temperature change', 'Energy to raise 1 kg by 1 °C', 'Energy to boil 1 g of water', 'Temperature at which a substance melts', 'E = mL.'],
      ['What is latent heat of fusion?', 'Solid ↔ liquid', 'Liquid ↔ gas', 'Solid ↔ gas', 'Gas ↔ plasma', 'Vaporisation is liquid ↔ gas.'],
      ['How much energy melts 2 kg of ice? (L = 334 000 J/kg)', '668 000 J', '167 000 J', '334 002 J', '336 000 J', 'E = mL.'],
      ['What do flat sections on a heating graph show?', 'A change of state', 'The substance cooling', 'An error', 'The highest temperature', 'Energy breaks bonds.']
    ],
    'Particle motion in gases': [
      ['How do gas molecules move?', 'Randomly at high speeds', 'In straight lines in one direction', 'Only vibrating in place', 'Slowly in a regular pattern', 'Constant random motion.'],
      ['What causes gas pressure?', 'Molecules colliding with the container walls', 'Molecules colliding with each other only', 'Gravity pulling the gas down', 'The weight of the container', 'Each collision exerts a force.'],
      ['What happens to pressure if a gas is heated at constant volume?', 'It increases', 'It decreases', 'It stays the same', 'It becomes zero', 'Faster, harder, more frequent hits.'],
      ['Temperature of a gas is related to…', 'the average kinetic energy of its molecules', 'the size of its molecules', 'the mass of the container', 'the colour of the gas', 'Faster = hotter.']
    ],
    'Pressure in gases': [
      ['At constant temperature, what happens to pressure if volume increases?', 'It decreases', 'It increases', 'It stays the same', 'It doubles', 'Fewer collisions per second.'],
      ['What is the equation for a fixed mass of gas at constant temperature?', 'pV = constant', 'p ÷ V = constant', 'p + V = constant', 'p = V', 'p₁V₁ = p₂V₂.'],
      ['A gas at 100 kPa is squashed from 2 m³ to 1 m³. What is the new pressure?', '200 kPa', '50 kPa', '100 kPa', '400 kPa', '100 × 2 = p × 1.'],
      ['In which direction does gas pressure act on walls?', 'At right angles to the walls', 'Parallel to the walls', 'Only downwards', 'Only upwards', 'Net force on the wall.']
    ],
    'Increasing the pressure of a gas': [
      ['(HT) Why does a bike pump get warm?', 'Work is done on the gas, raising its temperature', 'Friction in the tyre heats the air', 'The gas expands and heats up', 'The pump absorbs heat from the air', 'Compressing a gas.'],
      ['(HT) What happens when you do work on a gas?', 'Its internal energy increases', 'Its internal energy decreases', 'Its mass increases', 'Its molecules get bigger', 'Temperature rises.'],
      ['(HT) What is work?', 'The transfer of energy by a force', 'The rate of energy transfer', 'Energy per unit charge', 'The total energy of particles', 'W = Fs.']
    ]
  });
  Q('fatom', {
    'Structure of the atom': [
      ['What is the approximate radius of an atom?', '1 × 10⁻¹⁰ m', '1 × 10⁻¹⁴ m', '1 × 10⁻³ m', '1 × 10⁻²⁰ m', 'The nucleus is about 1 × 10⁻¹⁴ m.'],
      ['How big is the nucleus compared with the atom?', 'Less than 1/10 000 of the radius', 'About half the radius', 'About 1/10 of the radius', 'The same size', 'Mostly empty space.'],
      ['Why is an atom neutral?', 'Equal numbers of protons and electrons', 'Equal numbers of protons and neutrons', 'Neutrons cancel the charge', 'Electrons have no charge', 'Charges +1 and −1 cancel.'],
      ['What are isotopes?', 'Same protons, different neutrons', 'Same neutrons, different protons', 'Same mass number, different elements', 'Different numbers of electrons', 'Same element.'],
      ['What is the mass number?', 'Protons + neutrons', 'Protons only', 'Electrons + protons', 'Neutrons only', 'Atomic number is protons.'],
      ['How is a positive ion formed?', 'An atom loses outer electrons', 'An atom gains electrons', 'An atom gains protons', 'An atom loses neutrons', 'Fewer negatives.']
    ],
    'Development of the model': [
      ['What was the plum pudding model?', 'A ball of positive charge with electrons embedded', 'A tiny positive nucleus with orbiting electrons', 'Electrons in fixed energy levels', 'Indivisible tiny solid spheres', 'After Thomson found the electron.'],
      ['What did most alpha particles do in the scattering experiment?', 'Passed straight through the gold foil', 'Bounced straight back', 'Were all absorbed by the foil', 'Turned into electrons', 'The atom is mostly empty space.'],
      ['Why were some alpha particles deflected back?', 'They hit a tiny, dense, positive nucleus', 'They hit electrons spread through the atom', 'The foil was too thick', 'They were attracted to a negative nucleus', 'Mass concentrated in the centre.'],
      ['What did Bohr suggest?', 'Electrons orbit at specific distances', 'The atom is a ball of positive charge', 'The nucleus contains neutrons', 'Atoms are indivisible spheres', 'Energy levels.'],
      ['Who provided evidence for neutrons?', 'Chadwick', 'Bohr', 'Thomson', 'Rutherford', 'About 20 years after the nucleus.'],
      ['Why do scientific models change?', 'New experimental evidence', 'Scientists vote on them', 'Old models are always wrong', 'Fashion', 'E.g. alpha scattering.']
    ],
    'Radioactive decay': [
      ['What is radioactive decay?', 'An unstable nucleus giving out radiation', 'An atom losing electrons', 'A nucleus absorbing radiation', 'A chemical reaction between atoms', 'Becomes more stable.'],
      ['What does “random” mean for decay?', 'You can’t predict which nucleus will decay next', 'Decay speeds up when heated', 'All nuclei decay at once', 'Decay follows a fixed timetable', 'Not affected by conditions.'],
      ['What is 1 becquerel?', '1 decay per second', '1 decay per minute', '1 joule per second', '1 sievert per hour', 'Activity unit.'],
      ['What is count rate?', 'Decays recorded per second by a detector', 'Total number of nuclei', 'Time for activity to halve', 'Dose absorbed by the body', 'E.g. Geiger–Müller tube.']
    ],
    'Alpha, beta and gamma': [
      ['What is an alpha particle?', 'Two protons and two neutrons', 'A high-speed electron', 'An electromagnetic wave', 'A single neutron', 'Like a helium nucleus.'],
      ['What stops alpha radiation?', 'A sheet of paper', 'A few mm of aluminium', 'Thick lead', 'Nothing', 'Or a few cm of air.'],
      ['What stops beta radiation?', 'A few mm of aluminium', 'A sheet of paper', 'A few cm of air', 'Nothing at all', 'Range about 1 m in air.'],
      ['Which radiation is the most ionising?', 'Alpha', 'Beta', 'Gamma', 'All equally', 'Shortest range.'],
      ['What is a beta particle?', 'A high-speed electron from the nucleus', 'An electron from the outer shell', 'Two protons and two neutrons', 'A gamma photon', 'A neutron turns into a proton.'],
      ['Which radiation has no mass and no charge?', 'Gamma', 'Alpha', 'Beta', 'Neutron', 'Electromagnetic wave.']
    ],
    'Nuclear equations': [
      ['In alpha decay, what happens to the mass number?', 'Falls by 4', 'Falls by 2', 'Stays the same', 'Rises by 1', 'Atomic number falls by 2.'],
      ['In beta decay, what happens to the atomic number?', 'Rises by 1', 'Falls by 1', 'Falls by 2', 'Stays the same', 'Neutron → proton.'],
      ['What changes in gamma emission?', 'Neither number changes', 'Mass number falls by 4', 'Atomic number rises by 1', 'Both numbers fall by 1', 'Just loses energy.'],
      ['Uranium-238 (atomic number 92) emits an alpha particle. What is made?', 'Mass 234, atomic number 90', 'Mass 238, atomic number 93', 'Mass 234, atomic number 92', 'Mass 236, atomic number 90', '238 − 4, 92 − 2.'],
      ['What is the symbol for a beta particle?', '⁰₋₁e', '⁴₂He', '¹₀n', '¹₁p', 'Mass 0, charge −1.']
    ],
    'Half-life': [
      ['What is half-life?', 'Time for the number of nuclei to halve', 'Half the time for all nuclei to decay', 'Time for activity to reach zero', 'Time for one nucleus to decay', 'Or count rate to halve.'],
      ['A sample has activity 800 Bq. What is it after 3 half-lives?', '100 Bq', '200 Bq', '400 Bq', '266 Bq', '800 → 400 → 200 → 100.'],
      ['(HT) What fraction remains after 4 half-lives?', '1/16', '1/8', '1/4', '1/32', '(½)⁴.'],
      ['Why can half-life be predicted if decay is random?', 'Large numbers of nuclei behave predictably', 'Each nucleus decays on a timetable', 'Scientists choose which nuclei decay', 'Decay is affected by temperature', 'Statistics.'],
      ['A count falls from 60 to 15 in 10 hours. What is the half-life?', '5 hours', '10 hours', '2.5 hours', '20 hours', 'Two half-lives.']
    ],
    'Contamination and irradiation': [
      ['What is irradiation?', 'Exposing an object to nuclear radiation', 'Radioactive atoms getting onto an object', 'An object becoming radioactive', 'Measuring background radiation', 'Doesn’t make it radioactive.'],
      ['What is contamination?', 'Radioactive atoms on or in other materials', 'Exposure to radiation from a distance', 'Shielding with lead', 'Radiation passing through an object', 'They keep decaying there.'],
      ['Why is contamination often more dangerous than irradiation?', 'The atoms keep decaying where they are', 'Contamination uses stronger radiation', 'Irradiation makes objects radioactive', 'Contamination only lasts seconds', 'Exposure continues.'],
      ['Which is a precaution against radiation?', 'Using tongs and keeping your distance', 'Holding the source close', 'Removing lead shielding', 'Increasing exposure time', 'Also gloves and shielding.'],
      ['Why is peer review important for radiation research?', 'Findings are checked by other scientists', 'It makes research quicker', 'It keeps results secret', 'It removes all risk', 'Shared and checked.']
    ]
  });
  Q('fatom', {
    'Background radiation': [
      ['Which is a natural source of background radiation?', 'Radon gas from rocks', 'Medical X-rays', 'Nuclear weapons fallout', 'Nuclear accidents', 'Also cosmic rays.'],
      ['Which is a man-made source of background radiation?', 'Medical X-rays', 'Cosmic rays', 'Radon gas', 'Granite rocks', 'Also fallout.'],
      ['Why might a pilot get a higher dose?', 'More cosmic rays at high altitude', 'Engines give off radiation', 'Planes are made of granite', 'Fuel is radioactive', 'Occupation matters.'],
      ['What unit is radiation dose measured in?', 'Sieverts', 'Becquerels', 'Grays per second', 'Coulombs', '1000 mSv = 1 Sv.'],
      ['How do you correct readings for background radiation?', 'Subtract the background count from each reading', 'Add the background count to each reading', 'Double each reading', 'Ignore it', 'Measure it first.']
    ],
    'Uses of nuclear radiation': [
      ['Why are gamma emitters used as medical tracers?', 'Gamma passes out of the body and is weakly ionising', 'Gamma is strongly ionising so it shows up clearly', 'Gamma has a long half-life so it can be traced for years', 'Gamma is stopped by skin so it stays in the body', 'Detected outside.'],
      ['What half-life should a medical tracer have?', 'Short (hours)', 'Very long (years)', 'Millions of years', 'Zero', 'Doesn’t stay active in the body.'],
      ['What is radiotherapy?', 'Using radiation to kill cancer cells', 'Using radiation to detect broken bones', 'Using radiation to power pacemakers', 'Using radiation to sterilise food', 'Gamma beams or implants.'],
      ['Why are radiation treatments still used despite the risk?', 'Benefits usually outweigh the small risk', 'There is no risk', 'They are cheap', 'They never damage healthy cells', 'Evaluate risk and benefit.']
    ],
    'Nuclear fission': [
      ['What is nuclear fission?', 'Splitting a large, unstable nucleus', 'Joining two light nuclei', 'An electron leaving an atom', 'Radioactive decay by alpha emission', 'E.g. uranium-235.'],
      ['What usually triggers fission?', 'Absorbing a neutron', 'Absorbing an electron', 'Heating the nucleus', 'Emitting a proton', 'Spontaneous fission is rare.'],
      ['What are the products of fission?', 'Two smaller nuclei, 2–3 neutrons and gamma rays', 'One heavier nucleus and energy', 'Helium nuclei only', 'Electrons and protons', 'Plus energy.'],
      ['What is a chain reaction?', 'Released neutrons cause more fissions', 'Nuclei join one after another', 'Electrons are released continuously', 'Alpha particles cause more decays', 'Controlled in reactors.'],
      ['What is the difference between a reactor and a nuclear weapon?', 'The chain reaction is controlled in a reactor', 'Reactors use fusion', 'Weapons don’t use neutrons', 'Reactors don’t release energy', 'Uncontrolled = explosion.']
    ],
    'Nuclear fusion': [
      ['What is nuclear fusion?', 'Joining two light nuclei into a heavier one', 'Splitting a heavy nucleus', 'Absorbing a neutron', 'Emitting a gamma ray', 'Powers stars.'],
      ['What powers stars?', 'Fusion', 'Fission', 'Burning fuel', 'Radioactive decay', 'Hydrogen to helium.'],
      ['Why does fusion need very high temperatures and pressures?', 'To overcome repulsion between positive nuclei', 'To split the heavy nuclei into smaller ones', 'To release the neutrons trapped in the nuclei', 'To stop the reaction getting out of control', 'Electrostatic repulsion.'],
      ['Why isn’t fusion used in power stations yet?', 'It is very hard to achieve and contain', 'It produces too much CO₂', 'It uses rare uranium', 'It releases no energy', 'Research continues.']
    ]
  });
  Q('fforce', {
    'Scalars and vectors': [
      ['What is a vector?', 'A quantity with magnitude and direction', 'A quantity with magnitude only', 'A quantity with direction only', 'A quantity with no units', 'E.g. velocity.'],
      ['Which is a scalar?', 'Speed', 'Velocity', 'Force', 'Displacement', 'No direction.'],
      ['Which is a vector?', 'Acceleration', 'Mass', 'Energy', 'Temperature', 'Has direction.'],
      ['What does the length of a vector arrow show?', 'Magnitude', 'Direction', 'Time', 'Mass', 'The way it points shows direction.'],
      ['What does a velocity of −5 m/s mean?', '5 m/s in the opposite direction', 'Slowing down by 5 m/s', 'Speed below zero', 'Not moving', 'Sign shows direction.']
    ],
    'Contact and non-contact forces': [
      ['Which is a non-contact force?', 'Magnetic force', 'Friction', 'Tension', 'Air resistance', 'Also gravity and electrostatic.'],
      ['Which is a contact force?', 'Normal contact force', 'Gravitational force', 'Electrostatic force', 'Magnetic force', 'Objects touch.'],
      ['What is tension?', 'Pulling force in a stretched rope', 'Push of a surface on an object', 'Force opposing motion through air', 'Attraction between masses', 'Contact force.'],
      ['Which way does the normal contact force act?', 'At right angles to the surface', 'Parallel to the surface', 'In the direction of motion', 'Always downwards', 'Surface pushes back.'],
      ['Which way does friction act?', 'Against the direction of motion', 'In the direction of motion', 'Always upwards', 'At right angles to motion', 'Opposes movement.']
    ],
    'Weight and gravity': [
      ['What is the weight equation?', 'W = mg', 'W = Fs', 'W = m ÷ g', 'W = ½mv²', 'Learn this.'],
      ['What is the weight of a 60 kg person on Earth? (g = 9.8 N/kg)', '588 N', '60 N', '6.1 N', '69.8 N', '60 × 9.8.'],
      ['How does mass change on the Moon?', 'It stays the same', 'It decreases', 'It increases', 'It becomes zero', 'Weight decreases.'],
      ['What is the centre of mass?', 'The point where weight can be thought to act', 'The heaviest part of an object', 'The middle of the base', 'The point of contact with the ground', 'Single point.'],
      ['What is weight measured with?', 'A newtonmeter', 'A metre rule', 'An ammeter', 'A top-pan balance', 'Calibrated spring balance.']
    ],
    'Resultant forces': [
      ['What is a resultant force?', 'A single force with the same effect as all the forces', 'The biggest force acting', 'The sum of all forces in any direction', 'A force that always causes motion', 'Combine them.'],
      ['Forces of 10 N left and 4 N right act on a box. What is the resultant?', '6 N left', '14 N left', '6 N right', '14 N right', 'Subtract.'],
      ['What happens when forces are balanced?', 'Stays still or moves at constant velocity', 'It always stays completely still', 'It accelerates in the direction of the bigger force', 'It slows down steadily until it stops', 'Resultant = 0.'],
      ['What does an unbalanced force cause?', 'Acceleration', 'Constant velocity', 'No change', 'Equilibrium', 'Speed up, slow down or turn.'],
      ['(HT) What shows equilibrium on a vector diagram?', 'Arrows form a closed triangle', 'Arrows point the same way', 'Arrows are all vertical', 'Arrows form an open line', 'Zero resultant.']
    ],
    'Work done': [
      ['What is the work done equation?', 'W = Fs', 'W = mg', 'W = Pt', 'W = F ÷ s', 'Force × distance.'],
      ['A 20 N force pushes a box 5 m. How much work is done?', '100 J', '4 J', '25 J', '15 J', '20 × 5.'],
      ['What is 1 joule?', '1 N moving an object 1 m', '1 N for 1 second', '1 kg moving 1 m', '1 W for 1 minute', '1 J = 1 N m.'],
      ['What happens to work done against friction?', 'Energy goes to thermal store', 'Energy is destroyed', 'Energy goes to the kinetic store', 'Energy goes to the chemical store', 'Things get warmer.']
    ],
    'Elasticity': [
      ['What is elastic deformation?', 'Returns to original shape when forces are removed', 'The object stays permanently stretched when forces are removed', 'The object breaks as soon as a force is applied', 'The object gets shorter when it is pulled at both ends', 'Inelastic doesn’t return.'],
      ['What is Hooke’s law equation?', 'F = ke', 'F = ma', 'F = ½ke²', 'F = mg', 'Force = k × extension.'],
      ['A spring with k = 50 N/m is stretched 0.2 m. What force is needed?', '10 N', '250 N', '0.004 N', '50.2 N', '50 × 0.2.'],
      ['What happens beyond the limit of proportionality?', 'Extension is no longer proportional to force', 'The spring snaps immediately', 'Extension becomes zero', 'k doubles', 'Graph curves.'],
      ['Why is more than one force needed to stretch a spring?', 'Otherwise it would just move, not deform', 'One force is too weak', 'Springs only respond to gravity', 'To balance the spring constant', 'Pulled at both ends.']
    ],
    'Moments': [
      ['What is the moment equation?', 'M = Fd', 'M = F ÷ d', 'M = mv', 'M = Fd²', 'Force × perpendicular distance.'],
      ['A 10 N force acts 0.5 m from a pivot. What is the moment?', '5 N m', '20 N m', '10.5 N m', '0.05 N m', '10 × 0.5.'],
      ['What is the principle of moments?', 'Balanced: clockwise moments = anticlockwise moments', 'Clockwise moments are always bigger', 'Moments only act clockwise', 'Forces must be equal on both sides', 'Total moments.'],
      ['How can you increase a moment?', 'Apply the force further from the pivot', 'Move the force closer to the pivot', 'Use a smaller force', 'Push towards the pivot', 'Long spanners help.'],
      ['How is the distance for a moment measured?', 'Perpendicular from pivot to line of force', 'Along the object', 'From the end of the object', 'Vertically to the ground', 'At right angles.']
    ],
    'Levers and gears': [
      ['How does a lever act as a force multiplier?', 'Small effort far from pivot moves a large load near it', 'Large effort near pivot moves a small load', 'It reduces the load’s weight', 'It removes friction', 'Moments.'],
      ['A small gear drives a large gear. What does the large gear do?', 'Turns slower with a bigger moment', 'Turns faster with a bigger moment', 'Turns faster with a smaller moment', 'Turns at the same speed', 'Used in low gear.'],
      ['How do two meshed gears turn?', 'In opposite directions', 'In the same direction', 'One turns, the other stays still', 'At the same speed always', 'Teeth push each other.'],
      ['Which is a lever?', 'Wheelbarrow', 'Pulley', 'Ramp', 'Wedge', 'Also crowbar, scissors.']
    ],
    'Pressure in fluids': [
      ['What is the pressure equation?', 'p = F ÷ A', 'p = F × A', 'p = A ÷ F', 'p = mg', '1 Pa = 1 N/m².'],
      ['A 100 N force acts on 2 m². What is the pressure?', '50 Pa', '200 Pa', '102 Pa', '0.02 Pa', '100 ÷ 2.'],
      ['In which direction does fluid pressure act?', 'At right angles to any surface', 'Only downwards', 'Only upwards', 'Parallel to surfaces', 'Normal to surfaces.'],
      ['(HT) What is the pressure from a column of liquid?', 'p = hρg', 'p = F ÷ A only', 'p = mgh', 'p = ρ ÷ h', 'Height × density × g.'],
      ['(HT) Why does pressure increase with depth?', 'More liquid above pushing down', 'Water gets denser deeper', 'Temperature falls with depth', 'Gravity is stronger deeper', 'Weight of liquid above.']
    ],
    'Upthrust and atmospheric pressure': [
      ['(HT) What causes upthrust?', 'Greater pressure on the bottom than the top', 'Air trapped inside the object', 'The object’s weight', 'Surface tension', 'Pressure increases with depth.'],
      ['(HT) What is the upthrust equal to?', 'Weight of fluid displaced', 'Weight of the object', 'Mass of the object', 'Volume of the object', 'Archimedes.'],
      ['(HT) When does an object float?', 'Upthrust equals its weight', 'Upthrust is less than its weight', 'Its weight is zero', 'It is denser than the fluid', 'Balanced.'],
      ['Why is atmospheric pressure lower at high altitude?', 'Less air above, so fewer collisions', 'The air is hotter', 'Gravity is stronger', 'Air is denser higher up', 'Air thins with height.'],
      ['What causes atmospheric pressure?', 'Air molecules colliding with surfaces', 'Sunlight on the ground', 'Clouds pushing down', 'The Earth spinning', 'About 100 000 Pa at sea level.']
    ]
  });
  Q('fforce', {
    'Distance, displacement, speed and velocity': [
      ['What is displacement?', 'Straight-line distance with a direction', 'Total distance travelled', 'Speed in a direction', 'Distance per second', 'A vector.'],
      ['What is the speed equation?', 's = vt', 's = v ÷ t', 's = t ÷ v', 's = ½vt²', 'Distance = speed × time.'],
      ['What is a typical walking speed?', '1.5 m/s', '15 m/s', '0.15 m/s', '6 m/s', 'Cycling about 6 m/s.'],
      ['A car travels 300 m in 20 s. What is its average speed?', '15 m/s', '6000 m/s', '280 m/s', '0.07 m/s', '300 ÷ 20.'],
      ['Why does an object moving in a circle at constant speed have a changing velocity?', 'Its direction keeps changing', 'Its speed keeps changing', 'Its mass keeps changing', 'It has no velocity', 'Velocity is a vector.'],
      ['What is the speed of sound in air?', 'About 330 m/s', 'About 3 × 10⁸ m/s', 'About 33 m/s', 'About 3300 m/s', 'Light is 3 × 10⁸ m/s.']
    ],
    'Acceleration': [
      ['What is acceleration?', 'Rate of change of velocity', 'Rate of change of distance', 'Speed in a direction', 'Force per unit mass only', 'In m/s².'],
      ['A car goes from 0 to 20 m/s in 10 s. What is its acceleration?', '2 m/s²', '200 m/s²', '0.5 m/s²', '10 m/s²', '20 ÷ 10.'],
      ['What is the free-fall acceleration near Earth?', 'About 9.8 m/s²', 'About 1.6 m/s²', 'About 98 m/s²', 'About 0.98 m/s²', 'Same as g.'],
      ['What is the equation for uniform acceleration?', 'v² − u² = 2as', 'v − u = 2as', 'v² + u² = as', 'v = u + 2as', 'Given on the sheet.'],
      ['What is deceleration?', 'Negative acceleration (slowing down)', 'Speeding up', 'Constant speed', 'Changing direction only', 'Slowing.']
    ],
    'Distance–time graphs': [
      ['What does the gradient of a distance–time graph show?', 'Speed', 'Acceleration', 'Distance travelled', 'Time taken', 'Steeper = faster.'],
      ['What does a horizontal line on a distance–time graph mean?', 'Stationary', 'Constant speed', 'Accelerating', 'Decelerating', 'Distance isn’t changing.'],
      ['What does a curve getting steeper show?', 'Accelerating', 'Decelerating', 'Constant speed', 'Stationary', 'Speed increasing.'],
      ['(HT) How do you find speed at a point on a curve?', 'Gradient of a tangent at that point', 'Area under the curve', 'Read the distance value', 'Divide total distance by total time', 'Tangent.']
    ],
    'Velocity–time graphs': [
      ['What does the gradient of a velocity–time graph show?', 'Acceleration', 'Speed', 'Distance', 'Force', 'Steeper = bigger acceleration.'],
      ['(HT) What does the area under a velocity–time graph show?', 'Distance travelled', 'Acceleration', 'Speed', 'Time', 'Rectangles and triangles.'],
      ['What does a horizontal line on a velocity–time graph mean?', 'Constant velocity', 'Stationary', 'Accelerating', 'Decelerating', 'Zero acceleration.'],
      ['What does a negative gradient show?', 'Decelerating', 'Accelerating', 'Constant velocity', 'Moving backwards at constant speed', 'Slowing down.'],
      ['(HT) A car accelerates from 0 to 10 m/s in 4 s. How far does it travel?', '20 m', '40 m', '2.5 m', '10 m', 'Triangle: ½ × 4 × 10.']
    ],
    'Terminal velocity': [
      ['What happens to air resistance as a falling object speeds up?', 'It increases', 'It decreases', 'It stays the same', 'It disappears', 'Drag grows with speed.'],
      ['When is terminal velocity reached?', 'Air resistance equals weight', 'Weight is greater than air resistance', 'Air resistance is zero', 'The object hits the ground', 'Resultant force zero.'],
      ['Why does a parachute reduce terminal velocity?', 'It increases surface area and drag', 'It reduces the weight', 'It reduces gravity', 'It makes the person lighter', 'Lower speed needed to balance weight.'],
      ['What is the acceleration at the start of a fall?', 'About 9.8 m/s²', 'Zero', 'About 1 m/s²', 'It is negative', 'No air resistance yet.'],
      ['Why does acceleration decrease as a skydiver falls?', 'The resultant force gets smaller', 'Weight increases', 'Mass decreases', 'Gravity gets weaker', 'Drag grows.']
    ],
    'Newton’s first law': [
      ['What does Newton’s first law say?', 'Zero resultant force: velocity stays the same', 'Force = mass × acceleration', 'Every action has an equal opposite reaction', 'Objects always slow down', 'Stays still or keeps moving.'],
      ['A car moves at constant velocity. What can you say about the forces?', 'Driving force equals resistive forces', 'Driving force is bigger', 'There are no forces', 'Resistive forces are bigger', 'Balanced.'],
      ['(HT) What is inertia?', 'Tendency to keep the same motion', 'The force of gravity', 'Resistance to air', 'A type of energy', 'Resists change.'],
      ['What is needed to change an object’s velocity?', 'A resultant force', 'Balanced forces', 'No forces at all', 'Constant speed', 'Change speed or direction.']
    ],
    'Newton’s second law': [
      ['What is the equation for Newton’s second law?', 'F = ma', 'F = mv', 'F = m ÷ a', 'F = ke', 'Learn this.'],
      ['What force gives a 1000 kg car an acceleration of 2 m/s²?', '2000 N', '500 N', '1002 N', '0.002 N', '1000 × 2.'],
      ['What is 1 newton?', 'Force giving 1 kg an acceleration of 1 m/s²', 'Force of gravity on 1 kg', 'Force needed to move 1 kg 1 m', 'Weight of 100 g', 'Definition.'],
      ['(HT) What is inertial mass?', 'How hard it is to change velocity', 'The weight of an object', 'The force on 1 kg', 'The mass on the Moon', 'm = F ÷ a.'],
      ['How does acceleration change if force doubles (same mass)?', 'It doubles', 'It halves', 'It quadruples', 'It stays the same', 'Proportional.']
    ],
    'Newton’s third law': [
      ['What does Newton’s third law say?', 'Interacting objects exert equal and opposite forces', 'Force equals mass times acceleration', 'Objects stay at rest unless forced', 'Forces always balance on one object', 'Pairs.'],
      ['When you walk, what pushes you forward?', 'The ground pushing on your foot', 'Your foot pushing the ground', 'Gravity pulling you', 'Air resistance', 'Reaction force.'],
      ['Why are weight and normal contact force on a book NOT a Newton’s third law pair?', 'They act on the same object', 'They are different sizes', 'They act in the same direction', 'One is a vector', 'Pairs act on different objects.'],
      ['How does a rocket move forward?', 'It pushes gas back; gas pushes it forward', 'Air pushes it from behind', 'Gravity pulls it upward', 'The gas pulls it forward', 'Third law.']
    ],
    'Stopping distances': [
      ['What is stopping distance?', 'Thinking distance + braking distance', 'Braking distance only', 'Thinking distance − braking distance', 'Reaction time × braking distance', 'Two parts.'],
      ['What affects thinking distance?', 'Tiredness, alcohol and speed', 'Icy or wet roads', 'Worn tyres and brakes', 'The mass of the car', 'Reaction time.'],
      ['What affects braking distance?', 'Wet roads and worn tyres', 'Tiredness', 'Drugs', 'Distraction', 'Grip and brakes.'],
      ['What is a typical reaction time?', '0.2–0.9 s', '2–9 s', '0.01–0.02 s', '5–10 s', 'Varies by person.'],
      ['What happens to kinetic energy when a car brakes?', 'Transferred to thermal store of brakes', 'Destroyed', 'Transferred to chemical store', 'Turned into GPE', 'Friction does work.'],
      ['Why can large decelerations be dangerous?', 'Brakes overheat or the vehicle skids', 'The engine stops', 'Tyres inflate', 'Thinking distance increases', 'Loss of control.']
    ],
    'Momentum': [
      ['(HT) What is the momentum equation?', 'p = mv', 'p = ma', 'p = F ÷ A', 'p = ½mv²', 'Mass × velocity.'],
      ['(HT) What is the momentum of a 2 kg ball at 5 m/s?', '10 kg m/s', '2.5 kg m/s', '25 kg m/s', '7 kg m/s', '2 × 5.'],
      ['(HT) What momentum does a stationary object have?', 'Zero', 'Equal to its mass', 'Equal to its weight', 'It depends on height', 'v = 0.'],
      ['(HT) Why is momentum a vector?', 'It has direction (same as velocity)', 'It has no units', 'It depends on mass only', 'It is always positive', 'Choose a positive direction.']
    ],
    'Conservation of momentum': [
      ['(HT) What does conservation of momentum state?', 'Total momentum before = total momentum after', 'Momentum always increases', 'Kinetic energy is always conserved', 'Momentum is destroyed in collisions', 'In a closed system.'],
      ['(HT) Why does a gun recoil?', 'Total momentum stays zero', 'The bullet pushes air back', 'Gravity pulls the gun', 'The gun is lighter than the bullet', 'Equal and opposite momentum.'],
      ['(HT) A 1 kg trolley at 4 m/s hits a stationary 1 kg trolley and they stick. What is their speed?', '2 m/s', '4 m/s', '8 m/s', '1 m/s', '4 ÷ 2.'],
      ['(HT) In an explosion from rest, total momentum before is…', 'zero', 'the mass of the object', 'positive', 'infinite', 'Parts move opposite ways.']
    ],
    'Changes in momentum': [
      ['(HT) What is the equation linking force and change in momentum?', 'F = mΔv ÷ Δt', 'F = mv × t', 'F = Δt ÷ mΔv', 'F = mΔv × Δt', 'Same as F = ma.'],
      ['(HT) How do air bags reduce injury?', 'Increase the time to stop, reducing force', 'Reduce the change in momentum', 'Increase the force', 'Stop the car faster', 'Longer time.'],
      ['(HT) Which safety feature works by increasing collision time?', 'Crumple zones', 'Brake lights', 'Headlights', 'Speedometer', 'Also seat belts, helmets.'],
      ['(HT) The same momentum change over a longer time gives…', 'a smaller force', 'a bigger force', 'the same force', 'no force', 'F = Δp ÷ Δt.']
    ]
  });
  Q('fwave', {
    'Transverse and longitudinal waves': [
      ['What do waves transfer?', 'Energy, not matter', 'Matter, not energy', 'Both energy and matter', 'Neither', 'Cork bobs in place.'],
      ['In a transverse wave, how do the oscillations move?', 'At right angles to energy transfer', 'Parallel to energy transfer', 'In circles around the wave', 'Only forwards', 'E.g. light.'],
      ['Which is a longitudinal wave?', 'Sound in air', 'Light', 'Ripples on water', 'Radio waves', 'Also P-waves.'],
      ['What are compressions?', 'Regions where particles are squashed together', 'Regions where particles are spread out', 'The highest points of a wave', 'The distance between waves', 'Rarefactions are spread out.'],
      ['Which shows that water waves don’t carry matter forward?', 'A cork bobs up and down but stays in place', 'Ripples spread out in circles', 'Waves reflect off the side', 'The water level stays the same', 'Ripple tank evidence.']
    ],
    'Properties of waves': [
      ['What is amplitude?', 'Maximum displacement from rest position', 'Distance between two crests', 'Number of waves per second', 'Time for one wave', 'Bigger = more energy.'],
      ['What is wavelength?', 'Distance from one point to the same point on the next wave', 'The maximum height of a wave from its rest position', 'The number of waves passing a point every second', 'The time taken for one complete wave to pass a point', 'Symbol λ.'],
      ['What is the wave speed equation?', 'v = fλ', 'v = f ÷ λ', 'v = λ ÷ f', 'v = 1 ÷ f', 'Learn this.'],
      ['A wave has frequency 50 Hz and wavelength 2 m. What is its speed?', '100 m/s', '25 m/s', '52 m/s', '0.04 m/s', '50 × 2.'],
      ['A wave has frequency 4 Hz. What is its period?', '0.25 s', '4 s', '0.4 s', '40 s', 'T = 1 ÷ f.'],
      ['What is 1 Hz?', '1 wave per second', '1 metre per second', '1 second per wave', '1 wave per metre', 'Frequency unit.']
    ],
    'Reflection and refraction': [
      ['What is the law of reflection?', 'Angle of incidence = angle of reflection', 'Angle of incidence = angle of refraction', 'Angle of reflection is always 90°', 'Angles add up to 180°', 'From the normal.'],
      ['What is the normal?', 'A line at right angles to the surface', 'A line along the surface', 'The path of the reflected ray', 'The angle of incidence', 'Measure angles from it.'],
      ['What happens when light enters glass from air at an angle?', 'It bends towards the normal', 'It bends away from the normal', 'It speeds up', 'It doesn’t change direction', 'It slows down.'],
      ['Why does refraction happen?', 'The wave changes speed', 'The wave changes frequency', 'The wave is absorbed', 'The wave changes amplitude', 'At a boundary.'],
      ['What stays the same when a wave refracts?', 'Frequency', 'Wavelength', 'Speed', 'Direction', 'Wavelength changes.'],
      ['What happens to a ray hitting a boundary along the normal?', 'Changes speed but not direction', 'Bends towards the normal', 'Bends away from the normal', 'Is totally reflected', 'At 90°.']
    ],
    'Sound waves': [
      ['(HT) Why can’t sound travel through a vacuum?', 'It needs particles to vibrate', 'It is a transverse wave', 'It travels too fast', 'It is absorbed by light', 'Needs a medium.'],
      ['(HT) What is the range of human hearing?', '20 Hz to 20 kHz', '2 Hz to 2 kHz', '200 Hz to 200 kHz', '20 kHz to 200 kHz', 'Ultrasound is above.'],
      ['(HT) In which medium does sound travel fastest?', 'Solids', 'Liquids', 'Gases', 'A vacuum', 'Slowest in gases.'],
      ['What does a higher frequency sound like?', 'Higher pitch', 'Louder', 'Quieter', 'Lower pitch', 'Amplitude = loudness.'],
      ['What makes a sound louder?', 'Bigger amplitude', 'Higher frequency', 'Shorter wavelength', 'Lower frequency', 'More energy.']
    ],
    'Ultrasound and seismic waves': [
      ['(HT) What is ultrasound?', 'Sound above 20 kHz', 'Sound below 20 Hz', 'An EM wave', 'Very loud sound', 'Too high to hear.'],
      ['(HT) Why can ultrasound be used for imaging?', 'It is partly reflected at boundaries between materials', 'It is fully absorbed by skin', 'It passes through bones without reflecting', 'It is ionising', 'Echoes timed.'],
      ['(HT) Which seismic waves cannot travel through liquids?', 'S-waves', 'P-waves', 'Both P- and S-waves', 'Neither', 'S-waves are transverse.'],
      ['(HT) What evidence shows the outer core is liquid?', 'An S-wave shadow zone', 'P-waves travel faster in it', 'Earthquakes happen near it', 'Ultrasound reflects from it', 'S-waves don’t pass through.'],
      ['(HT) What type of wave is a P-wave?', 'Longitudinal', 'Transverse', 'Electromagnetic', 'Ultrasound', 'Travels through solids and liquids.']
    ],
    'The electromagnetic spectrum': [
      ['What is the order of the EM spectrum (longest wavelength first)?', 'Radio, micro, IR, visible, UV, X-ray, gamma', 'Gamma, X-ray, UV, visible, IR, micro, radio', 'Radio, IR, micro, visible, UV, gamma, X-ray', 'Micro, radio, IR, visible, X-ray, UV, gamma', 'Frequency increases to gamma.'],
      ['What is the speed of all EM waves in a vacuum?', '3 × 10⁸ m/s', '330 m/s', '3 × 10⁶ m/s', '3 × 10¹⁰ m/s', 'Same for all.'],
      ['Which EM wave has the highest frequency?', 'Gamma rays', 'Radio waves', 'Visible light', 'Ultraviolet', 'Also most energy.'],
      ['Which colour of visible light has the longest wavelength?', 'Red', 'Violet', 'Green', 'Blue', 'Violet is shortest.'],
      ['What type of wave are all EM waves?', 'Transverse', 'Longitudinal', 'Seismic', 'Mechanical', 'Transfer energy.']
    ],
    'Uses of EM waves': [
      ['Which EM wave is used for satellite communications?', 'Microwaves', 'Radio waves', 'Infrared', 'Ultraviolet', 'Pass through the atmosphere.'],
      ['What are X-rays used for?', 'Imaging broken bones', 'Cooking food', 'Fibre optic communication', 'Security marking', 'Also airport security.'],
      ['What are gamma rays used for?', 'Sterilising medical equipment', 'TV broadcasting', 'Infrared cameras', 'Sun tanning', 'Also cancer treatment.'],
      ['Which EM wave is used in fibre optics?', 'Visible light', 'Microwaves', 'X-rays', 'Radio waves', 'Reflects along fibres.'],
      ['Why are radio waves used for broadcasting?', 'Long wavelengths travel far and diffract around hills', 'They have the most energy, so the signal is strong', 'They are ionising, so they carry more information', 'They are absorbed by water, so they don’t spread far', 'Reach far.'],
      ['Which is a use of ultraviolet?', 'Security marking', 'Satellite communication', 'Imaging bones', 'Electric heaters', 'Fluorescence.']
    ],
    'Dangers of EM waves': [
      ['Which EM waves can damage body tissue?', 'UV, X-rays and gamma', 'Radio, microwaves and IR', 'Visible light only', 'All EM waves equally', 'Higher energy.'],
      ['What risk does ultraviolet bring?', 'Skin ageing and skin cancer', 'Broken bones', 'Mutation of all body cells', 'Hearing damage', 'Also eye damage.'],
      ['Why are X-rays and gamma rays dangerous?', 'They are ionising and can cause gene mutation', 'They heat body tissue until it is burned', 'They are visible, so they damage the eyes', 'They are longitudinal, so they shake the cells', 'Cancer risk.'],
      ['What does harm from radiation depend on?', 'Type of radiation and size of dose', 'Colour of the skin only', 'Time of day', 'Speed of the wave', 'Dose in sieverts.']
    ],
    'Radio waves and circuits': [
      ['(HT) How are radio waves produced?', 'By oscillations in electrical circuits', 'By heating a filament', 'By radioactive decay', 'By vibrating air', 'Alternating current.'],
      ['(HT) What happens when radio waves are absorbed by a conductor?', 'They may create an alternating current', 'They create a direct current', 'They heat it to melting', 'Nothing', 'Same frequency.'],
      ['(HT) What frequency is the current in a receiver?', 'The same as the radio wave', 'Half the radio wave’s frequency', 'Double the frequency', 'Zero (d.c.)', 'Matches.']
    ],
    'Lenses': [
      ['What does a convex lens do to parallel rays?', 'Brings them together at the principal focus', 'Spreads them out as if from a point', 'Reflects them straight back to the source', 'Leaves them parallel but shifts them sideways', 'Converging.'],
      ['What is the focal length?', 'Distance from lens centre to principal focus', 'Thickness of the lens', 'Distance from object to lens', 'Height of the image', 'Shorter = more powerful.'],
      ['What kind of image does a concave lens always make?', 'Virtual', 'Real', 'Inverted', 'Magnified and real', 'Can’t go on a screen.'],
      ['What is a real image?', 'Light actually meets there; shown on a screen', 'Light only appears to come from it', 'An image in a mirror', 'An upside-down image always', 'Convex lens can form one.'],
      ['An image is 6 cm tall and the object is 2 cm. What is the magnification?', '3', '12', '0.33', '4', 'Image ÷ object.']
    ],
    'Visible light and colour': [
      ['Why does a red object look red?', 'It reflects red light and absorbs others', 'It absorbs red light', 'It emits red light', 'It transmits all colours', 'Opaque objects.'],
      ['What does a white object do?', 'Reflects all wavelengths equally', 'Absorbs all wavelengths', 'Transmits only white light', 'Emits light', 'Black absorbs all.'],
      ['What is specular reflection?', 'Reflection from a smooth surface in one direction', 'Scattering from a rough surface', 'Light passing through glass', 'Light being absorbed', 'Like a mirror.'],
      ['What does a red filter do?', 'Transmits red, absorbs other colours', 'Turns all light red', 'Reflects red light', 'Absorbs red light', 'Filters remove colours.'],
      ['What does a green object look like in red light?', 'Black', 'Green', 'Red', 'White', 'No green light to reflect.']
    ],
    'Black body radiation': [
      ['Which objects emit infrared radiation?', 'All objects', 'Only hot objects', 'Only black objects', 'Only the Sun', 'Whatever the temperature.'],
      ['What is a perfect black body?', 'An object that absorbs all radiation hitting it', 'An object that reflects all radiation', 'An object that emits no radiation', 'Any black-coloured object', 'Also the best emitter.'],
      ['How does a hotter body differ?', 'Emits more radiation, at shorter wavelengths', 'Emits less radiation', 'Emits only visible light', 'Stops emitting infrared', 'Intensity and wavelength change.'],
      ['(HT) When does a body warm up?', 'It absorbs radiation faster than it emits', 'It emits faster than it absorbs', 'It absorbs and emits at the same rate', 'It stops emitting', 'Net gain.'],
      ['(HT) What affects Earth’s temperature?', 'Rates of absorption and emission of radiation', 'Only the distance from the Sun', 'Only the amount of ocean', 'The Moon’s gravity', 'Greenhouse gases matter.']
    ]
  });
  Q('fmag', {
    'Poles and fields': [
      ['What happens between two north poles?', 'They repel', 'They attract', 'Nothing', 'They become south poles', 'Like poles repel.'],
      ['What is an induced magnet?', 'A material that becomes magnetic in a magnetic field', 'A magnet with its own permanent field', 'A magnet made with electricity only', 'A magnet that repels everything', 'Always attracted.'],
      ['Which is a magnetic material?', 'Nickel', 'Copper', 'Aluminium', 'Lead', 'Also iron, steel, cobalt.'],
      ['Which way do field lines point?', 'North to south', 'South to north', 'In circles around the magnet', 'Towards both poles', 'Outside the magnet.'],
      ['Why does a compass point north?', 'The Earth has a magnetic field', 'It is attracted to the North Pole’s ice', 'Gravity pulls it north', 'It is made of copper', 'Earth’s core.'],
      ['Where is a magnetic field strongest?', 'At the poles', 'In the middle of the magnet', 'Far from the magnet', 'Equally everywhere', 'Lines closest.']
    ],
    'Electromagnets': [
      ['What shape is the magnetic field around a straight wire?', 'Concentric circles', 'Straight parallel lines', 'Like a bar magnet', 'There is no field', 'Right-hand grip rule.'],
      ['What is a solenoid?', 'A coil of wire', 'A permanent magnet', 'A straight wire', 'An iron bar', 'Strong uniform field inside.'],
      ['How can an electromagnet be made stronger?', 'More current, more turns, iron core', 'Less current, fewer turns', 'Use a copper core', 'Use a.c. only', 'Three factors.'],
      ['What is the advantage of an electromagnet?', 'It can be turned on and off', 'It never needs power', 'It is always stronger', 'It has no poles', 'E.g. scrapyard cranes.'],
      ['How does the field change further from a wire?', 'It gets weaker', 'It gets stronger', 'It stays the same', 'It reverses', 'Depends on distance and current.']
    ],
    'Fleming’s left-hand rule': [
      ['What is the motor effect?', 'A current-carrying wire in a magnetic field feels a force', 'A moving wire in a magnetic field has a p.d. induced in it', 'A magnet causes a nearby piece of iron to become magnetic', 'A current in a wire causes the wire to heat up and glow', 'Basis of motors.'],
      ['(HT) In Fleming’s left-hand rule, what does the thumb show?', 'Motion (force)', 'Field', 'Current', 'Voltage', 'First finger = field, second = current.'],
      ['(HT) What is the force equation for the motor effect?', 'F = BIl', 'F = ma', 'F = BI ÷ l', 'F = Bl ÷ I', 'Given.'],
      ['(HT) A 0.5 m wire carries 2 A in a 0.1 T field. What is the force?', '0.1 N', '10 N', '1 N', '2.6 N', '0.1 × 2 × 0.5.'],
      ['How can the force be reversed?', 'Reverse the current or the field', 'Increase the current', 'Use a longer wire', 'Use a stronger magnet', 'Changes direction.'],
      ['(HT) When is there no force on the wire?', 'When it is parallel to the field', 'When it is at right angles to the field', 'When the current is large', 'When the field is strong', 'F = BIl needs 90°.']
    ],
    'Electric motors': [
      ['(HT) Why does a motor coil rotate?', 'Forces on opposite sides act in opposite directions', 'The coil is attracted to the magnet', 'Current heats one side', 'Gravity pulls one side down', 'Turning effect.'],
      ['(HT) What does the split-ring commutator do?', 'Reverses the current every half turn', 'Stops the coil turning', 'Increases the magnetic field', 'Changes a.c. to d.c. in the supply', 'Keeps rotation going one way.'],
      ['(HT) How can a motor be made faster?', 'More current, stronger field or more turns', 'Less current', 'Weaker magnets', 'Removing the commutator', 'Bigger force.'],
      ['(HT) What are brushes in a motor?', 'Carbon contacts connecting the coil to the circuit', 'Permanent magnets placed on each side of the coil', 'Insulating covers that stop the coil short-circuiting', 'Springs that stop the coil spinning too fast', 'Press on the commutator.']
    ],
    'Loudspeakers': [
      ['(HT) What does a loudspeaker convert?', 'Variations in current into sound waves', 'Sound waves into current', 'Light into sound', 'Heat into sound', 'Motor effect.'],
      ['(HT) Why does the cone vibrate?', 'Alternating current makes the force on the coil keep reversing', 'Direct current pushes the coil out and keeps it there', 'The permanent magnet vibrates on its own when switched on', 'Sound waves from the room hit the cone and shake it', 'Pushes and pulls air.'],
      ['(HT) What decides the frequency of the sound?', 'Frequency of the alternating current', 'Size of the magnet', 'Size of the cone', 'Amplitude of the current', 'Same frequency.'],
      ['(HT) How is a louder sound produced?', 'A bigger current', 'A higher frequency current', 'A smaller cone', 'A weaker magnet', 'Bigger amplitude.']
    ],
    'The generator effect': [
      ['(HT) What is the generator effect?', 'A p.d. is induced when a conductor moves in a magnetic field', 'A force acts on a current in a field', 'Current produces a magnetic field', 'A magnet attracts iron', 'Relative movement.'],
      ['(HT) How can the induced p.d. be increased?', 'Move faster, stronger field, more turns', 'Move slower', 'Use a weaker magnet', 'Keep the magnet still', 'Faster change.'],
      ['(HT) What happens if the magnet and coil don’t move?', 'No p.d. is induced', 'A large p.d. is induced', 'A constant d.c. is induced', 'The magnet loses magnetism', 'Needs change.'],
      ['(HT) Which way does the induced current’s field act?', 'It opposes the change that made it', 'It adds to the change', 'It points north always', 'It has no field', 'Opposes motion.']
    ],
    'Alternators and dynamos': [
      ['(HT) What does an alternator produce?', 'Alternating current', 'Direct current', 'Static charge', 'No current', 'Slip rings.'],
      ['(HT) What does a dynamo use to make d.c.?', 'A split-ring commutator', 'Slip rings', 'A transformer', 'A diode only', 'Reverses connections.'],
      ['(HT) What happens if a generator rotates faster?', 'Bigger peak p.d. and higher frequency', 'Smaller p.d. and lower frequency', 'Only the frequency changes', 'The p.d. becomes d.c.', 'Both increase.'],
      ['(HT) What does a dynamo’s output look like on a graph?', 'Humps all on one side of zero', 'A wave above and below zero', 'A flat line', 'Random spikes', 'd.c.']
    ],
    'Microphones': [
      ['(HT) What does a microphone convert?', 'Sound pressure variations into current', 'Current variations into sound waves', 'Light into an electric current', 'Thermal energy into an electric current', 'Generator effect.'],
      ['(HT) How does a microphone work?', 'The diaphragm vibrates, moving a coil in a magnetic field', 'A current in a coil makes a cone vibrate and push the air', 'Sound waves heat a thin wire, changing its resistance', 'Sound waves charge two metal plates, creating a voltage', 'Induces p.d.'],
      ['(HT) How does louder sound affect the output?', 'Bigger current', 'Higher frequency', 'Smaller current', 'Lower frequency', 'Bigger vibrations.']
    ],
    'Transformers': [
      ['(HT) What is a transformer made of?', 'Primary and secondary coils on an iron core', 'Two magnets and a coil', 'A coil and a commutator', 'Copper coils with an aluminium core', 'Iron is easily magnetised.'],
      ['(HT) Why do transformers need a.c.?', 'A changing field is needed to induce a p.d.', 'd.c. would melt the coils', 'a.c. has higher power', 'd.c. can’t flow in coils', 'Constant field induces nothing.'],
      ['(HT) A step-up transformer has…', 'more turns on the secondary coil', 'more turns on the primary coil', 'equal turns on both coils', 'no iron core', 'Vs > Vp.'],
      ['(HT) Vp = 230 V, np = 1000, ns = 100. What is Vs?', '23 V', '2300 V', '230 V', '2.3 V', 'Ratio 10 : 1.'],
      ['(HT) What does Vp × Ip = Vs × Is mean?', 'Power in = power out (100% efficient)', 'Current is the same in both coils', 'Voltage is the same in both coils', 'Turns are equal', 'Step up voltage, step down current.']
    ]
  });
  Q('fspace', {
    'The solar system': [
      ['What is the order of planets from the Sun?', 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune', 'Mercury, Venus, Earth, Mars, Saturn, Jupiter, Neptune, Uranus', 'Venus, Mercury, Earth, Mars, Jupiter, Saturn, Uranus, Neptune', 'Mercury, Earth, Venus, Mars, Jupiter, Saturn, Neptune, Uranus', 'My Very Easy Method…'],
      ['What galaxy is our solar system in?', 'The Milky Way', 'Andromeda', 'The Solar Galaxy', 'Orion', 'Billions of stars.'],
      ['How did the Sun form?', 'A nebula pulled together by gravity', 'A supernova exploding', 'Two stars colliding', 'A planet heating up', 'Cloud of dust and gas.'],
      ['Which is a dwarf planet?', 'Pluto', 'Mercury', 'Mars', 'The Moon', 'Orbits the Sun.']
    ],
    'Life cycle of a star': [
      ['What happens in a main sequence star?', 'Hydrogen fuses into helium', 'Helium splits into hydrogen', 'Iron fuses into gold', 'Nothing; it is stable', 'Fusion pressure balances gravity.'],
      ['What is the life cycle of a Sun-sized star?', 'Main sequence → red giant → white dwarf → black dwarf', 'Main sequence → red super giant → supernova → neutron star', 'Red giant → main sequence → white dwarf', 'Protostar → supernova → black hole', 'Large stars go supernova.'],
      ['What can a very massive star become after a supernova?', 'A neutron star or black hole', 'A white dwarf or black dwarf', 'A red giant or a protostar', 'A main sequence star again', 'Depends on mass.'],
      ['Where are elements heavier than iron made?', 'In a supernova', 'In main sequence stars', 'In red giants', 'In planets', 'Fusion up to iron in stars.'],
      ['Why is a main sequence star stable?', 'Outward fusion pressure balances inward gravity', 'It has run out of hydrogen fuel to fuse', 'Gravity has stopped acting on its outer layers', 'It is cooling down at a steady, slow rate', 'Equilibrium.']
    ],
    'Orbital motion': [
      ['What force keeps planets in orbit?', 'Gravity', 'Friction', 'Magnetism', 'Air resistance', 'Towards the centre.'],
      ['(HT) Why is an orbiting satellite accelerating?', 'Its direction (velocity) keeps changing', 'Its speed keeps increasing', 'Gravity is switching off', 'It is moving away from Earth', 'Towards the centre.'],
      ['(HT) What happens to a stable orbit if speed changes?', 'The radius must change', 'Nothing changes', 'The planet must change mass', 'Gravity reverses', 'Faster = smaller orbit.'],
      ['What is a natural satellite?', 'A moon', 'A GPS satellite', 'A space station', 'A comet', 'Orbits a planet.']
    ],
    'Red-shift and the Big Bang': [
      ['What is red-shift?', 'An increase in wavelength of light from distant galaxies', 'A decrease in wavelength of light from galaxies', 'Galaxies turning red as they age', 'Stars cooling to red giants', 'Shift towards red.'],
      ['What does red-shift show?', 'Galaxies are moving away from us', 'Galaxies are moving towards us', 'Galaxies are not moving', 'Stars are getting hotter', 'Universe expanding.'],
      ['Why do more distant galaxies have a bigger red-shift?', 'They are moving away faster', 'They are older', 'They are bigger', 'They are cooler', 'Evidence for expansion.'],
      ['What is the Big Bang theory?', 'The universe began from a very small, hot, dense region', 'The universe has always existed unchanged', 'The universe is shrinking', 'Stars exploded to make planets', 'Then expanded.'],
      ['What did observations of supernovae since 1998 suggest?', 'The expansion is speeding up', 'The expansion has stopped', 'The universe is shrinking', 'Galaxies are moving closer', 'Dark energy may explain it.']
    ]
  });
  Q('feq', {
    'Energy equations': [
      ['Which equation gives gravitational potential energy?', 'Eₚ = mgh', 'Eₖ = ½mv²', 'P = E ÷ t', 'E = mL', 'Learn it.'],
      ['Which equation gives power from work done?', 'P = W ÷ t', 'P = W × t', 'P = Fs', 'P = mgh', 'Watts.'],
      ['Which equation gives kinetic energy?', 'Eₖ = ½mv²', 'Eₖ = mv', 'Eₖ = mgh', 'Eₖ = ½ke²', 'Learn it.'],
      ['What are the units in Eₚ = mgh?', 'J, kg, N/kg, m', 'J, g, m/s², cm', 'W, kg, N, m', 'N, kg, m/s, m', 'SI units.']
    ],
    'Electricity equations': [
      ['Which equation links charge, current and time?', 'Q = It', 'V = IR', 'P = VI', 'E = QV', 'Learn it.'],
      ['Which equation links power, current and resistance?', 'P = I²R', 'P = IR', 'P = V²I', 'P = I ÷ R', 'Learn it.'],
      ['Which equation links energy, charge and p.d.?', 'E = QV', 'E = Pt', 'E = IR', 'E = mcΔθ', 'Learn it.'],
      ['What are the units in V = IR?', 'V, A, Ω', 'W, A, V', 'J, C, s', 'C, A, s', 'Volts, amps, ohms.']
    ],
    'Forces and motion equations': [
      ['Which equation gives acceleration?', 'a = Δv ÷ t', 'a = v × t', 'a = F × m', 'a = s ÷ t', 'Learn it.'],
      ['Which equation is Hooke’s law?', 'F = ke', 'F = ma', 'F = mg', 'F = Fd', 'Learn it.'],
      ['Which equation gives work done?', 'W = Fs', 'W = mg', 'W = Fd ÷ t', 'W = ma', 'Joules.'],
      ['What is the unit of momentum?', 'kg m/s', 'N m', 'kg m/s²', 'J', 'p = mv.'],
      ['Which equation gives pressure on a surface?', 'p = F ÷ A', 'p = mv', 'p = hρ', 'p = F × A', 'Separate physics.']
    ],
    'Waves and other equations': [
      ['Which equation must you learn for wave speed?', 'v = fλ', 'v = f ÷ λ', 'v = λ ÷ T²', 'v = s × t', 'Learn it.'],
      ['How do you find distance from an echo?', 'Speed × time ÷ 2', 'Speed × time × 2', 'Speed ÷ time', 'Time ÷ speed', 'There and back.'],
      ['An echo returns after 2 s; sound travels at 340 m/s. How far is the wall?', '340 m', '680 m', '170 m', '1360 m', '340 × 2 ÷ 2.'],
      ['What is the unit of magnification?', 'It has no units', 'Metres', 'Dioptres', 'Hertz', 'Ratio.']
    ],
    'Equations you are given': [
      ['Which equation is given on the sheet?', 'ΔE = mcΔθ', 'Eₖ = ½mv²', 'V = IR', 'W = mg', 'Others must be learnt.'],
      ['Which equation is given for change of state?', 'E = mL', 'E = mcΔθ', 'E = Pt', 'E = QV', 'Specific latent heat.'],
      ['Which equation for elastic potential energy is given?', 'Eₑ = ½ke²', 'F = ke', 'Eₑ = ke²', 'Eₑ = ½mv²', 'On the sheet.'],
      ['Which equation is NOT on the sheet?', 'v = fλ', 'T = 1 ÷ f', 'v² − u² = 2as', 'E = mL', 'You must learn v = fλ.']
    ]
  });
  Q('frp', {
    'Specific heat capacity practical': [
      ['How is the energy supplied measured?', 'A joulemeter (or E = VIt)', 'A thermometer only', 'A newtonmeter', 'A stopwatch only', 'Then c = ΔE ÷ mΔθ.'],
      ['Why is the block insulated?', 'To reduce energy lost to the surroundings', 'To make it heat faster', 'To stop it melting', 'To keep the thermometer safe', 'More accurate.'],
      ['Why is the measured value often too high?', 'Some energy heats the surroundings, not the block', 'The thermometer reads too low', 'The block is too heavy', 'The heater is too efficient', 'ΔE includes wasted energy.'],
      ['How is c calculated?', 'ΔE ÷ (m × Δθ)', 'ΔE × m × Δθ', 'm ÷ (ΔE × Δθ)', 'Δθ ÷ (ΔE × m)', 'Rearranged.']
    ],
    'Thermal insulation': [
      ['What is the dependent variable?', 'Temperature drop over a fixed time', 'Type of insulating material', 'Volume of water', 'Size of beaker', 'Measured.'],
      ['Which result shows the best insulator?', 'Smallest temperature drop', 'Largest temperature drop', 'Highest starting temperature', 'Fastest cooling', 'Flattest curve.'],
      ['Which is a control variable?', 'Starting temperature of the water', 'Type of insulator', 'Temperature drop', 'Final temperature', 'Keep it the same.'],
      ['What is the independent variable?', 'Type or thickness of insulation', 'Temperature drop', 'Time taken', 'Starting temperature', 'Changed.']
    ],
    'Resistance': [
      ['How is resistance calculated in this practical?', 'R = V ÷ I', 'R = I ÷ V', 'R = V × I', 'R = I²V', 'Ohm’s law.'],
      ['What relationship is found between length and resistance?', 'Directly proportional', 'Inversely proportional', 'No relationship', 'Resistance falls as length rises', 'Straight line through origin.'],
      ['Why keep the current low and switch off between readings?', 'To stop the wire heating up', 'To save the battery', 'To protect the voltmeter', 'To make readings faster', 'Heating raises resistance.'],
      ['Where is the voltmeter connected?', 'Across the measured length of wire', 'In series with the wire', 'Across the battery only', 'In series with the ammeter', 'In parallel.']
    ],
    'I–V characteristics practical': [
      ['What is used to change the p.d. across the component?', 'A variable resistor', 'A fuse', 'A thermistor', 'A voltmeter', 'Adjust and record.'],
      ['How are negative values obtained?', 'Reverse the supply connections', 'Turn the variable resistor down', 'Swap the ammeter and voltmeter', 'Use a different component', 'Current flows the other way.'],
      ['Why is a protective resistor used with a diode?', 'To stop the current getting too large', 'To make the diode conduct both ways', 'To measure p.d.', 'To heat the diode', 'Protects it.'],
      ['What goes on each axis?', 'Current on y, p.d. on x', 'p.d. on y, current on x', 'Resistance on y, current on x', 'Time on x, current on y', 'I–V graph.']
    ],
    'Density practical': [
      ['How is the volume of an irregular solid measured?', 'Displacement in a eureka can', 'Length × width × height', 'Weighing it', 'Measuring its diameter', 'Collect displaced water.'],
      ['How is the mass of a liquid found?', 'Zero the balance with the empty cylinder, then add liquid', 'Multiply its volume by 1000 to get its mass', 'Pour it into a eureka can and weigh what overflows', 'Weigh the measuring cylinder only after it is full', 'Tare.'],
      ['How do you read a measuring cylinder accurately?', 'At eye level, from the bottom of the meniscus', 'From above, at the top of the meniscus', 'At an angle', 'From the side of the cylinder only', 'Avoid parallax.'],
      ['How is the volume of a regular solid found?', 'Length × width × height', 'Displacement only', 'Mass ÷ density', 'Weighing it in water', 'Ruler or callipers.']
    ],
    'Force and extension': [
      ['What does the gradient of a force–extension graph give?', 'The spring constant', 'The extension', 'The energy stored', 'The limit of proportionality', 'Straight section.'],
      ['Why is a pointer attached to the spring?', 'To read the ruler accurately', 'To add mass', 'To stop the spring snapping', 'To measure force', 'Reduces parallax.'],
      ['Why wear eye protection?', 'The spring may snap', 'The masses are hot', 'The ruler may break', 'Light reflects off the spring', 'Safety.'],
      ['What shape is the graph up to the limit of proportionality?', 'Straight line through the origin', 'A curve', 'A horizontal line', 'A vertical line', 'F ∝ e.']
    ],
    'Acceleration': [
      ['How is the force varied while keeping mass constant?', 'Move masses from the trolley to the hanger', 'Add masses to the trolley', 'Remove masses from the system', 'Use a steeper bench', 'Total mass stays the same.'],
      ['How is acceleration calculated with light gates?', 'a = (v − u) ÷ t', 'a = F × m', 'a = s × t', 'a = v ÷ s', 'Two speeds and the time.'],
      ['What result is found with constant mass?', 'Acceleration is proportional to force', 'Acceleration falls as force rises', 'Force has no effect', 'Acceleration is constant', 'F = ma.'],
      ['What result is found with constant force?', 'Acceleration is inversely proportional to mass', 'Acceleration is proportional to mass', 'Mass has no effect', 'Acceleration doubles with mass', 'a ∝ 1/m.']
    ],
    'Waves': [
      ['How is the frequency of ripples measured?', 'Count waves passing a point in 10 s, divide by 10', 'Measure the distance between waves', 'Time one wave and multiply by 10', 'Count the waves on the screen', 'Waves per second.'],
      ['Why measure across several wavelengths?', 'To reduce uncertainty', 'To make waves bigger', 'To slow the waves', 'To change the frequency', 'Then divide.'],
      ['On a vibrating string, one wavelength is…', 'two loops', 'one loop', 'half a loop', 'four loops', 'A loop is half a wavelength.'],
      ['How is wave speed calculated?', 'v = fλ', 'v = f ÷ λ', 'v = λ ÷ t²', 'v = 1 ÷ f', 'Frequency × wavelength.']
    ],
    'Light': [
      ['Where are angles measured from?', 'The normal', 'The surface of the block', 'The ray box', 'The edge of the paper', 'Line at 90°.'],
      ['Why is the room darkened?', 'To see the ray more easily', 'To stop the block heating', 'To protect eyes from UV', 'To change the angle', 'Clearer ray.'],
      ['What is a hazard in this practical?', 'The ray box lamp gets hot', 'The glass block is radioactive', 'The light is ionising', 'The paper may explode', 'Don’t touch it.'],
      ['Why use a narrow slit?', 'To get a thin ray for accurate angles', 'To make the light brighter', 'To change its colour', 'To reflect the light', 'Precise measurement.']
    ],
    'Radiation and absorption': [
      ['Which surface of a Leslie cube emits most infrared?', 'Matt black', 'Shiny silver', 'Matt white', 'Shiny black', 'Shiny silver emits least.'],
      ['Which is a control variable?', 'Same distance from each face', 'Colour of the face', 'Amount of radiation detected', 'Type of surface', 'Keep it the same.'],
      ['Why take readings quickly?', 'So the water temperature stays about the same', 'So the detector doesn’t break', 'So the cube doesn’t melt', 'So the colour doesn’t change', 'Water cools.'],
      ['Which surface absorbs infrared best?', 'Matt black', 'Shiny silver', 'Shiny white', 'Clear glass', 'Good emitters are good absorbers.']
    ]
  });
  Q('fsk', {
    'Command words': [
      ['What does “show that” need?', 'Every step leading to the given answer', 'Just the final answer', 'A sketch graph', 'Points for and against', 'Answer is given.'],
      ['What does “estimate” mean?', 'Use sensible approximate values', 'Give an exact answer', 'Guess with no working', 'Copy a value from the table', 'Approximate.'],
      ['What does “determine” mean?', 'Use the data or graph given to find an answer', 'Recall a fact from memory', 'Describe a pattern', 'Give your opinion', 'May need a calculation.'],
      ['What does “explain” need?', 'Reasons using physics ideas', 'A list of facts', 'Just a number', 'A diagram only', '“Because…, so…”.']
    ],
    'Calculations': [
      ['What should you do first in a calculation?', 'Write down the equation', 'Write the answer', 'Round the numbers', 'Draw a graph', 'Then convert units.'],
      ['What is 5 kJ in joules?', '5000 J', '500 J', '0.005 J', '50 J', 'kilo = 10³.'],
      ['What does “micro” (µ) mean?', '10⁻⁶', '10⁻³', '10⁻⁹', '10⁶', 'milli is 10⁻³.'],
      ['What is 3 minutes in seconds?', '180 s', '300 s', '30 s', '0.05 s', 'Convert first.'],
      ['Which is 4500 in standard form?', '4.5 × 10³', '45 × 10²', '4.5 × 10⁻³', '0.45 × 10⁴', 'Between 1 and 10.']
    ],
    'Six-mark answers': [
      ['What does a level 3 answer need?', 'Detailed, coherent and logical answer', 'Lots of keywords in a list', 'At least 300 words', 'Only a diagram', '5–6 marks.'],
      ['What should you do before writing a six-mark answer?', 'Jot down the key points in order', 'Write the conclusion first', 'Copy the question', 'Draw a graph', 'Plan.'],
      ['How should explanation steps be linked?', 'With “so” or “because”', 'With bullet points only', 'With numbers only', 'They don’t need linking', 'Chain of reasoning.'],
      ['What should an evaluation end with?', 'A justified conclusion', 'A new question', 'A list of equipment', 'A definition', 'Weigh both sides.']
    ],
    'Graphs': [
      ['Which variable goes on the x-axis?', 'Independent', 'Dependent', 'Control', 'Any variable', 'Dependent on y.'],
      ['How big should a graph scale be?', 'Use at least half the grid', 'Use a quarter of the grid', 'Fit it in one corner', 'Use any uneven scale', 'Even scale.'],
      ['What does a straight line through the origin show?', 'Direct proportion', 'Inverse proportion', 'No relationship', 'A constant value', 'y ∝ x.'],
      ['How do you find a gradient?', 'Change in y ÷ change in x', 'Change in x ÷ change in y', 'y × x', 'Area under the line', 'Large triangle.'],
      ['How should points be plotted?', 'Small, accurate crosses', 'Large dots', 'Bars', 'Joined dot to dot', 'Then line of best fit.']
    ]
  });
  Q('fpart', {
    'Increasing the pressure of a gas': [
      ['(HT) Why does pumping air into a tyre raise the air’s temperature?', 'Work done on the gas increases its internal energy', 'Friction in the valve heats the rubber', 'The air is compressed so it loses energy', 'The pump cools the air as it enters', 'Faster particles.']
    ]
  });
  Q('fwave', {
    'Radio waves and circuits': [
      ['(HT) Which part of a radio system produces radio waves?', 'Oscillating current in a transmitter aerial', 'A vibrating loudspeaker cone', 'A heated filament', 'A magnet spinning in a coil', 'Electrons oscillate.']
    ]
  });
  Q('fmag', {
    'Microphones': [
      ['(HT) Which effect does a microphone use?', 'The generator effect', 'The motor effect', 'The heating effect', 'The photoelectric effect', 'Induced p.d.']
    ]
  });
})();
