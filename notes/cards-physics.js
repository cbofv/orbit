/* The Orchard: hand-written flashcards for Physics (AQA 8463), in exam wording.
   Equation cards give the equation and units; calculation cards give a worked answer. */
(function () {
  const C = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { cards: v }])) });

  C('fen', {
    'Energy stores and systems': [['Name eight energy stores.', 'Kinetic, gravitational potential, elastic potential, thermal (internal), chemical, magnetic, electrostatic, nuclear.'], ['Describe the energy transfer when a ball is thrown upwards.', 'Kinetic store decreases; gravitational potential store increases.'], ['What is a system?', 'An object or group of objects.']],
    'Kinetic energy': [['Write the kinetic energy equation with units.', 'Eₖ = ½mv²: energy (J), mass (kg), speed (m/s).'], ['Calculate Eₖ of a 2 kg ball at 3 m/s.', '0.5 × 2 × 9 = 9 J.'], ['What happens to Eₖ if speed doubles?', 'It quadruples.']],
    'Gravitational potential energy': [['Write the GPE equation with units.', 'Eₚ = mgh: energy (J), mass (kg), g (N/kg), height (m).'], ['Calculate the GPE gained by a 60 kg person climbing 5 m (g = 9.8 N/kg).', '60 × 9.8 × 5 = 2940 J.']],
    'Elastic potential energy': [['Write the elastic potential energy equation.', 'Eₑ = ½ke² (k in N/m, e in m).'], ['A spring (k = 40 N/m) stretches 0.1 m. Calculate Eₑ.', '0.5 × 40 × 0.01 = 0.2 J.']],
    'Specific heat capacity': [['Define specific heat capacity.', 'The energy needed to raise the temperature of 1 kg of a substance by 1 °C.'], ['Write the equation for change in thermal energy.', 'ΔE = mcΔθ.'], ['How much energy heats 0.5 kg of water (c = 4200 J/kg °C) by 10 °C?', '0.5 × 4200 × 10 = 21 000 J.']],
    'Power': [['Define power.', 'The rate at which energy is transferred or work is done.'], ['Write two power equations.', 'P = E ÷ t and P = W ÷ t.'], ['What is 1 watt?', 'An energy transfer of 1 joule per second.']],
    'Conservation of energy': [['State the law of conservation of energy.', 'Energy can be transferred usefully, stored or dissipated, but cannot be created or destroyed.'], ['What happens to wasted energy?', 'It is dissipated, usually to the surroundings as thermal energy.']],
    'Reducing wasted energy': [['Give two ways to reduce unwanted energy transfers.', 'Lubrication and thermal insulation.'], ['How does wall thickness affect the rate of cooling of a building?', 'Thicker walls (with lower thermal conductivity) reduce the rate of cooling.']],
    'Efficiency': [['Write the efficiency equation.', 'Efficiency = useful output energy ÷ total input energy (or useful power out ÷ total power in).'], ['A motor uses 200 J and wastes 50 J. Calculate its efficiency.', '150 ÷ 200 = 0.75 (75%).']],
    'Non-renewable resources': [['Name three non-renewable energy resources.', 'Coal, oil, gas (and nuclear fuel).'], ['Give one advantage and one disadvantage of fossil fuels.', 'Reliable and able to meet demand; but release CO₂ (global warming).']],
    'Renewable resources': [['Define a renewable energy resource.', 'One that is being (or can be) replenished as it is used.'], ['Give a disadvantage of wind power.', 'Unreliable (depends on wind) and visual impact.'], ['Why is hydro-electric power useful?', 'Reliable and can respond quickly to demand.']],
    'Trends in energy use': [['How has UK electricity generation changed recently?', 'Coal has fallen sharply; renewables (especially wind and solar) have grown.']],
  });

  C('felec', {
    'Circuit symbols': [['How is an ammeter connected?', 'In series.'], ['How is a voltmeter connected?', 'In parallel across the component.']],
    'Charge and current': [['Write the charge equation with units.', 'Q = It: charge (C), current (A), time (s).'], ['Calculate the charge when 2 A flows for 30 s.', '60 C.'], ['What is electric current?', 'The rate of flow of electrical charge.']],
    'Potential difference and resistance': [['Write the equation linking V, I and R.', 'V = IR.'], ['A 9 V battery drives 0.3 A through a resistor. Find R.', '9 ÷ 0.3 = 30 Ω.'], ['How does wire length affect resistance?', 'Resistance is directly proportional to length.']],
    'I–V characteristics': [['Describe the I–V graph of an ohmic conductor.', 'A straight line through the origin (constant resistance at constant temperature).'], ['Why does a filament lamp’s resistance increase?', 'As current increases, the filament gets hotter.'], ['What does a diode do?', 'Lets current flow in one direction only (very high resistance in reverse).']],
    'Thermistors and LDRs': [['How does a thermistor’s resistance change with temperature?', 'Resistance decreases as temperature increases.'], ['How does an LDR’s resistance change with light?', 'Resistance decreases as light intensity increases.']],
    'Series circuits': [['Give three rules for series circuits.', 'Same current through each component; p.d. shared; total resistance = sum of resistances.'], ['Find total resistance of 4 Ω and 6 Ω in series.', '10 Ω.']],
    'Parallel circuits': [['Give two rules for parallel circuits.', 'Same p.d. across each branch; total current = sum of branch currents.'], ['Why does adding a resistor in parallel decrease total resistance?', 'It provides another path for current, so total current increases.']],
    'Direct and alternating current': [['Give the frequency and p.d. of UK mains.', '50 Hz and about 230 V.'], ['What is the difference between a.c. and d.c.?', 'a.c. repeatedly reverses direction; d.c. flows one way.']],
    'Mains electricity and the plug': [['Give the colours of the live, neutral and earth wires.', 'Live: brown. Neutral: blue. Earth: green and yellow.'], ['What is the p.d. of the earth wire?', '0 V.'], ['Why is the live wire dangerous even when switched off?', 'It is still at a high potential; touching it can cause current to flow through you to earth.']],
    'Electrical power': [['Write two equations for electrical power.', 'P = VI and P = I²R.'], ['A 12 V bulb draws 2 A. Calculate the power.', '24 W.']],
    'Energy transfers in appliances': [['Write two equations for energy transferred electrically.', 'E = Pt and E = QV.'], ['A 100 W lamp is on for 60 s. Calculate the energy.', '6000 J.']],
    'The National Grid': [['Why is electricity transmitted at a high p.d.?', 'For the same power the current is lower, so less energy is lost heating the cables.'], ['What do step-down transformers do?', 'Decrease the p.d. to a safe level for homes.']],
    'Static charge': [['How do insulators become charged when rubbed?', 'Electrons are transferred from one material to the other.'], ['What charge does the material that gains electrons have?', 'Negative.']],
    'Electric fields': [['Describe the electric field around a charged object.', 'Strongest close to the object and weaker with distance; lines point away from positive charges.'], ['Why does sparking occur?', 'A strong field ionises the air, letting charge flow.']],
  });

  C('fpart', {
    'Density': [['Write the density equation with units.', 'ρ = m ÷ V: kg/m³, kg, m³.'], ['Why are gases much less dense than solids?', 'Their particles are much further apart.'], ['How do you find the volume of an irregular object?', 'Displacement of water (eureka can or measuring cylinder).']],
    'Changes of state': [['Is mass conserved when a substance changes state?', 'Yes.'], ['How is a physical change different from a chemical change?', 'The material recovers its original properties if the change is reversed.']],
    'Internal energy': [['Define internal energy.', 'The total kinetic and potential energy of all the particles in a system.'], ['What two effects can heating a system have?', 'Raise its temperature or change its state.']],
    'Specific latent heat': [['Define specific latent heat.', 'The energy needed to change the state of 1 kg of a substance with no change in temperature.'], ['Write the equation for energy to change state.', 'E = mL.'], ['Why is a heating graph flat during melting?', 'Energy breaks bonds (increasing potential energy) rather than raising temperature.']],
    'Particle motion in gases': [['How is gas temperature related to its molecules?', 'Temperature is related to the average kinetic energy of the molecules.'], ['Why does pressure increase when a gas is heated at constant volume?', 'Molecules move faster, colliding with the walls more often and with more force.']],
    'Pressure in gases': [['What is pV = constant used for?', 'A fixed mass of gas at constant temperature.'], ['Why does increasing volume decrease gas pressure?', 'Molecules collide with the walls less often.']],
    'Increasing the pressure of a gas': [['Why does a bicycle pump get warm?', '(HT) Work done on the gas increases its internal energy and temperature.']],
  });

  C('fatom', {
    'Structure of the atom': [['What happens when an electron absorbs electromagnetic radiation?', 'It moves to a higher energy level (further from the nucleus).'], ['How does an atom become a positive ion?', 'It loses one or more outer electrons.']],
    'Development of the model': [['What were the three results of alpha scattering?', 'Most passed straight through; some deflected; a few bounced back.'], ['What did each result show?', 'Mostly empty space; nucleus is positive; mass concentrated in the nucleus.']],
    'Radioactive decay': [['Define activity and give its unit.', 'The rate at which unstable nuclei decay; becquerel (Bq).'], ['What is count-rate?', 'The number of decays recorded each second by a detector.'], ['Why is radioactive decay random?', 'You can’t predict which nucleus will decay next.']],
    'Alpha, beta and gamma': [['What is an alpha particle?', 'Two protons and two neutrons (a helium nucleus).'], ['What stops beta radiation?', 'A few mm of aluminium.'], ['Which radiation is most ionising?', 'Alpha.'], ['What is gamma radiation?', 'Electromagnetic radiation from the nucleus.']],
    'Nuclear equations': [['How do mass and atomic numbers change in alpha decay?', 'Mass number −4, atomic number −2.'], ['How do they change in beta decay?', 'Mass number unchanged, atomic number +1.']],
    'Half-life': [['Define half-life.', 'The time for the number of unstable nuclei (or count rate) to halve.'], ['A source has 1200 Bq and a half-life of 5 days. What is the activity after 15 days?', '150 Bq.'], ['What fraction remains after 4 half-lives?', '1/16.']],
    'Contamination and irradiation': [['Define contamination.', 'The unwanted presence of materials containing radioactive atoms on other materials.'], ['Define irradiation.', 'Exposing an object to nuclear radiation; it does not become radioactive.']],
    'Background radiation': [['Give two natural sources of background radiation.', 'Rocks (radon gas) and cosmic rays.'], ['Give a man-made source of background radiation.', 'Fallout from nuclear weapons testing or accidents.']],
    'Uses of nuclear radiation': [['Why are gamma emitters with short half-lives used as medical tracers?', 'Gamma passes out of the body to be detected; a short half-life limits the dose.']],
    'Nuclear fission': [['Define nuclear fission.', 'The splitting of a large, unstable nucleus into two smaller nuclei, releasing energy and neutrons.'], ['What starts induced fission?', 'Absorption of a neutron.'], ['How is a chain reaction controlled in a reactor?', 'Control rods absorb neutrons.']],
    'Nuclear fusion': [['Define nuclear fusion.', 'The joining of two light nuclei to form a heavier nucleus, releasing energy.'], ['Why is fusion hard to achieve on Earth?', 'Very high temperatures and pressures are needed to overcome repulsion between nuclei.']],
  });

  C('fforce', {
    'Scalars and vectors': [['Define a vector.', 'A quantity with magnitude and direction.'], ['Give two scalars and two vectors.', 'Scalars: speed, distance (mass, energy). Vectors: velocity, force (displacement, acceleration).']],
    'Contact and non-contact forces': [['Give three non-contact forces.', 'Gravitational, electrostatic, magnetic.'], ['Give three contact forces.', 'Friction, air resistance, tension, normal contact force.']],
    'Weight and gravity': [['Write the weight equation.', 'W = mg.'], ['What is the weight of a 50 kg mass on Earth?', '490 N.']],
    'Resultant forces': [['What is a resultant force?', 'A single force with the same effect as all the forces acting.'], ['Forces of 10 N right and 4 N left act on a box. Resultant?', '6 N to the right.']],
    'Work done': [['Write the work done equation.', 'W = Fs.'], ['What is 1 joule of work?', 'A force of 1 N moving an object 1 m.'], ['What happens when work is done against friction?', 'The temperature of the object rises.']],
    'Elasticity': [['Write Hooke’s law.', 'F = ke.'], ['Define elastic deformation.', 'The object returns to its original shape when the forces are removed.'], ['What is the limit of proportionality?', 'The point beyond which extension is no longer proportional to force.']],
    'Moments': [['Write the moment equation.', 'M = Fd (d = perpendicular distance from the pivot).'], ['State the principle of moments.', 'For a balanced object, total clockwise moments = total anticlockwise moments.']],
    'Levers and gears': [['How do gears act as force multipliers?', 'A small gear driving a larger gear turns it more slowly with a larger moment.']],
    'Pressure in fluids': [['Write the pressure equation.', 'p = F ÷ A.'], ['Write the equation for pressure due to a column of liquid.', '(HT) p = hρg.']],
    'Upthrust and atmospheric pressure': [['Why does atmospheric pressure decrease with height?', 'There is less air (fewer molecules, less weight of air) above.'], ['What causes upthrust?', '(HT) Greater pressure on the bottom surface than the top.']],
    'Distance, displacement, speed and velocity': [['What is the typical walking speed?', 'About 1.5 m/s.'], ['What is the speed of sound in air?', 'About 330 m/s.'], ['Why does an object moving in a circle at constant speed have a changing velocity?', 'Its direction keeps changing.']],
    'Acceleration': [['Write the acceleration equation.', 'a = Δv ÷ t.'], ['A car goes from 0 to 20 m/s in 5 s. Calculate a.', '4 m/s².'], ['What is the acceleration of free fall near Earth?', 'About 9.8 m/s².']],
    'Distance–time graphs': [['What does the gradient of a distance–time graph show?', 'Speed.'], ['What does a horizontal line show?', 'The object is stationary.']],
    'Velocity–time graphs': [['What does the gradient of a velocity–time graph show?', 'Acceleration.'], ['What does the area under a velocity–time graph show?', '(HT) Distance travelled.']],
    'Terminal velocity': [['Explain why a falling object reaches terminal velocity.', 'As speed increases, air resistance increases until it equals weight; the resultant force is zero so speed is constant.']],
    'Newton’s first law': [['State Newton’s first law.', 'If the resultant force is zero, a stationary object stays still and a moving object continues at the same velocity.'], ['What is inertia?', '(HT) The tendency of objects to stay at rest or in uniform motion.']],
    'Newton’s second law': [['State Newton’s second law as an equation.', 'F = ma.'], ['A 2 kg trolley has a resultant force of 6 N. Calculate a.', '3 m/s².']],
    'Newton’s third law': [['State Newton’s third law.', 'When two objects interact, the forces they exert on each other are equal and opposite.']],
    'Stopping distances': [['Define stopping distance.', 'Thinking distance + braking distance.'], ['Give three factors affecting reaction time.', 'Tiredness, drugs, alcohol, distractions.'], ['Give three factors affecting braking distance.', 'Speed, wet or icy roads, worn brakes or tyres.']],
    'Momentum': [['Write the momentum equation.', '(HT) p = mv (kg m/s).'], ['Calculate the momentum of a 1000 kg car at 20 m/s.', '(HT) 20 000 kg m/s.']],
    'Conservation of momentum': [['State conservation of momentum.', '(HT) In a closed system, total momentum before an event equals total momentum after.']],
    'Changes in momentum': [['Write the equation for force and change in momentum.', '(HT) F = mΔv ÷ Δt.'], ['How do air bags reduce injury?', '(HT) They increase the time of impact, reducing the rate of change of momentum and so the force.']],
  });

  C('fwave', {
    'Transverse and longitudinal waves': [['Describe a transverse wave.', 'Oscillations are perpendicular to the direction of energy transfer.'], ['Describe a longitudinal wave.', 'Oscillations are parallel to the direction of energy transfer, with compressions and rarefactions.'], ['Give an example of each.', 'Transverse: light (any EM wave), ripples on water. Longitudinal: sound.']],
    'Properties of waves': [['Write the wave speed equation.', 'v = fλ.'], ['Define amplitude.', 'The maximum displacement of a point on a wave from its undisturbed position.'], ['A wave has f = 200 Hz and λ = 1.5 m. Calculate v.', '300 m/s.'], ['Write the period equation.', 'T = 1 ÷ f.']],
    'Reflection and refraction': [['What is refraction?', 'A change in direction when a wave crosses a boundary at an angle, because its speed changes.'], ['Which way does light bend entering glass from air?', 'Towards the normal (it slows down).']],
    'Sound waves': [['What is the range of human hearing?', '(HT) About 20 Hz to 20 kHz.']],
    'Ultrasound and seismic waves': [['What is ultrasound?', '(HT) Sound above 20 kHz.'], ['Why can’t S-waves travel through the outer core?', '(HT) S-waves are transverse and can’t travel through liquids.']],
    'The electromagnetic spectrum': [['List the EM spectrum from lowest to highest frequency.', 'Radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays.'], ['What is the speed of EM waves in a vacuum?', '3 × 10⁸ m/s.']],
    'Uses of EM waves': [['Give a use of microwaves.', 'Satellite communications or cooking.'], ['Give a use of infrared.', 'Heaters, cooking, infrared cameras.'], ['Give a use of X-rays.', 'Medical imaging.']],
    'Dangers of EM waves': [['What harm can ultraviolet cause?', 'Premature skin ageing and skin cancer.'], ['Why are X-rays and gamma rays dangerous?', 'They are ionising and can cause gene mutation and cancer.']],
    'Radio waves and circuits': [['How do radio waves produce a current in an aerial?', '(HT) Absorbed radio waves induce an alternating current at the same frequency.']],
    'Lenses': [['Write the magnification equation for lenses.', 'Magnification = image height ÷ object height.'], ['What type of image does a concave lens produce?', 'Always virtual.']],
    'Visible light and colour': [['Why does a red object look red?', 'It reflects red light and absorbs other wavelengths.'], ['How does a colour filter work?', 'It transmits some wavelengths and absorbs others.']],
    'Black body radiation': [['Define a perfect black body.', 'An object that absorbs all the radiation incident on it.'], ['What happens to the radiation emitted as an object gets hotter?', 'It emits more radiation in a given time, and at shorter wavelengths.']],
  });

  C('fmag', {
    'Poles and fields': [['What is an induced magnet?', 'A material that becomes magnetic when in a magnetic field.'], ['Which way do magnetic field lines point?', 'From north to south.'], ['Name four magnetic materials.', 'Iron, steel, cobalt and nickel.']],
    'Electromagnets': [['How can the strength of a solenoid’s field be increased?', 'Add an iron core, more turns or more current.'], ['Describe the field inside a solenoid.', 'Strong and uniform.']],
    'Fleming’s left-hand rule': [['What do the fingers represent in Fleming’s left-hand rule?', '(HT) First finger: field. Second finger: current. Thumb: motion (force).'], ['Write the motor effect equation.', '(HT) F = BIl.']],
    'Electric motors': [['Why does a coil carrying a current in a magnetic field rotate?', '(HT) Forces on opposite sides act in opposite directions, producing a turning effect.'], ['What does a split-ring commutator do?', '(HT) Reverses the current every half turn so the coil keeps turning one way.']],
    'Loudspeakers': [['How does a loudspeaker produce sound?', '(HT) An alternating current makes the coil and cone vibrate in a magnetic field, creating pressure waves.']],
    'The generator effect': [['What induces a potential difference in a conductor?', '(HT) Moving it relative to a magnetic field, or changing the field around it.'], ['How can the induced p.d. be increased?', '(HT) Move faster, use a stronger magnet or more turns.']],
    'Alternators and dynamos': [['What is the difference between an alternator and a dynamo?', '(HT) Alternator: slip rings, a.c. Dynamo: split-ring commutator, d.c.']],
    'Microphones': [['How does a microphone work?', '(HT) Sound waves vibrate a diaphragm and coil in a magnetic field, inducing a varying p.d.']],
    'Transformers': [['Write the transformer equation.', '(HT) Vp ÷ Vs = np ÷ ns.'], ['Why do transformers need a.c.?', '(HT) A changing magnetic field is needed to induce a p.d. in the secondary coil.'], ['Why is the core made of iron?', '(HT) It is easily magnetised.']],
  });

  C('fspace', {
    'The solar system': [['What is our solar system part of?', 'The Milky Way galaxy.'], ['How did the Sun form?', 'From a cloud of dust and gas (nebula) pulled together by gravity.']],
    'Life cycle of a star': [['Give the life cycle of a star like the Sun.', 'Nebula → protostar → main sequence → red giant → white dwarf → black dwarf.'], ['What happens to a star much bigger than the Sun?', 'Red super giant → supernova → neutron star or black hole.'], ['Why is a main sequence star stable?', 'Outward pressure from fusion balances the inward pull of gravity.']],
    'Orbital motion': [['What force keeps satellites in orbit?', 'Gravity.'], ['How does orbital speed change with radius?', '(HT) Smaller orbits need higher speeds.']],
    'Red-shift and the Big Bang': [['What is red-shift?', 'An increase in the wavelength of light from distant galaxies.'], ['What does red-shift show?', 'Galaxies are moving away; the further away, the faster; the universe is expanding.'], ['Name two pieces of evidence for the Big Bang.', 'Red-shift and cosmic microwave background radiation.']],
  });
})();
