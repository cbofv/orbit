/* The Orchard: Grade 9 insights for Physics subtopics that did not have one (AQA 8463).
   Added by applyExtraNotes(); an existing insight is never replaced. */
(function () {
  const G = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { g9: v }])) });

  G('fen', {
    'Energy stores and systems': 'Describe every change as energy moving between named stores by a named pathway (mechanically, electrically, by heating, by radiation). “A falling ball: gravitational store → kinetic store, transferred mechanically by the weight doing work” beats “GPE turns into KE”.',
    'Kinetic energy': 'Ek = ½mv² means energy depends on the square of speed: doubling speed quadruples kinetic energy. This is why braking distance rises so steeply with speed — link the two topics.',
    'Gravitational potential energy': 'Combine Ep = mgh with Ek = ½mv² for a falling object: mgh = ½mv², so v = √(2gh) and the mass cancels. Spotting that cancellation saves time and shows real understanding.',
    'Elastic potential energy': 'Ee = ½ke² only works up to the limit of proportionality. Beyond it, the spring deforms permanently and the equation no longer applies — say so if a question gives a large extension.',
    'Specific heat capacity': 'A material with a high specific heat capacity needs more energy to raise its temperature and releases more when it cools — why water is used in central heating. Always convert grams to kilograms.',
    'Power': 'Power is the rate of energy transfer: two motors lifting the same load to the same height do the same work, but the faster one is more powerful. 1 watt = 1 joule per second.',
    'Conservation of energy': 'Energy cannot be created or destroyed — only transferred, stored or dissipated. In a closed system the total is constant; “lost” energy is dissipated to the surroundings, usually as a thermal store, and becomes less useful.',
    'Reducing wasted energy': 'Lubrication reduces friction; thermal insulation reduces heat loss. A material with lower thermal conductivity, or thicker walls, reduces the rate of transfer by heating.',
    'Efficiency': 'Efficiency = useful output ÷ total input, as a decimal or percentage; it can never exceed 1 (100%). Use a Sankey diagram to show the proportion wasted — the width of each arrow represents the energy.',
    'Non-renewable resources': 'Fossil fuels are reliable and can meet sudden demand, but release CO2 (climate change) and SO2 (acid rain). Nuclear produces no CO2 but leaves long-lived radioactive waste and is expensive to decommission.',
    'Renewable resources': 'Evaluate on reliability: wind and solar depend on the weather; hydroelectric and geothermal are reliable; tidal is predictable. Every renewable has an environmental cost (flooded valleys, visual impact), so a balanced answer earns top marks.',
    'Trends in energy use': 'Use of renewables is rising because of concerns about climate change and finite fossil fuels, but change is limited by cost, reliability, politics and public opinion. Distinguish between what science can show and what society chooses.',
  });
  G('felec', {
    'Circuit symbols': 'Learn to draw them precisely: a diode has a triangle and bar, an LDR has a resistor with arrows pointing in, a thermistor has a resistor with a diagonal line. Neat symbols and straight connecting lines matter in drawing questions.',
    'Charge and current': 'Current is the rate of flow of charge: Q = It. In a single closed loop, the current is the same everywhere — a frequent misconception is that current is “used up”.',
    'Potential difference and resistance': 'V = IR. Potential difference is the energy transferred per unit charge (V = E ÷ Q). Resistance is how hard it is for current to flow.',
    'I–V characteristics': 'An ohmic conductor has a straight line through the origin (constant resistance). A filament lamp curves because the wire gets hotter and resistance increases. A diode only lets current flow one way.',
    'Thermistors and LDRs': 'Thermistor resistance falls as temperature rises; LDR resistance falls as light intensity rises. Explain uses in circuits: a thermostat, or automatic night lights.',
    'Series circuits': 'Total resistance is the sum of the resistances; current is the same everywhere; potential difference is shared in proportion to resistance.',
    'Parallel circuits': 'Adding a resistor in parallel reduces the total resistance because there are more paths for the current. Each branch has the same potential difference.',
    'Direct and alternating current': 'DC flows in one direction (cells); AC changes direction (UK mains, 230 V at 50 Hz).',
    'Mains electricity and the plug': 'The live wire (brown) carries the alternating p.d.; neutral (blue) completes the circuit; earth (green and yellow) is a safety wire. A live wire is dangerous even when the switch is off.',
    'Electrical power': 'P = VI and P = I²R. The second shows why the National Grid uses high voltage: a lower current greatly reduces power lost as heat in the cables.',
    'Energy transfers in appliances': 'E = Pt and E = QV. Appliances are designed to transfer energy to useful stores; the power rating is the energy transferred per second.',
    'The National Grid': 'Step-up transformers increase p.d. and reduce current to reduce energy loss in cables; step-down transformers reduce p.d. for safe use in homes.',
    'Static charge': 'Charge is transferred by friction: electrons (negative) move from one object to another. Like charges repel; unlike charges attract. Sparks happen when the p.d. is large enough to make air conduct.',
    'Electric fields': 'Field lines go from positive to negative; the field is strongest close to the charged object. Fields explain both attraction and sparking.',
  });
  G('fpart', {
    'Density': 'ρ = m ÷ V. Density explains floating: an object floats if it is less dense than the liquid. Particle arrangement explains density differences between solids, liquids and gases.',
    'Changes of state': 'Changes of state are physical changes — the mass is conserved and the substance can return to its original form. During a change of state, temperature stays constant.',
    'Internal energy': 'Internal energy is the total kinetic and potential energy of all the particles. Heating increases internal energy: either raising temperature (kinetic) or changing state (potential).',
    'Specific latent heat': 'E = mL. The energy breaks or weakens intermolecular bonds rather than increasing kinetic energy, so the temperature doesn’t change during melting or boiling.',
    'Particle motion in gases': 'Gas particles move randomly; their average kinetic energy depends on temperature. Higher temperature = faster particles.',
    'Pressure in gases': 'Gas pressure is caused by particles colliding with the container walls. At constant volume, increasing temperature increases pressure.',
    'Increasing the pressure of a gas': 'pV = constant at constant temperature. Doing work on a gas (e.g. pumping a tyre) increases its internal energy and temperature.',
  });
  G('fatom', {
    'Structure of the atom': 'The atom has a radius of about 1 × 10⁻¹⁰ m; the nucleus is about 1/10 000 of that. Electrons can move to higher energy levels by absorbing EM radiation, and back down by emitting it.',
    'Development of the model': 'Plum pudding → nuclear model after Rutherford’s alpha scattering (most passed through, some deflected) → Bohr’s electron shells → Chadwick’s neutron. Explain why each new model replaced the last.',
    'Radioactive decay': 'Decay is random: you cannot predict when a particular nucleus will decay. Activity (becquerels) is the rate of decay.',
    'Alpha, beta and gamma': 'Alpha: most ionising, least penetrating (stopped by paper). Beta: stopped by a few mm of aluminium. Gamma: least ionising, most penetrating (reduced by thick lead).',
    'Nuclear equations': 'Alpha emission decreases the mass number by 4 and atomic number by 2; beta emission increases the atomic number by 1. Gamma emission doesn’t change either.',
    'Half-life': 'The time for half the radioactive nuclei to decay. After n half-lives, the fraction remaining is (½)ⁿ.',
    'Contamination and irradiation': 'Irradiation is exposure to radiation; contamination is radioactive atoms getting on or inside an object. Contamination is more dangerous because the radiation continues.',
    'Background radiation': 'Natural sources (rocks, cosmic rays) and man-made sources (medical, nuclear fallout). Dose is measured in sieverts.',
    'Uses of nuclear radiation': 'Medical tracers use gamma emitters with short half-lives so they pass out of the body and are detected outside. Radiotherapy uses gamma rays to kill cancer cells.',
    'Nuclear fission': 'A neutron is absorbed by a large nucleus, which splits into two smaller nuclei, releasing neutrons and energy. A chain reaction is controlled by control rods in reactors.',
    'Nuclear fusion': 'Two light nuclei join to make a heavier nucleus, releasing energy. It needs very high temperatures and pressures to overcome electrostatic repulsion.',
  });
  G('fforce', {
    'Scalars and vectors': 'A vector has magnitude and direction. Velocity, displacement, force, acceleration and momentum are vectors; speed, distance, mass and energy are scalars.',
    'Contact and non-contact forces': 'Contact forces need objects to touch (friction, air resistance, tension, normal contact). Non-contact forces act at a distance (gravity, magnetism, electrostatic).',
    'Weight and gravity': 'W = mg. Weight depends on the gravitational field strength, mass does not. The weight acts through the centre of mass.',
    'Resultant forces': 'The resultant force is the single force with the same effect as all the forces acting. Use a scale vector diagram to find it.',
    'Work done': 'W = Fs. Work done against friction causes heating.',
    'Elasticity': 'F = ke. Beyond the limit of proportionality the spring stops obeying Hooke’s law.',
    'Moments': 'Moment = Fd. In equilibrium, the sum of the clockwise moments equals the sum of the anticlockwise moments.',
    'Levers and gears': 'Levers and gears transmit the rotational effects of forces; a longer lever or larger gear gives a bigger moment.',
    'Pressure in fluids': 'p = hρg. Pressure increases with depth because there is more fluid above.',
    'Upthrust and atmospheric pressure': 'Upthrust is caused by the pressure being greater at the bottom of an object than at the top.',
    'Distance, displacement, speed and velocity': 'Velocity is speed in a given direction, so an object moving in a circle at constant speed has a changing velocity.',
    'Acceleration': 'a = Δv ÷ t; v² − u² = 2as. Acceleration from rest under gravity near Earth’s surface is about 9.8 m/s².',
    'Distance–time graphs': 'The gradient is the speed. For curved lines, draw a tangent to find the speed at a point.',
    'Velocity–time graphs': 'The gradient is the acceleration; the area under the graph is the distance travelled.',
    'Terminal velocity': 'When the resultant force is zero, the object stops accelerating and moves at terminal velocity.',
    'Newton’s first law': 'An object stays still or keeps moving at constant velocity unless a resultant force acts on it. Inertia is the tendency to stay the same.',
    'Newton’s second law': 'F = ma. Acceleration is proportional to the resultant force and inversely proportional to mass.',
    'Newton’s third law': 'When two objects interact, the forces they exert on each other are equal and opposite. They act on different objects, so they never cancel out.',
    'Stopping distances': 'Stopping distance = thinking distance + braking distance. Thinking distance depends on reaction time; braking distance on speed, road and tyre conditions.',
    'Momentum': 'p = mv. Momentum is a vector, so direction matters.',
    'Conservation of momentum': 'In a closed system, total momentum before equals total momentum after.',
    'Changes in momentum': 'F = Δp ÷ t. Increasing the time of impact reduces the force (crumple zones, airbags, seat belts).',
  });
  G('fwave', {
    'Transverse and longitudinal waves': 'Transverse waves oscillate perpendicular to the direction of energy transfer (light); longitudinal waves oscillate parallel (sound). Waves transfer energy, not matter.',
    'Properties of waves': 'v = fλ. The amplitude is the maximum displacement; the wavelength is the distance from one point to the equivalent point on the next wave.',
    'Reflection and refraction': 'Refraction happens because waves change speed in a different medium; the change in speed causes a change in direction.',
    'Sound waves': 'Sound travels as vibrations through a medium. It cannot travel through a vacuum.',
    'Ultrasound and seismic waves': 'Ultrasound (frequency above 20 kHz) is partly reflected at boundaries, used in medical and industrial imaging. S-waves cannot travel through liquids, which is evidence for the liquid outer core.',
    'The electromagnetic spectrum': 'All EM waves are transverse and travel at the same speed in a vacuum. From lowest to highest frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.',
    'Uses of EM waves': 'Radio waves (TV and radio), microwaves (satellites, cooking), infrared (heaters, cameras), visible (fibre optics), UV (sunbeds, energy-efficient lamps), X-rays and gamma rays (medical imaging and treatment).',
    'Dangers of EM waves': 'UV can cause skin cancer and premature ageing; X-rays and gamma rays are ionising and can cause mutations and cancer.',
    'Radio waves and circuits': 'Radio waves can be produced by oscillations in electrical circuits and absorbed to create an alternating current.',
    'Lenses': 'Convex lenses focus light; concave lenses spread it out. Magnification = image height ÷ object height.',
    'Visible light and colour': 'The colour of an object depends on the wavelengths it reflects; opaque objects absorb other wavelengths.',
    'Black body radiation': 'A perfect black body absorbs all radiation and is the best emitter. The temperature of the Earth depends on the rates of absorption and emission of radiation.',
  });
  G('fmag', {
    'Poles and fields': 'Field lines go from north to south; the field is strongest at the poles. A permanent magnet produces its own field; an induced magnet only becomes magnetic in a field.',
    'Electromagnets': 'Increase the strength by increasing current, adding more turns, or using an iron core.',
    'Fleming’s left-hand rule': 'First finger: field, second finger: current, thumb: motion (force). F = BIl.',
    'Electric motors': 'A current-carrying coil in a magnetic field experiences forces that make it rotate. A split-ring commutator reverses the current every half turn.',
    'Loudspeakers': 'An alternating current in a coil causes forces that make the cone vibrate, producing sound waves.',
    'The generator effect': 'When a conductor moves relative to a magnetic field, a p.d. is induced. If the circuit is complete, a current flows.',
    'Alternators and dynamos': 'Alternators produce AC using slip rings; dynamos produce DC using a split-ring commutator.',
    'Microphones': 'Sound waves move a diaphragm attached to a coil in a magnetic field, inducing a p.d. that matches the sound wave.',
    'Transformers': 'Vp ÷ Vs = np ÷ ns. Transformers only work with AC, because a changing current is needed to produce a changing magnetic field.',
  });
  G('fspace', {
    'The solar system': 'Our solar system is in the Milky Way galaxy. It contains the Sun, eight planets, dwarf planets, moons, asteroids and comets.',
    'Life cycle of a star': 'Stars are stable during the main sequence because the outward pressure from fusion balances the inward force of gravity. Elements heavier than iron are made in supernovae.',
    'Orbital motion': 'Gravity provides the centripetal force for orbits. If an object’s speed changes, the radius of its orbit must change.',
    'Red-shift and the Big Bang': 'Light from distant galaxies is red-shifted, and more distant galaxies have greater red-shift — evidence that the universe is expanding, supporting the Big Bang theory.',
  });
  G('feq', {
    'Energy equations': 'Ek = ½mv², Ep = mgh, E = mcΔθ, P = E ÷ t, efficiency = useful output ÷ total input.',
    'Electricity equations': 'Q = It, V = IR, P = VI, P = I²R, E = Pt, E = QV.',
    'Forces and motion equations': 'W = mg, W = Fs, F = ke, M = Fd, p = mv, F = ma, a = Δv ÷ t.',
    'Waves and other equations': 'v = fλ, ρ = m ÷ V, p = F ÷ A.',
    'Equations you are given': 'You are given equations such as v² − u² = 2as, E = ½ke², E = mL and F = BIl. Practise using them, not just finding them.',
  });
  G('frp', {
    'Specific heat capacity practical': 'Insulate the block to reduce energy loss; plot temperature against time and use the gradient. Results are often higher than expected because energy is lost.',
    'Thermal insulation': 'Use the same volume of hot water, the same starting temperature, and measure the temperature drop over a fixed time.',
    'Resistance': 'Measure resistance for different lengths of wire. Resistance is directly proportional to length.',
    'I–V characteristics practical': 'Use a variable resistor to change the current; reverse the power supply to get negative values.',
    'Density practical': 'For irregular objects, use a displacement can to find volume.',
    'Force and extension': 'Measure the extension, not the length. Use a pointer to reduce parallax error.',
    'Acceleration': 'Use light gates to measure acceleration; keep the total mass constant when changing the force.',
    'Waves': 'Use a ripple tank or vibrating string. Measure several wavelengths and divide to reduce uncertainty.',
    'Light': 'Draw ray diagrams to measure angles of incidence and refraction.',
    'Radiation and absorption': 'Use a Leslie cube to compare emission from surfaces: matt black emits most, shiny silver least.',
  });
  G('fsk', {
    'Command words': '“Explain” needs a reason; “describe” needs what happens; “compare” needs similarities and differences.',
    'Calculations': 'Write the equation, substitute values with units, rearrange if needed, and give your answer with the correct unit and sensible significant figures.',
    'Six-mark answers': 'Plan your answer in a logical order, use key words and link points with “because” and “so”.',
    'Graphs': 'Draw lines of best fit, label axes with units, and use a large scale.',
  });
})();
