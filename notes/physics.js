/* The Orchard: complete Physics notes (AQA GCSE Physics 8463, separate science, Higher tier).
   This file is the only source of the Physics notes: app.js keeps empty NOTES objects for Physics and
   applyExtraNotes() fills them from here. Each subtopic has:
     s     a one-line summary
     p     the key facts, as labelled points (these become flashcards)
     more  [heading, points] sections that explain everything in full
     figs  [where, key, caption] diagrams from notes/figs-physics.js ('top', '' = after the key facts, or a section heading)
     g9    a Grade 9 insight (notes/g9-physics.js fills any that are missing)
   "(HT)" marks Higher-tier-only content. Equations marked "(given)" are on the Physics equation sheet;
   all others must be learned. Spec references: notes-progress/SPEC_CHECKLIST.md. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ 4.1 Energy ============ */
  add('fen', {
    'Energy stores and systems': {
      s: 'Energy is held in stores. When a system changes, energy moves from one store to another by a transfer pathway.',
      p: [
        '<b>System:</b> an object or group of objects being studied. When a system changes, the way energy is stored changes.',
        '<b>Energy stores:</b> kinetic, gravitational potential, elastic potential, thermal (internal), chemical, magnetic, electrostatic and nuclear.',
        '<b>Transfer pathways:</b> mechanical work (a force moving something), electrical work (a current), heating, and radiation (light, sound waves).',
        '<b>Unit of energy:</b> the joule (J). 1 kJ = 1000 J; 1 MJ = 1 000 000 J.',
        '<b>Thrown ball:</b> kinetic store → gravitational potential store as it rises, then back again as it falls.',
        '<b>Braking car:</b> kinetic store → thermal store of the brakes and surroundings, by friction doing work.',
        '<b>Kettle:</b> electrical work fills the thermal store of the water (and some of the kettle and air).',
      ],
      more: [
        ['What a store is', [
          'A store is a way energy is held by an object. You can calculate how much is in some stores: kinetic (½mv²), gravitational potential (mgh), elastic potential (½ke²) and thermal (mcΔθ).',
          'Kinetic: anything moving. Gravitational potential: anything raised in a gravitational field. Elastic potential: anything stretched, squashed or bent. Thermal (internal): anything warm; hotter = more.',
          'Chemical: fuels, food, batteries, where energy is released by chemical reactions. Nuclear: the nuclei of atoms, released by fission or fusion. Magnetic and electrostatic: magnets or charges that attract or repel.',
        ]],
        ['How energy is transferred', [
          'Mechanically: a force does work and moves an object, e.g. pushing a trolley, gravity pulling a falling ball.',
          'Electrically: a current transfers energy from a cell or the mains to a device.',
          'By heating: energy passes from a hotter object to a cooler one, by conduction, convection or radiation.',
          'By radiation: light and sound carry energy away, e.g. from a lamp or a loudspeaker. Light and sound are pathways, not stores.',
        ]],
        ['Describing a change', [
          'Answer in three parts: which store empties, which store fills, and the pathway between them.',
          'Example: a car accelerating. The chemical store of the fuel decreases; the kinetic store of the car increases (plus the thermal store of the engine and surroundings); energy is transferred mechanically by the driving force.',
          'Example: a spring launcher. The elastic potential store of the spring empties, the kinetic store of the ball fills, then the gravitational potential store as the ball rises.',
        ]],
        ['Exam-style question', [
          'A battery-powered fan is switched on. Describe the energy transfers. [3 marks]',
          '✓ The chemical store of the battery decreases.',
          '✓ Energy is transferred electrically to the motor, and the kinetic store of the blades increases.',
          '✓ Some energy is dissipated to the thermal store of the surroundings (and as sound).',
        ]],
        ['Common mistakes', [
          'Naming “light”, “sound” or “electrical energy” as stores: they are ways energy is transferred, not stores.',
          'Saying energy is “used up”: it is transferred to other stores, often the thermal store of the surroundings.',
        ]],
      ],
      figs: [['', 'energy-stores', ''], ['How energy is transferred', 'energy-transfers', ''], ['Describing a change', 'energy-changes', '']],
      g9: 'Top answers always name the store that empties, the store that fills and the pathway. “Gravitational potential → kinetic, transferred mechanically by the weight doing work” beats “GPE turns into KE”.',
    },
    'Kinetic energy': {
      s: 'A moving object has energy in its kinetic store: Eₖ = ½mv². It depends on mass and on speed squared.',
      p: [
        '<b>Kinetic energy equation:</b> Eₖ = ½mv², kinetic energy = 0.5 × mass × speed². Learn this one; it is not on the sheet.',
        '<b>Units:</b> energy in joules (J), mass in kilograms (kg), speed in metres per second (m/s).',
        '<b>Doubling the mass:</b> doubles the kinetic energy.',
        '<b>Doubling the speed:</b> quadruples (×4) the kinetic energy, because speed is squared.',
        '<b>Rearranged for speed:</b> v = √(2Eₖ ÷ m).',
        '<b>Rearranged for mass:</b> m = 2Eₖ ÷ v².',
      ],
      more: [
        ['Using the equation', [
          'Square the speed first, then multiply by the mass, then halve.',
          'Convert first: grams → kg (÷ 1000); km/h → m/s (÷ 3.6); kJ → J (× 1000).',
          'Kinetic energy is a scalar: it has no direction, and it is never negative.',
        ]],
        ['Worked example', [
          'A 1200 kg car travels at 15 m/s. Find its kinetic energy.',
          'Eₖ = 0.5 × 1200 × 15² = 0.5 × 1200 × 225 = 135 000 J (135 kJ).',
          'Rearranging: a 2 kg ball has 100 J of kinetic energy. v = √(2 × 100 ÷ 2) = √100 = 10 m/s.',
          'Comparing: if the car goes at 30 m/s instead, its speed doubles, so Eₖ = 4 × 135 000 = 540 000 J.',
        ]],
        ['Exam-style question', [
          'A 0.06 kg tennis ball is served at 50 m/s. Calculate its kinetic energy. [2 marks]',
          '✓ Eₖ = 0.5 × 0.06 × 50²',
          '✓ = 75 J',
        ]],
        ['Common mistakes', [
          'Forgetting to square the speed, or squaring (0.5 × v) instead of just v.',
          'Using mass in grams: always convert to kg.',
          'Forgetting the square root when finding the speed.',
        ]],
      ],
      figs: [['', 'ke-tri', '']],
      g9: 'Because Eₖ ∝ v², a small rise in speed gives a large rise in kinetic energy. That is why braking distance and crash damage rise so steeply with speed: link the two topics in longer answers.',
    },
    'Gravitational potential energy': {
      s: 'Lifting an object increases its gravitational potential energy: Eₚ = mgh. Falling transfers it back to kinetic energy.',
      p: [
        '<b>GPE equation:</b> Eₚ = mgh, gravitational potential energy = mass × gravitational field strength × height. Learn this one.',
        '<b>Units:</b> Eₚ in J, m in kg, g in N/kg, h in m.',
        '<b>g on Earth:</b> 9.8 N/kg (use the value given in the question).',
        '<b>Height:</b> the change in vertical height, not the distance along a slope.',
        '<b>Falling object:</b> GPE lost = kinetic energy gained, if air resistance is ignored.',
        '<b>Speed after falling:</b> ½mv² = mgh, so v = √(2gh). The mass cancels.',
      ],
      more: [
        ['Where the energy goes', [
          'Lifting an object: work is done against its weight, filling its gravitational potential store.',
          'Falling: weight does work, so the gravitational potential store empties and the kinetic store fills.',
          'With air resistance, some energy goes to the thermal store of the air and the object, so the speed at the bottom is less than √(2gh).',
          'A pendulum or roller coaster keeps swapping energy between the two stores; friction gradually dissipates it.',
        ]],
        ['Worked example', [
          'A 50 kg climber climbs 12 m. Eₚ = 50 × 9.8 × 12 = 5880 J.',
          'A 0.2 kg ball is dropped from 5 m. GPE lost = 0.2 × 9.8 × 5 = 9.8 J.',
          'Ignoring air resistance, Eₖ gained = 9.8 J, so v = √(2 × 9.8 ÷ 0.2) = √98 = 9.9 m/s.',
          'Check with v = √(2gh) = √(2 × 9.8 × 5) = 9.9 m/s ✓.',
        ]],
        ['Exam-style question', [
          'A skier of mass 70 kg descends a slope, dropping 40 m in height. Calculate the maximum speed at the bottom, ignoring friction. g = 9.8 N/kg. [4 marks]',
          '✓ GPE lost = 70 × 9.8 × 40 = 27 440 J',
          '✓ This equals the kinetic energy gained: 27 440 = 0.5 × 70 × v²',
          '✓ v² = 27 440 ÷ 35 = 784',
          '✓ v = 28 m/s',
        ]],
        ['Common mistakes', [
          'Using the length of a slope instead of the vertical height.',
          'Using g = 10 when the question gives 9.8.',
        ]],
      ],
      figs: [['Where the energy goes', 'falling-ball', '']],
      g9: 'In “speed after a fall” questions, set mgh = ½mv² and the mass cancels: every object dropped from the same height (without air resistance) lands at the same speed. Spotting this saves time.',
    },
    'Elastic potential energy': {
      s: 'Stretching or squashing a spring stores elastic potential energy: Eₑ = ½ke², as long as the limit of proportionality is not passed.',
      p: [
        '<b>Elastic potential energy equation:</b> Eₑ = ½ke², elastic potential energy = 0.5 × spring constant × extension² (given).',
        '<b>Spring constant k:</b> the force needed per metre of extension, in N/m. A stiffer spring has a bigger k.',
        '<b>Extension e:</b> the increase in length, in metres (new length − original length).',
        '<b>Condition:</b> only valid up to the limit of proportionality.',
        '<b>Work done:</b> the work done stretching a spring equals the elastic potential energy stored (if it is not inelastically deformed).',
      ],
      more: [
        ['Using the equation', [
          'Convert the extension to metres first: 5 cm = 0.05 m; 20 mm = 0.020 m.',
          'Square the extension, multiply by k, then halve.',
          'If you are given a force rather than k, find k from Hooke’s law first: k = F ÷ e.',
          'Area under a force–extension graph = work done = energy stored (this is why there is a ½: it is a triangle).',
        ]],
        ['Worked example', [
          'A spring with k = 200 N/m is stretched 5 cm. Eₑ = 0.5 × 200 × 0.05² = 0.5 × 200 × 0.0025 = 0.25 J.',
          'A 4 N force stretches a spring 0.08 m. k = 4 ÷ 0.08 = 50 N/m. Eₑ = 0.5 × 50 × 0.08² = 0.16 J.',
          'Check: ½Fe = 0.5 × 4 × 0.08 = 0.16 J ✓.',
        ]],
        ['Exam-style question', [
          'A catapult with k = 800 N/m is pulled back 0.15 m. Calculate the energy stored. [2 marks]',
          '✓ Eₑ = 0.5 × 800 × 0.15²',
          '✓ = 9 J',
        ]],
        ['Common mistakes', [
          'Not converting cm to m before squaring.',
          'Using the total length instead of the extension.',
        ]],
      ],
      figs: [['Using the equation', 'force-extension', '']],
      g9: 'Eₑ = ½ke² is the area of the triangle under a linear force–extension graph. Past the limit of proportionality the graph curves, the equation fails, and you would have to estimate the area instead.',
    },
    'Specific heat capacity': {
      s: 'Specific heat capacity is how much energy it takes to warm 1 kg of a substance by 1 °C. ΔE = mcΔθ.',
      p: [
        '<b>Specific heat capacity:</b> the energy needed to raise the temperature of 1 kg of a substance by 1 °C.',
        '<b>Equation:</b> ΔE = mcΔθ, change in thermal energy = mass × specific heat capacity × temperature change (given).',
        '<b>Units:</b> ΔE in J, m in kg, c in J/kg °C, Δθ in °C.',
        '<b>Water:</b> about 4200 J/kg °C, much higher than metals, so it heats and cools slowly.',
        '<b>High c:</b> needs more energy to warm up, and gives out more energy as it cools.',
        '<b>Temperature change:</b> Δθ = final temperature − starting temperature.',
      ],
      more: [
        ['Using the equation', [
          'To find energy: multiply mass × c × temperature change.',
          'To find c: c = ΔE ÷ (m × Δθ). To find the temperature rise: Δθ = ΔE ÷ (m × c).',
          'Convert grams to kg. A change of 1 °C is the same as a change of 1 K, so you can use either.',
        ]],
        ['Why it matters', [
          'Water’s high specific heat capacity makes it good for central heating and car radiators: it carries a lot of energy for a small temperature change.',
          'Storage heaters use bricks of high specific heat capacity to store energy overnight and release it slowly.',
          'Metals have low c (copper about 390 J/kg °C), so pans heat up quickly.',
        ]],
        ['Worked example', [
          'How much energy heats 2 kg of water (c = 4200 J/kg °C) from 20 °C to 70 °C?',
          'Δθ = 70 − 20 = 50 °C. ΔE = 2 × 4200 × 50 = 420 000 J (420 kJ).',
          'Finding c: 18 000 J raises a 1 kg block by 20 °C. c = 18 000 ÷ (1 × 20) = 900 J/kg °C (aluminium).',
          'Finding the rise: 12 600 J heats 0.5 kg of water. Δθ = 12 600 ÷ (0.5 × 4200) = 6 °C.',
        ]],
        ['Required practical', [
          'Heat a 1 kg block of metal with an electric heater in a hole; a thermometer sits in a second hole (with a drop of water for good contact).',
          'Measure the energy transferred with a joulemeter, or with E = Pt (power × time) or E = VIt.',
          'Record the temperature every minute; plot temperature against energy. c = 1 ÷ (mass × gradient).',
          'Wrap the block in insulation to reduce energy lost to the surroundings. Lost energy makes c seem too large.',
        ]],
        ['Exam-style question', [
          'A 0.5 kg aluminium block is heated by a 50 W heater for 300 s. Its temperature rises by 30 °C. Calculate the specific heat capacity, and explain why the true value is lower. [5 marks]',
          '✓ E = P × t = 50 × 300 = 15 000 J',
          '✓ c = ΔE ÷ (m × Δθ) = 15 000 ÷ (0.5 × 30)',
          '✓ = 1000 J/kg °C',
          '✓ Some energy is lost to the surroundings, not heating the block',
          '✓ So the measured energy is more than the energy that heated the block, making c too high',
        ]],
        ['Common mistakes', [
          'Using the final temperature instead of the change in temperature.',
          'Using mass in grams.',
        ]],
      ],
      figs: [['', 'shc-values', ''], ['Required practical', 'shc-setup', '']],
      g9: 'In the practical, energy lost to the surroundings always makes the calculated c too big (more energy was supplied than went into the block). Name the error and its direction to get the evaluation marks.',
    },
    'Power': {
      s: 'Power is the rate of transferring energy or doing work. 1 watt = 1 joule per second.',
      p: [
        '<b>Power:</b> the rate at which energy is transferred, or the rate at which work is done.',
        '<b>Power equation:</b> P = E ÷ t, power = energy transferred ÷ time. Learn this.',
        '<b>Work version:</b> P = W ÷ t, power = work done ÷ time.',
        '<b>Units:</b> P in watts (W), E or W in joules (J), t in seconds (s).',
        '<b>Watt:</b> 1 W = a transfer of 1 J of energy per second. 1 kW = 1000 W.',
        '<b>More powerful:</b> transfers the same energy in less time (or more energy in the same time).',
      ],
      more: [
        ['Comparing powers', [
          'Two motors lift the same load through the same height, so they do the same work.',
          'The one that does it in 4 s instead of 8 s has twice the power.',
          'A 2 kW kettle transfers 2000 J every second; a 3 kW kettle transfers 3000 J every second and boils water faster.',
        ]],
        ['Worked example', [
          'A kettle transfers 180 000 J in 60 s. P = 180 000 ÷ 60 = 3000 W = 3 kW.',
          'A 60 kg student runs up stairs 3 m high in 4 s. Work done = mgh = 60 × 9.8 × 3 = 1764 J. P = 1764 ÷ 4 = 441 W.',
          'Rearranged: E = P × t. A 1500 W hairdryer for 5 minutes: E = 1500 × 300 = 450 000 J.',
        ]],
        ['Exam-style question', [
          'A crane lifts a 400 kg load through 15 m in 20 s. Calculate its useful power output. g = 9.8 N/kg. [3 marks]',
          '✓ Work done = mgh = 400 × 9.8 × 15 = 58 800 J',
          '✓ P = W ÷ t = 58 800 ÷ 20',
          '✓ = 2940 W',
        ]],
        ['Common mistakes', [
          'Leaving the time in minutes: convert to seconds (× 60).',
          'Confusing power (W, a rate) with energy (J, an amount).',
        ]],
      ],
      g9: 'Power links many topics: P = E ÷ t, P = W ÷ t, P = IV and P = I²R are all the same idea (energy per second). Questions often chain them, e.g. find the work done with mgh, then divide by time.',
    },
    'Conservation of energy': {
      s: 'Energy cannot be created or destroyed, only transferred usefully, stored or dissipated.',
      p: [
        '<b>Conservation of energy:</b> energy can be transferred usefully, stored or dissipated, but cannot be created or destroyed.',
        '<b>Closed system:</b> a system where no energy enters or leaves; there is no net change in the total energy.',
        '<b>Dissipated:</b> spread out to the surroundings, usually into their thermal store, where it is less useful. Often called “wasted”.',
        '<b>Every change:</b> some energy is always dissipated, so no device is 100% efficient.',
        '<b>Total energy in = total energy out:</b> useful energy + wasted energy = input energy.',
      ],
      more: [
        ['Why energy seems to “disappear”', [
          'When a ball bounces, each bounce is lower. The energy has not vanished: it has gone to the thermal store of the ball, the floor and the air, and some as sound.',
          'Dissipated energy is spread thinly over many particles, so it warms things only slightly and is hard to use again.',
          'This is why devices waste energy through friction (heating) and sound.',
        ]],
        ['Sankey diagrams', [
          'A Sankey diagram shows energy transfers as arrows. The width of each arrow is proportional to the amount of energy.',
          'The input arrow comes in from the left; useful output goes straight on; wasted energy bends away (usually downwards).',
          'Widths of the outputs add up to the width of the input, which shows energy is conserved.',
        ]],
        ['Exam-style question', [
          'A lamp is supplied with 100 J of energy and transfers 20 J as light. Using conservation of energy, state how much energy is wasted and where it goes. [2 marks]',
          '✓ 80 J is wasted',
          '✓ It is dissipated to the thermal store of the lamp and surroundings (heating)',
        ]],
        ['Common mistakes', [
          'Saying energy is “lost” or “destroyed”: it is dissipated, and the total is the same.',
        ]],
      ],
      figs: [['Sankey diagrams', 'sankey', '']],
      g9: 'For a closed system, total energy is constant, so you can always find a missing value: wasted = input − useful. Show the subtraction and name where the wasted energy ends up (the thermal store of the surroundings).',
    },
    'Reducing wasted energy': {
      s: 'Unwanted energy transfers can be cut by reducing friction (lubrication) and reducing heat loss (insulation).',
      p: [
        '<b>Lubrication:</b> oil or grease between moving parts reduces friction, so less energy is dissipated by heating.',
        '<b>Thermal insulation:</b> materials that reduce energy transfer by heating, e.g. loft insulation.',
        '<b>Thermal conductivity:</b> how well a material conducts energy. Higher thermal conductivity = faster energy transfer by conduction.',
        '<b>Building walls:</b> thicker walls with a lower thermal conductivity make a house cool more slowly.',
        '<b>Streamlining:</b> reduces air resistance on vehicles, so less energy is wasted.',
      ],
      more: [
        ['Keeping a house warm', [
          'Loft insulation (fibreglass): traps air, a poor conductor, and reduces convection.',
          'Cavity wall insulation: foam fills the gap between walls and stops convection currents.',
          'Double glazing: a gap of air or gas between two panes reduces conduction.',
          'Draught excluders: stop warm air leaving through gaps. Thick curtains and carpets also help.',
        ]],
        ['Required practical: thermal insulators', [
          'Put hot water in a small beaker inside a larger one, with a lid. Pack the space with an insulating material.',
          'Record the temperature every 3 minutes for 15–20 minutes and plot a cooling curve.',
          'Repeat with different materials (or different thicknesses of the same material), using the same volume and starting temperature of water.',
          'The best insulator has the smallest temperature drop in the same time (the flattest cooling curve).',
        ]],
        ['Exam-style question', [
          'Explain why a house with thick walls made of a material with low thermal conductivity cools more slowly. [2 marks]',
          '✓ Low thermal conductivity means a lower rate of energy transfer by conduction',
          '✓ Thicker walls mean energy has further to travel, so the rate of energy loss is lower',
        ]],
        ['Common mistakes', [
          'Saying insulation “stops” heat loss: it reduces the rate.',
          'Saying insulation keeps the “cold out”: it keeps thermal energy in.',
        ]],
      ],
      figs: [['', 'reduce-waste', ''], ['Required practical: thermal insulators', 'insulation-setup', '']],
      g9: 'Talk about rate: insulation and lubrication reduce the rate of unwanted energy transfer; they never make it zero. Link a property (low thermal conductivity, trapped air) to the effect for full marks.',
    },
    'Efficiency': {
      s: 'Efficiency is the fraction of the input energy that is transferred usefully. It can never be more than 100%.',
      p: [
        '<b>Efficiency equation:</b> efficiency = useful output energy transfer ÷ total input energy transfer. Learn this.',
        '<b>Power version:</b> efficiency = useful power output ÷ total power input.',
        '<b>As a percentage:</b> multiply the decimal by 100.',
        '<b>Limit:</b> efficiency is always less than 1 (100%), because some energy is always dissipated.',
        '<b>No units:</b> efficiency is a ratio, so it has no units.',
        '<b>(HT) Improving efficiency:</b> reduce friction (lubricate), insulate, streamline, use better designs.',
      ],
      more: [
        ['Using the equation', [
          'Find the useful output first. If you are given wasted energy: useful = input − wasted.',
          'Rearranged: useful output = efficiency × input; input = useful output ÷ efficiency.',
          'If efficiency is given as a percentage, divide by 100 before using it (e.g. 15% → 0.15).',
        ]],
        ['Worked example', [
          'A motor uses 500 J and transfers 350 J usefully. Efficiency = 350 ÷ 500 = 0.70 = 70%.',
          'A 60 W bulb is 15% efficient. Useful power = 0.15 × 60 = 9 W; wasted power = 60 − 9 = 51 W.',
          'A motor is 40% efficient and gives 200 J useful output. Input = 200 ÷ 0.40 = 500 J.',
        ]],
        ['Sankey diagram', []],
        ['Exam-style question', [
          'An electric motor has an input power of 250 W and wastes 75 W. Calculate its efficiency. [3 marks]',
          '✓ Useful power = 250 − 75 = 175 W',
          '✓ Efficiency = 175 ÷ 250',
          '✓ = 0.7 (70%)',
        ]],
        ['Common mistakes', [
          'Giving an efficiency above 1 (100%): it is impossible, so check the division is the right way round.',
          'Dividing the wasted energy by the input instead of the useful energy.',
        ]],
      ],
      figs: [['Sankey diagram', 'sankey', 'Efficiency of this lamp = 20 ÷ 100 = 0.2 (20%)']],
      g9: 'If your answer comes out above 1, you have divided the wrong way. Examiners often give the wasted energy, not the useful energy, to see if you subtract first.',
    },
    'Non-renewable resources': {
      s: 'Fossil fuels and nuclear fuel are non-renewable: they will run out. They are reliable but harm the environment.',
      p: [
        '<b>Non-renewable:</b> a resource that is being used up faster than it can be replaced, so it will run out.',
        '<b>Examples:</b> fossil fuels (coal, oil and natural gas) and nuclear fuel (uranium, plutonium).',
        '<b>Fossil fuels (advantages):</b> reliable, can meet sudden demand quickly, relatively cheap to extract and use.',
        '<b>Fossil fuels (disadvantages):</b> release carbon dioxide (climate change) and sulfur dioxide (acid rain); will run out.',
        '<b>Nuclear (advantages):</b> no carbon dioxide while running; lots of energy from a small mass of fuel; reliable.',
        '<b>Nuclear (disadvantages):</b> radioactive waste stays dangerous for thousands of years; risk of accidents; expensive to build and decommission.',
      ],
      more: [
        ['The main energy resources', [
          'Fossil fuels (coal, oil, gas), nuclear fuel, biofuel, wind, hydro-electricity, geothermal, the tides, the Sun (solar) and water waves.',
          'Uses: transport (petrol, diesel, biofuel, electricity), electricity generation, and heating (gas, oil, electricity, solar water heaters).',
        ]],
        ['How power stations work', [
          'Burning fuel (or nuclear fission) heats water to make steam.',
          'The steam turns a turbine, which turns a generator to produce electricity.',
          'Gas power stations can start up quickly, so they are used to meet sudden rises in demand. Nuclear and coal stations take longer to start.',
        ]],
        ['Exam-style question', [
          'Give one advantage and one disadvantage of generating electricity in a nuclear power station compared with a coal power station. [2 marks]',
          '✓ Advantage: no carbon dioxide released / no contribution to global warming / more energy per kg of fuel',
          '✓ Disadvantage: produces radioactive waste that is hard to store safely / higher decommissioning costs',
        ]],
        ['Common mistakes', [
          'Saying nuclear power releases greenhouse gases while running: it does not (though building the station does).',
          'Saying fossil fuels cause the ozone hole: their main problems are CO₂ (global warming) and SO₂ (acid rain).',
        ]],
      ],
      figs: [['', 'resources', '']],
      g9: 'Evaluate rather than list: “gas is reliable and can respond quickly to demand, but releases CO₂, which contributes to climate change”. Pair each advantage with a disadvantage and reach a judgement.',
    },
    'Renewable resources': {
      s: 'Renewable resources are replenished as they are used. Most produce no CO₂ when running, but many are unreliable.',
      p: [
        '<b>Renewable:</b> a resource that is being (or can be) replenished as it is used.',
        '<b>Examples:</b> wind, solar, hydro-electricity, geothermal, tides, water waves and biofuel.',
        '<b>Reliable:</b> able to produce electricity whenever it is needed. Wind, solar and waves depend on the weather.',
        '<b>Wind and solar:</b> no fuel cost and no CO₂ when running, but unreliable (no wind, no daylight).',
        '<b>Hydro-electric:</b> reliable and quick to start, but flooding a valley destroys habitats.',
        '<b>Tidal:</b> reliable and predictable, but few suitable sites and it affects estuary habitats.',
        '<b>Geothermal:</b> reliable, but only practical in volcanic areas.',
        '<b>Biofuel:</b> made from plants or waste; carbon neutral in theory, but crops use land needed for food.',
      ],
      more: [
        ['Each resource in more detail', [
          'Wind: turbines are turned directly by the wind. Visual and noise impact; output varies.',
          'Solar: solar cells make electricity directly; solar panels heat water. Little output on cloudy days, none at night; high initial cost.',
          'Hydro-electric: water stored behind a dam falls through turbines. Can respond to demand within seconds.',
          'Tidal: a barrage traps water at high tide and releases it through turbines. Two tides a day, at known times.',
          'Waves: floating generators are moved up and down by waves. Unreliable; hazard to boats.',
          'Geothermal: hot rocks underground heat water to steam that drives turbines.',
          'Biofuel: burnt like a fossil fuel. The CO₂ released was taken in by the plants as they grew, but farming and transport release more.',
        ]],
        ['Exam-style question', [
          'Evaluate the use of wind turbines to generate electricity in the UK. [4 marks]',
          '✓ No fuel costs / no CO₂ or pollution while generating',
          '✓ Renewable, so it will not run out',
          '✓ Unreliable: no electricity when there is little wind (or too much); needs backup',
          '✓ Visual / noise impact; a judgement, e.g. useful as part of a mix with reliable sources',
        ]],
        ['Common mistakes', [
          'Saying renewables have “no” environmental impact: building them and their land use both have effects.',
          'Confusing tidal (predictable, the Moon) with wave power (weather dependent).',
        ]],
      ],
      figs: [['', 'resources', '']],
      g9: 'Reliability and predictability are different: tidal is predictable but output still varies through the day; hydro-electric is reliable because water can be stored and released on demand. Use the exact word the question needs.',
    },
    'Trends in energy use': {
      s: 'The UK is moving away from coal towards renewables and gas, mainly to cut carbon emissions. Cost, politics and reliability slow the change.',
      p: [
        '<b>Past century:</b> fossil fuels have been the main energy resource.',
        '<b>Recent trend in the UK:</b> coal has fallen sharply; wind and solar have grown greatly; gas is still large.',
        '<b>Reasons for change:</b> concern about climate change, fossil fuels running out, government targets, and falling costs of renewables.',
        '<b>Barriers:</b> cost of building new power stations, public opinion (e.g. wind farms near homes), politics, and the reliability of renewables.',
        '<b>Science’s role:</b> science can identify environmental problems, but solving them also depends on political, social, ethical and economic factors.',
      ],
      more: [
        ['Reading energy data', [
          'You may be given a graph or table of energy use. Describe the trend (rising, falling, levelling off) and quote numbers with units.',
          'Use comparisons: “wind generation rose from about 1% to over 25% of UK electricity between 2005 and 2024” (example; use the data you are given).',
          'Suggest reasons only after describing what the data shows.',
        ]],
        ['Why change is slow', [
          'Renewables are less reliable, so backup (often gas) is still needed for when demand peaks.',
          'Building new stations and upgrading the National Grid takes years and costs billions.',
          'People may oppose wind farms, tidal barrages or nuclear stations near them.',
          'Some countries rely on cheap local coal or gas, so the choice is also economic and political.',
        ]],
        ['Exam-style question', [
          'Suggest two reasons why the UK still generates electricity from gas. [2 marks]',
          '✓ Gas power stations are reliable / can be started quickly to meet changes in demand',
          '✓ Renewables are unreliable / not enough capacity yet / gas is cheaper than building new capacity',
        ]],
        ['Common mistakes', [
          'Describing a graph without quoting any data from it.',
        ]],
      ],
      figs: [['', 'energy-uses', '']],
      g9: 'In data questions, describe then explain: quote figures with units for the trend, then give a reason linked to climate change, cost or reliability. Separate what science shows from what society decides.',
    },
  });

  /* ============ 4.2 Electricity ============ */
  add('felec', {
    'Circuit symbols': {
      s: 'Circuit diagrams use standard symbols. You must be able to draw and recognise all of them.',
      p: [
        '<b>Cell and battery:</b> a cell is one long and one short line (long = positive); a battery is two or more cells joined.',
        '<b>Switch:</b> open (off) breaks the circuit; closed (on) completes it.',
        '<b>Resistor and variable resistor:</b> a rectangle; a variable resistor has an arrow through it and is used to change the current.',
        '<b>Lamp:</b> a circle with a cross; it lights when current flows.',
        '<b>Fuse:</b> a rectangle with a line through it; it melts if the current is too big.',
        '<b>Ammeter:</b> a circle with A; measures current; always connected in series.',
        '<b>Voltmeter:</b> a circle with V; measures potential difference; always connected in parallel across a component.',
        '<b>Diode:</b> a triangle pointing at a bar; lets current flow in one direction only.',
        '<b>LED:</b> a diode that emits light (arrows pointing out).',
        '<b>Thermistor and LDR:</b> resistors whose resistance changes with temperature (thermistor) or light (LDR, arrows pointing in).',
      ],
      more: [
        ['Drawing circuits', [
          'Use a ruler; draw wires as straight lines with right-angled corners; leave no gaps.',
          'Put the ammeter anywhere in the same loop as the component (it is in series). Put the voltmeter on its own loop across the component.',
          'Mark junctions with a dot where wires join.',
        ]],
        ['Exam-style question', [
          'Draw a circuit to measure the resistance of a lamp, using a cell, a lamp, an ammeter and a voltmeter. [3 marks]',
          '✓ Cell, lamp and ammeter in series in one loop',
          '✓ Voltmeter in parallel across the lamp',
          '✓ Correct symbols used throughout',
        ]],
        ['Common mistakes', [
          'Putting the voltmeter in series: it has a very high resistance, so almost no current would flow.',
          'Mixing up the LED arrows (pointing out) with the LDR arrows (pointing in).',
        ]],
      ],
      figs: [['top', 'circuit-symbols', ''], ['Drawing circuits', 'basic-circuit', '']],
      g9: 'Meters only work if connected correctly: an ammeter has almost zero resistance so must be in series; a voltmeter has a very high resistance so must be in parallel. Explaining this earns marks in “why” questions.',
    },
    'Charge and current': {
      s: 'Current is the rate of flow of electric charge. Q = It. In a single loop the current is the same everywhere.',
      p: [
        '<b>Current:</b> the rate of flow of electrical charge. In metal wires the charge is carried by electrons.',
        '<b>Charge equation:</b> Q = It, charge flow = current × time. Learn this.',
        '<b>Units:</b> charge in coulombs (C), current in amperes (A), time in seconds (s).',
        '<b>1 ampere:</b> a flow of 1 coulomb of charge per second.',
        '<b>Closed circuit:</b> charge only flows if there is a complete circuit with a source of potential difference (e.g. a cell).',
        '<b>Single loop:</b> the current is the same at every point in a single closed loop.',
      ],
      more: [
        ['What is actually flowing', [
          'In a metal, electrons are free to move. A cell pushes them round the circuit.',
          'Conventional current is drawn from + to −. Electrons actually move the other way, from − to +.',
          'Current is not used up by components: the same current leaves a lamp as enters it. Energy is transferred, not charge.',
        ]],
        ['Worked example', [
          'A current of 0.5 A flows for 2 minutes. t = 2 × 60 = 120 s. Q = 0.5 × 120 = 60 C.',
          'Rearranged: 300 C passes in 1 minute. I = Q ÷ t = 300 ÷ 60 = 5 A.',
          'How long for 90 C at 1.5 A? t = Q ÷ I = 90 ÷ 1.5 = 60 s.',
        ]],
        ['Exam-style question', [
          'A phone charger supplies 0.8 A for 2 hours. Calculate the charge that flows. [3 marks]',
          '✓ t = 2 × 60 × 60 = 7200 s',
          '✓ Q = I × t = 0.8 × 7200',
          '✓ = 5760 C',
        ]],
        ['Common mistakes', [
          'Leaving time in minutes or hours: convert to seconds.',
          'Saying current is used up by a lamp.',
        ]],
      ],
      g9: 'Keep charge, current and energy separate: charge (C) is the stuff that flows, current (A) is how fast it flows, and potential difference (V) is the energy each coulomb transfers. Many wrong answers mix these up.',
    },
    'Potential difference and resistance': {
      s: 'Potential difference pushes current through a circuit; resistance opposes it. V = IR.',
      p: [
        '<b>Potential difference (p.d.):</b> the energy transferred per unit of charge between two points, measured in volts (V) with a voltmeter. Also called voltage.',
        '<b>Resistance:</b> how much a component opposes the current, measured in ohms (Ω).',
        '<b>Ohm’s law equation:</b> V = IR, potential difference = current × resistance. Learn this.',
        '<b>Effect of resistance:</b> for a given p.d., the greater the resistance, the smaller the current.',
        '<b>Ohmic conductor:</b> at constant temperature, current is directly proportional to p.d., so resistance stays constant.',
        '<b>Length of wire:</b> resistance is directly proportional to the length of a wire.',
      ],
      more: [
        ['What controls the current', [
          'The current through a component depends on both its resistance and the p.d. across it.',
          'Increase the p.d. → bigger current. Increase the resistance → smaller current.',
          'Resistance in metals comes from electrons colliding with the vibrating ions of the metal. Hotter metal = more vibration = more resistance.',
        ]],
        ['Worked example', [
          'A 12 V supply drives a current through a 48 Ω resistor. I = V ÷ R = 12 ÷ 48 = 0.25 A.',
          'A lamp has 3 V across it and 0.2 A through it. R = V ÷ I = 3 ÷ 0.2 = 15 Ω.',
          'A 220 Ω resistor carries 0.05 A. V = 0.05 × 220 = 11 V.',
        ]],
        ['Required practical: resistance', [
          'Part 1: measure the resistance of different lengths of wire. Clip one crocodile clip at 0 cm and move the other along a metre ruler.',
          'Measure V and I for each length; R = V ÷ I. A graph of R against length is a straight line through the origin: R ∝ length.',
          'Keep the current low and switch off between readings so the wire does not heat up (heating would raise its resistance).',
          'Part 2: measure the total resistance of resistors in series and in parallel and compare with the rules.',
        ]],
        ['Exam-style question', [
          'A student measures 1.2 V across a wire and 0.30 A through it. Calculate the resistance of the wire. [2 marks]',
          '✓ R = V ÷ I = 1.2 ÷ 0.30',
          '✓ = 4.0 Ω',
        ]],
        ['Common mistakes', [
          'Using V = IR with current in mA: convert to A (÷ 1000).',
          'Saying a voltage “flows”: current flows; p.d. is across a component.',
        ]],
      ],
      figs: [['What controls the current', 'resistance-circuit', ''], ['Required practical: resistance', 'wire-length', '']],
      g9: 'If a wire’s graph of R against length does not pass through the origin, there is a zero error, often the resistance of the clips and leads. Spotting a systematic error like this is a top-band evaluation point.',
    },
    'I–V characteristics': {
      s: 'Plotting current against potential difference shows how a component’s resistance behaves.',
      p: [
        '<b>Fixed resistor (ohmic):</b> straight line through the origin; current ∝ p.d.; constant resistance (at constant temperature).',
        '<b>Filament lamp:</b> a curve that gets flatter; resistance increases as the filament gets hotter.',
        '<b>Diode:</b> current flows in one direction only; in reverse it has a very high resistance, so the current is zero.',
        '<b>Linear vs non-linear:</b> a resistor is linear; lamps, diodes, thermistors and LDRs are non-linear (resistance changes).',
        '<b>Resistance at a point:</b> R = V ÷ I using one point on the graph (not the gradient).',
      ],
      more: [
        ['Why a lamp curves', [
          'More current → more collisions between electrons and metal ions → filament heats up.',
          'Hotter ions vibrate more, so they get in the way of electrons more: resistance rises.',
          'So each extra volt gives a smaller rise in current, and the graph gets less steep.',
          'The graph is the same shape in both directions (reversing the p.d. just reverses the current).',
        ]],
        ['Required practical: I–V characteristics', [
          'Circuit: supply, variable resistor, ammeter in series with the component; voltmeter in parallel across the component.',
          'Change the variable resistor to get a range of p.d. values; record I and V each time.',
          'Reverse the supply connections to get negative values, then plot I (y-axis) against V (x-axis).',
          'Use a protective resistor in series with a diode so the current does not get too big.',
        ]],
        ['Exam-style question', [
          'Explain why the resistance of a filament lamp increases as the potential difference across it increases. [3 marks]',
          '✓ Larger p.d. gives a larger current',
          '✓ The filament gets hotter / its temperature increases',
          '✓ Ions vibrate more, so electrons collide with them more often, increasing resistance',
        ]],
        ['Common mistakes', [
          'Using the gradient of an I–V graph as the resistance: for a curve, use R = V ÷ I at that point.',
          'Saying a diode has “no” resistance forwards: it has low resistance once the p.d. is above about 0.6 V.',
        ]],
      ],
      figs: [['', 'iv-graphs', '']],
      g9: 'On an I–V graph a steeper line means lower resistance (it is 1/R, not R). For a curved line, never use the gradient: read V and I at the point and divide.',
    },
    'Thermistors and LDRs': {
      s: 'A thermistor’s resistance falls as it gets hotter; an LDR’s resistance falls as it gets brighter. Both are used as sensors.',
      p: [
        '<b>Thermistor:</b> resistance decreases as temperature increases.',
        '<b>Thermistor uses:</b> thermostats, fire alarms, car engine temperature sensors.',
        '<b>LDR (light dependent resistor):</b> resistance decreases as light intensity increases.',
        '<b>LDR uses:</b> automatic night lights, street lights, burglar alarms.',
        '<b>As sensors:</b> the change in resistance changes the current or p.d. in a circuit, which switches something on or off.',
      ],
      more: [
        ['Sensing circuits', [
          'A sensor in series with a fixed resistor shares the supply p.d. (a potential divider).',
          'The component with the bigger resistance gets the bigger share of the p.d.',
          'Night light: in the dark, the LDR’s resistance rises, so the p.d. across it rises; this can switch on a lamp.',
          'Fire alarm: when hot, the thermistor’s resistance falls, so the current rises, which can sound an alarm.',
        ]],
        ['Exam-style question', [
          'A thermistor and a fixed resistor are in series with a 6 V supply. Explain what happens to the p.d. across the thermistor as the temperature rises. [3 marks]',
          '✓ The thermistor’s resistance decreases as temperature rises',
          '✓ It now has a smaller share of the total resistance',
          '✓ So the p.d. across the thermistor decreases (and across the fixed resistor increases)',
        ]],
        ['Common mistakes', [
          'Getting the direction backwards: both resistances go down as the condition (heat or light) goes up.',
        ]],
      ],
      figs: [['', 'thermistor-ldr', '']],
      g9: 'In series, p.d. is shared in proportion to resistance. Use that one rule to explain every sensor circuit: whichever component’s resistance rises takes a bigger share of the p.d.',
    },
    'Series circuits': {
      s: 'In a series circuit there is one loop: the current is the same everywhere, and the p.d. is shared between components.',
      p: [
        '<b>Current:</b> the same through every component.',
        '<b>Potential difference:</b> the supply p.d. is shared between the components; the p.d.s add up to the supply p.d.',
        '<b>Total resistance:</b> R_total = R₁ + R₂ (the resistances add).',
        '<b>Adding a resistor in series:</b> increases the total resistance, so the current falls.',
        '<b>Bigger resistance:</b> gets a bigger share of the p.d. (V = IR, same I).',
        '<b>One break:</b> stops the current everywhere (e.g. old Christmas lights).',
      ],
      more: [
        ['Worked example', [
          'A 6 V battery is connected to 4 Ω and 8 Ω in series.',
          'Total resistance = 4 + 8 = 12 Ω. Current = 6 ÷ 12 = 0.5 A (the same through both).',
          'p.d. across 4 Ω = 0.5 × 4 = 2 V; across 8 Ω = 0.5 × 8 = 4 V. Check: 2 + 4 = 6 V ✓.',
        ]],
        ['Cells in series', [
          'Cells connected in series in the same direction add: two 1.5 V cells make 3 V.',
          'A cell connected the wrong way round subtracts.',
        ]],
        ['Exam-style question', [
          'A 9 V supply is connected to a 10 Ω resistor and a lamp in series. The current is 0.6 A. Calculate the p.d. across the lamp. [3 marks]',
          '✓ p.d. across resistor = 0.6 × 10 = 6 V',
          '✓ p.d. across lamp = 9 − 6',
          '✓ = 3 V',
        ]],
        ['Common mistakes', [
          'Saying the current is “used up” by the first component: it is the same all round the loop.',
        ]],
      ],
      figs: [['', 'series-parallel', ''], ['Worked example', 'series-parallel-rules', '']],
      g9: 'Most series questions are solved by finding the current first (total p.d. ÷ total resistance), then using V = IR for each component. Always check the p.d.s add up to the supply.',
    },
    'Parallel circuits': {
      s: 'In a parallel circuit each branch has the full supply p.d., and the currents in the branches add up to the total.',
      p: [
        '<b>Potential difference:</b> the same across each branch (equal to the supply p.d.).',
        '<b>Current:</b> the total current is the sum of the currents in the separate branches.',
        '<b>Total resistance:</b> less than the resistance of the smallest individual resistor.',
        '<b>Adding a resistor in parallel:</b> decreases the total resistance, so the total current increases.',
        '<b>Branch current:</b> the branch with the smaller resistance carries the bigger current.',
        '<b>Household wiring:</b> appliances are in parallel, so each gets 230 V and can be switched on and off independently.',
      ],
      more: [
        ['Why the total resistance goes down', [
          'Adding another branch gives the charge an extra path.',
          'More charge can flow for the same p.d., so the total current increases.',
          'Since R = V ÷ I, a bigger total current for the same V means a smaller total resistance.',
        ]],
        ['Worked example', [
          '12 V is across two parallel branches of 6 Ω and 4 Ω.',
          'Currents: 12 ÷ 6 = 2 A and 12 ÷ 4 = 3 A. Total current = 2 + 3 = 5 A.',
          'Total resistance = 12 ÷ 5 = 2.4 Ω, which is less than 4 Ω, the smallest resistor ✓.',
        ]],
        ['Exam-style question', [
          'Two identical lamps are connected in parallel to a cell. A third identical lamp is added in parallel. Explain what happens to the current from the cell. [3 marks]',
          '✓ The p.d. across each lamp stays the same, so each lamp has the same current',
          '✓ The total current is the sum of the branch currents',
          '✓ So the current from the cell increases (by half / to 1.5 times)',
        ]],
        ['Common mistakes', [
          'Adding resistances in parallel as if they were in series.',
          'Saying adding a resistor in parallel increases the total resistance.',
        ]],
      ],
      figs: [['', 'series-parallel', ''], ['Worked example', 'series-parallel-rules', '']],
      g9: 'You do not need a formula for parallel resistance at GCSE: find each branch current (V ÷ R), add them, then use R_total = V ÷ I_total. This always works and is easy to check.',
    },
    'Direct and alternating current': {
      s: 'Cells and batteries give direct current (one direction). The mains gives alternating current that reverses 50 times a second.',
      p: [
        '<b>Direct potential difference (d.c.):</b> the p.d. stays in one direction, so current flows one way only. Supplied by cells and batteries.',
        '<b>Alternating potential difference (a.c.):</b> the p.d. keeps reversing, so the current repeatedly changes direction.',
        '<b>UK mains:</b> a.c. with a frequency of 50 Hz and a p.d. of about 230 V.',
        '<b>50 Hz:</b> the current goes through 50 complete cycles (forwards and back) every second.',
        '<b>On a screen:</b> d.c. is a flat horizontal line; a.c. is a wave that goes above and below zero.',
      ],
      more: [
        ['Reading a.c. traces', [
          'The height of the peak above zero is the peak p.d.',
          'The time for one complete wave is the period. Frequency = 1 ÷ period.',
          'Example: one cycle takes 0.02 s, so f = 1 ÷ 0.02 = 50 Hz.',
        ]],
        ['Exam-style question', [
          'Describe the difference between the electricity from a battery and from the mains. [2 marks]',
          '✓ Battery: direct current, which flows in one direction only',
          '✓ Mains: alternating current, which repeatedly reverses direction (50 Hz, about 230 V)',
        ]],
        ['Common mistakes', [
          'Saying a.c. “goes backwards and forwards along the wire to the power station”: the electrons only jiggle back and forth a tiny distance.',
        ]],
      ],
      figs: [['', 'ac-dc', '']],
      g9: 'Transformers only work with a.c., because they need a changing magnetic field. That is the real reason mains is a.c.: it lets the National Grid step the p.d. up and down.',
    },
    'Mains electricity and the plug': {
      s: 'Appliances connect to the mains with three-core cable: live (brown), neutral (blue) and earth (green and yellow).',
      p: [
        '<b>Live wire (brown):</b> carries the alternating p.d. from the supply, about 230 V.',
        '<b>Neutral wire (blue):</b> completes the circuit; it is at or close to earth potential (0 V).',
        '<b>Earth wire (green and yellow stripes):</b> a safety wire at 0 V; it only carries a current if there is a fault.',
        '<b>Fuse:</b> in the live wire; it melts and breaks the circuit if too much current flows.',
        '<b>Danger of the live wire:</b> touching it makes a large p.d. across your body, so a current flows through you to earth. It can kill, even if the switch is off.',
        '<b>p.d. between live and earth:</b> about 230 V. Any connection between live and earth is dangerous.',
      ],
      more: [
        ['How the earth wire and fuse protect you', [
          'Fault: the live wire comes loose and touches the metal case.',
          'The earth wire connects the case to the ground, so a large current flows through the live and earth wires (low resistance path).',
          'This large current melts the fuse, which cuts off the live wire. The case is now safe to touch.',
          'Without an earth wire, someone touching the case would become the path to earth.',
        ]],
        ['Double insulation', [
          'Appliances with plastic cases do not need an earth wire, because the case cannot become live. They use two-core cable.',
        ]],
        ['Exam-style question', [
          'A person touches a live wire while standing on the ground. Explain why they get an electric shock. [2 marks]',
          '✓ The live wire is at 230 V and the person is at 0 V, so there is a large p.d. across their body',
          '✓ So a current flows through them to earth',
        ]],
        ['Common mistakes', [
          'Saying the neutral wire is at 230 V: it is near 0 V.',
          'Saying switching off at the appliance makes the live wire safe: the live wire is still at 230 V up to the switch.',
        ]],
      ],
      figs: [['', 'plug', ''], ['How the earth wire and fuse protect you', 'wire-colours', '']],
      g9: 'Explain a shock with p.d., not with “electricity”: you are at 0 V, the live wire is at 230 V, so there is a p.d. across you and current flows. The fuse and earth wire work together; neither alone protects you.',
    },
    'Electrical power': {
      s: 'The power of an appliance depends on the current through it and the p.d. across it. P = VI and P = I²R.',
      p: [
        '<b>Power:</b> the energy transferred per second, in watts (W).',
        '<b>Power equation:</b> P = VI, power = potential difference × current. Learn this.',
        '<b>Power and resistance:</b> P = I²R, power = current² × resistance. Learn this.',
        '<b>Power rating:</b> the power of an appliance when used normally, e.g. a 2 kW kettle.',
        '<b>Heating effect:</b> P = I²R shows that doubling the current quadruples the heating in a wire.',
      ],
      more: [
        ['Choosing the equation', [
          'Use P = VI when you know p.d. and current.',
          'Use P = I²R when you know current and resistance (e.g. heating in cables).',
          'You can combine with V = IR: P = VI = I × IR = I²R.',
        ]],
        ['Worked example', [
          'A 230 V kettle draws 10 A. P = 230 × 10 = 2300 W.',
          'A 3 A current through a 20 Ω heater: P = 3² × 20 = 9 × 20 = 180 W.',
          'A 60 W lamp on 230 V: I = P ÷ V = 60 ÷ 230 = 0.26 A.',
        ]],
        ['Exam-style question', [
          'A 2.3 kW heater is connected to the 230 V mains. Calculate the current, and suggest which of a 3 A, 5 A or 13 A fuse should be used. [3 marks]',
          '✓ I = P ÷ V = 2300 ÷ 230',
          '✓ = 10 A',
          '✓ 13 A fuse (just above the normal current)',
        ]],
        ['Common mistakes', [
          'Forgetting to convert kW to W.',
          'Forgetting to square the current in P = I²R.',
        ]],
      ],
      figs: [['Choosing the equation', 'power-equations', '']],
      g9: 'P = I²R is why the National Grid uses high p.d.: halving the current cuts the power wasted in the cables to a quarter. Link these two topics in longer answers.',
    },
    'Energy transfers in appliances': {
      s: 'Appliances transfer energy from the mains or batteries. The energy depends on the power and the time: E = Pt and E = QV.',
      p: [
        '<b>Energy and power:</b> E = Pt, energy transferred = power × time. Learn this.',
        '<b>Energy and charge:</b> E = QV, energy transferred = charge flow × potential difference. Learn this.',
        '<b>Units:</b> E in J, P in W, t in s, Q in C, V in V.',
        '<b>Work is done:</b> when charge flows through a circuit, energy is transferred to the components.',
        '<b>Appliance examples:</b> a kettle transfers energy to the thermal store of water; a hairdryer to kinetic (fan) and thermal stores; a drill to the kinetic store of the motor.',
        '<b>Amount transferred:</b> depends on how long the appliance is on and its power.',
      ],
      more: [
        ['Worked example', [
          'A 2 kW heater runs for 30 minutes. E = 2000 × (30 × 60) = 2000 × 1800 = 3 600 000 J = 3.6 MJ.',
          '20 C of charge passes through a 6 V battery: E = 20 × 6 = 120 J.',
          'A 1.5 V cell transfers 1.5 J to each coulomb that passes through it. That is what “1.5 V” means.',
        ]],
        ['Exam-style question', [
          'A 12 V motor draws 2 A for 5 minutes. Calculate the energy transferred. [3 marks]',
          '✓ Q = It = 2 × 300 = 600 C (or P = VI = 24 W)',
          '✓ E = QV = 600 × 12 (or E = Pt = 24 × 300)',
          '✓ = 7200 J',
        ]],
        ['Common mistakes', [
          'Using minutes instead of seconds in E = Pt.',
        ]],
      ],
      g9: 'Volts are joules per coulomb (V = E ÷ Q). Thinking of p.d. this way makes E = QV obvious and helps explain what a battery or a component does to each coulomb of charge.',
    },
    'The National Grid': {
      s: 'The National Grid links power stations to homes. Transformers step the p.d. up for transmission and down for use, so less energy is wasted.',
      p: [
        '<b>National Grid:</b> a system of cables and transformers linking power stations to consumers.',
        '<b>Step-up transformers:</b> increase the p.d. (to around 400 000 V) from the power station to the transmission cables.',
        '<b>Step-down transformers:</b> decrease the p.d. to about 230 V for safe use in homes.',
        '<b>Why high p.d.:</b> for the same power, a high p.d. means a low current (P = VI).',
        '<b>Less waste:</b> a lower current means less energy is lost heating the cables (P = I²R), so the grid is efficient.',
      ],
      more: [
        ['Step by step', [
          'Power station → step-up transformer → overhead cables (very high p.d., low current) → step-down transformer → homes and businesses.',
          'Transformers (HT detail in Magnetism) only work with a.c., which is one reason the mains is a.c.',
          'High-voltage cables are dangerous, so they are carried on tall pylons or buried.',
        ]],
        ['Worked example', [
          'A power station sends 100 MW. At 25 000 V the current is I = P ÷ V = 100 000 000 ÷ 25 000 = 4000 A.',
          'At 400 000 V the current is only 250 A, so heating losses (I²R) are 256 times smaller.',
        ]],
        ['Exam-style question', [
          'Explain why electricity is transmitted at a very high potential difference. [3 marks]',
          '✓ For the same power, a higher p.d. gives a lower current',
          '✓ A lower current means less heating of the cables',
          '✓ So less energy is wasted / the transmission is more efficient',
        ]],
        ['Common mistakes', [
          'Saying a high voltage “travels faster” or “has less resistance”.',
          'Forgetting that step-down transformers are needed for safety in homes.',
        ]],
      ],
      figs: [['', 'national-grid', '']],
      g9: 'Chain the equations: P = VI means raising V lowers I for the same power; P = I²R means the heating loss depends on I squared. Two linked steps, each with its equation, earn full marks.',
    },
    'Static charge': {
      s: 'Rubbing two insulators together moves electrons from one to the other, so both become charged (separate physics only).',
      p: [
        '<b>Charging by friction:</b> when certain insulators are rubbed together, electrons are rubbed off one and onto the other.',
        '<b>Gains electrons:</b> becomes negatively charged.',
        '<b>Loses electrons:</b> becomes positively charged (by an equal amount).',
        '<b>Only electrons move:</b> positive charges (protons) stay in the nuclei.',
        '<b>Forces:</b> like charges repel; unlike charges attract. These are non-contact forces.',
        '<b>Sparking:</b> if the p.d. between a charged object and earth gets big enough, charge jumps across the gap as a spark.',
      ],
      more: [
        ['Examples', [
          'A polythene rod rubbed with a duster gains electrons and becomes negative.',
          'An acetate rod rubbed with a duster loses electrons and becomes positive.',
          'A charged balloon sticks to a wall: it repels electrons in the wall’s surface, so the nearby surface becomes oppositely charged and attracts it.',
          'Hair stands on end after brushing: each hair has the same charge, so they repel.',
        ]],
        ['Why insulators', [
          'In a conductor, electrons would flow away and the charge would not build up. In an insulator they cannot move, so charge stays where it is.',
          'Earthing (connecting to the ground with a conductor) lets charge flow away safely, e.g. when refuelling aircraft.',
        ]],
        ['Exam-style question', [
          'A polythene rod is rubbed with a cloth and becomes negatively charged. Explain how. [2 marks]',
          '✓ Electrons are transferred from the cloth to the rod',
          '✓ The rod has more electrons than protons, so it is negative (the cloth becomes positive)',
        ]],
        ['Common mistakes', [
          'Saying positive charges (protons) are transferred: only electrons move.',
        ]],
      ],
      figs: [['', 'static-charge', '']],
      g9: 'Always explain charging in terms of electrons moving: the object that gains electrons becomes negative, the other is left positive. Any answer that moves “positive charge” loses the mark.',
    },
    'Electric fields': {
      s: 'A charged object has an electric field around it. Another charge in the field feels a force (separate physics only).',
      p: [
        '<b>Electric field:</b> the region around a charged object where another charged object feels a force.',
        '<b>Field lines:</b> point away from positive charges and towards negative charges (the direction a positive charge would move).',
        '<b>Field strength:</b> strongest close to the charged object; it gets weaker with distance (lines further apart).',
        '<b>Force:</b> the force between two charges gets stronger as they get closer.',
        '<b>Sparking:</b> a strong field ionises the air molecules, making the air conduct, so charge can jump across as a spark.',
      ],
      more: [
        ['Drawing field patterns', [
          'Isolated charged sphere: straight radial lines, at right angles to the surface, with arrows pointing out for positive and in for negative.',
          'The closer the lines, the stronger the field.',
          'Field lines never cross.',
        ]],
        ['Explaining forces and sparks', [
          'Non-contact forces between charges happen because each charge is in the other’s electric field.',
          'Near a highly charged object the field is very strong. It pulls electrons off air molecules (ionising them), and the ionised air conducts, giving a spark.',
        ]],
        ['Exam-style question', [
          'Draw the electric field around an isolated negatively charged sphere. [2 marks]',
          '✓ Radial straight lines from the surface, evenly spaced',
          '✓ Arrows pointing towards the sphere',
        ]],
        ['Common mistakes', [
          'Drawing arrows the wrong way: away from positive, towards negative.',
        ]],
      ],
      figs: [['', 'electric-field', '']],
      g9: 'Use the field to explain everything: forces between charges, why sparks happen near sharp points (strong field), and why the force falls off with distance (field lines spread out).',
    },
  });

  /* ============ 4.3 Particle model of matter ============ */
  add('fpart', {
    'Density': {
      s: 'Density is mass per unit volume: ρ = m ÷ V. The particle model explains why solids are usually densest and gases least dense.',
      p: [
        '<b>Density:</b> the mass per unit volume of a material.',
        '<b>Density equation:</b> ρ = m ÷ V, density = mass ÷ volume. Learn this.',
        '<b>Units:</b> kg/m³ (with kg and m³) or g/cm³ (with g and cm³). 1 g/cm³ = 1000 kg/m³.',
        '<b>Solids:</b> particles closely packed in a regular pattern, so usually the most dense.',
        '<b>Liquids:</b> particles close together but random, so similar density to solids.',
        '<b>Gases:</b> particles far apart, so much less dense (about 1000 times less).',
        '<b>Floating:</b> an object floats if it is less dense than the fluid it is in. Water is 1000 kg/m³ (1 g/cm³).',
      ],
      more: [
        ['Using the equation', [
          'Rearranged: m = ρ × V; V = m ÷ ρ.',
          'Use matching units: kg with m³, or g with cm³. 1 m³ = 1 000 000 cm³.',
          'Volume of a cuboid = length × width × height.',
        ]],
        ['Worked example', [
          'A 0.6 kg block has a volume of 0.0002 m³. ρ = 0.6 ÷ 0.0002 = 3000 kg/m³.',
          'A stone of mass 54 g displaces 20 cm³ of water. ρ = 54 ÷ 20 = 2.7 g/cm³ = 2700 kg/m³.',
          'Mass of 3 m³ of air (ρ = 1.2 kg/m³): m = 1.2 × 3 = 3.6 kg.',
        ]],
        ['Required practical: density', [
          'Regular solid: measure length, width and height with a ruler (or vernier callipers); calculate the volume; find the mass on a balance; ρ = m ÷ V.',
          'Irregular solid: fill a eureka (displacement) can to the spout; lower in the object on a thread; collect the displaced water in a measuring cylinder. Volume of water = volume of object.',
          'Or: read a measuring cylinder before and after adding the object; the rise is the volume.',
          'Liquid: put a measuring cylinder on a zeroed balance, add a known volume of liquid, read the mass.',
          'Read the measuring cylinder at eye level from the bottom of the meniscus.',
        ]],
        ['Exam-style question', [
          'A metal cube has sides of 2.0 cm and a mass of 72 g. Calculate its density in g/cm³. [3 marks]',
          '✓ Volume = 2.0 × 2.0 × 2.0 = 8.0 cm³',
          '✓ ρ = 72 ÷ 8.0',
          '✓ = 9.0 g/cm³',
        ]],
        ['Common mistakes', [
          'Mixing units (g with m³).',
          'Saying gas particles are bigger: they are the same size; there are just big gaps between them.',
        ]],
      ],
      figs: [['', 'density-tri', ''], ['', 'states', 'The particle model: solid, liquid, gas'], ['Required practical: density', 'eureka', '']],
      g9: 'Density depends on how closely packed the particles are and how heavy each one is. Explain a difference in density with the particle model: “in a gas the particles are much further apart, so there is less mass in each cubic metre”.',
    },
    'Changes of state': {
      s: 'Melting, freezing, boiling, evaporating, condensing and sublimating are physical changes: they are reversible and mass is conserved.',
      p: [
        '<b>Melting:</b> solid → liquid, at the melting point.',
        '<b>Freezing:</b> liquid → solid, at the same temperature as melting.',
        '<b>Boiling and evaporating:</b> liquid → gas. Boiling happens throughout the liquid at the boiling point; evaporation happens at the surface at any temperature.',
        '<b>Condensing:</b> gas → liquid.',
        '<b>Sublimating:</b> solid → gas directly, e.g. dry ice (solid carbon dioxide).',
        '<b>Mass:</b> is conserved when a substance changes state; the number of particles stays the same.',
        '<b>Physical change:</b> the material recovers its original properties if the change is reversed (unlike a chemical change).',
      ],
      more: [
        ['What happens to the particles', [
          'Melting: particles gain enough energy to break out of their fixed positions, but still touch.',
          'Boiling: particles gain enough energy to completely break away from each other.',
          'The particles themselves do not change size, shape or mass; only their arrangement and energy change.',
          'Energy is taken in when melting, boiling and sublimating; given out when freezing and condensing.',
        ]],
        ['Exam-style question', [
          '50 g of ice melts in a sealed container. State the mass of water produced and explain why. [2 marks]',
          '✓ 50 g',
          '✓ Mass is conserved in a change of state: the number of particles is the same',
        ]],
        ['Common mistakes', [
          'Saying particles expand when a substance is heated: the gaps between them get bigger, not the particles.',
          'Calling a change of state a chemical reaction.',
        ]],
      ],
      figs: [['What happens to the particles', 'states', '']],
      g9: 'A change of state changes the arrangement and potential energy of particles, not the particles themselves. That is why mass is conserved and the change is reversible: say this explicitly.',
    },
    'Internal energy': {
      s: 'Internal energy is the total kinetic and potential energy of all the particles in a system. Heating either raises the temperature or changes the state.',
      p: [
        '<b>Internal energy:</b> the total kinetic energy and potential energy of all the particles (atoms and molecules) in a system.',
        '<b>Kinetic energy part:</b> from the particles moving or vibrating; linked to temperature.',
        '<b>Potential energy part:</b> from the forces (bonds) between particles; linked to their separation and state.',
        '<b>Heating raises temperature:</b> particles gain kinetic energy and move faster.',
        '<b>Heating changes state:</b> particles gain potential energy as bonds are broken; the temperature stays the same.',
        '<b>Temperature rise depends on:</b> the mass, the material (specific heat capacity) and the energy supplied.',
      ],
      more: [
        ['Temperature is not internal energy', [
          'Temperature is linked to the average kinetic energy of the particles.',
          'Internal energy is the total of all the energy of all the particles, so it also depends on how many particles there are.',
          'A bath of warm water has more internal energy than a cup of boiling water, even though the cup is hotter.',
        ]],
        ['Exam-style question', [
          'Describe what happens to the internal energy and the particles of water as it is heated from 20 °C to 100 °C and then boils. [4 marks]',
          '✓ Internal energy increases throughout',
          '✓ From 20 °C to 100 °C, the kinetic energy of the particles increases / they move faster',
          '✓ So the temperature rises',
          '✓ While boiling, the energy increases the potential energy (breaks bonds between particles) and the temperature stays constant',
        ]],
        ['Common mistakes', [
          'Saying temperature and internal energy are the same thing.',
        ]],
      ],
      figs: [['', 'internal-energy', '']],
      g9: 'Split internal energy into kinetic (temperature) and potential (state). Then every heating question has a clear answer: if the temperature is changing, kinetic energy is rising; if it is flat, potential energy is rising.',
    },
    'Specific latent heat': {
      s: 'Specific latent heat is the energy needed to change the state of 1 kg of a substance without changing its temperature. E = mL.',
      p: [
        '<b>Latent heat:</b> the energy needed for a substance to change state.',
        '<b>Specific latent heat:</b> the energy required to change the state of 1 kg of a substance with no change in temperature.',
        '<b>Equation:</b> E = mL, energy for a change of state = mass × specific latent heat (given).',
        '<b>Units:</b> E in J, m in kg, L in J/kg.',
        '<b>Specific latent heat of fusion:</b> for changing between solid and liquid.',
        '<b>Specific latent heat of vaporisation:</b> for changing between liquid and vapour (gas).',
        '<b>Heating or cooling graph:</b> the flat sections show a change of state; the temperature does not change.',
      ],
      more: [
        ['Reading a heating curve', [
          'Sloping parts: one state is being heated; energy raises the kinetic energy of the particles, so the temperature rises (use ΔE = mcΔθ).',
          'Flat parts: a change of state; energy breaks bonds (raises potential energy), so the temperature stays constant (use E = mL).',
          'The boiling flat part is longer than the melting one: vaporisation needs much more energy than fusion (particles must separate completely).',
          'A cooling curve is the reverse: flat parts are condensing and freezing, where energy is released.',
        ]],
        ['Worked example', [
          'Energy to melt 0.5 kg of ice (L_f = 334 000 J/kg): E = 0.5 × 334 000 = 167 000 J.',
          'Energy to boil away 0.2 kg of water (L_v = 2 260 000 J/kg): E = 0.2 × 2 260 000 = 452 000 J.',
          'Finding L: 680 000 J boils away 0.3 kg of a liquid. L = E ÷ m = 680 000 ÷ 0.3 = 2 270 000 J/kg.',
        ]],
        ['Exam-style question', [
          'Calculate the energy needed to turn 2.0 kg of ice at 0 °C into water at 20 °C. Specific latent heat of fusion of ice = 334 000 J/kg; c of water = 4200 J/kg °C. [4 marks]',
          '✓ Melting: E = mL = 2.0 × 334 000 = 668 000 J',
          '✓ Heating: ΔE = mcΔθ = 2.0 × 4200 × 20 = 168 000 J',
          '✓ Total = 668 000 + 168 000',
          '✓ = 836 000 J',
        ]],
        ['Common mistakes', [
          'Using ΔE = mcΔθ during a change of state: the temperature does not change, so use E = mL.',
          'Mixing up fusion (melting) and vaporisation (boiling).',
        ]],
      ],
      figs: [['Reading a heating curve', 'heating-curve', ''], ['Worked example', 'latent-heat', '']],
      g9: 'Two-stage questions (heat then melt, or melt then heat) need both equations: E = mL for the flat part, ΔE = mcΔθ for the sloping part. Label each stage clearly and add them.',
    },
    'Particle motion in gases': {
      s: 'Gas particles move constantly and randomly. Their collisions with the walls cause pressure; hotter gas means faster particles and more pressure.',
      p: [
        '<b>Random motion:</b> gas molecules move constantly in random directions at high speeds.',
        '<b>Temperature:</b> the temperature of a gas is related to the average kinetic energy of its molecules.',
        '<b>Pressure:</b> caused by gas molecules colliding with the walls of the container; each collision exerts a force.',
        '<b>Heating at constant volume:</b> molecules move faster, so they hit the walls more often and with more force, so the pressure increases.',
        '<b>Cooling:</b> molecules slow down, so the pressure decreases.',
      ],
      more: [
        ['Why pressure rises when heated', [
          'Heating increases the kinetic energy of the molecules, so they move faster.',
          'Faster molecules hit the walls more frequently (more collisions per second).',
          'Each collision is harder (bigger change of momentum), so a bigger force.',
          'More force on the same area of wall = higher pressure.',
        ]],
        ['Exam-style question', [
          'A sealed can of gas is heated. Explain why the pressure inside increases. [3 marks]',
          '✓ The molecules gain kinetic energy / move faster',
          '✓ They collide with the walls more often',
          '✓ And with more force, so the force per unit area (pressure) increases',
        ]],
        ['Common mistakes', [
          'Saying the molecules “expand” or “get bigger” when heated.',
          'Saying the molecules hit each other more: pressure is about collisions with the walls.',
        ]],
      ],
      figs: [['', 'gas-pressure', '']],
      g9: 'A full pressure explanation has three links: faster molecules → more frequent collisions with the walls → bigger force on the walls (pressure = force ÷ area). Examiners want “more frequent” and “with more force” separately.',
    },
    'Pressure in gases': {
      s: 'For a fixed mass of gas at constant temperature, pressure × volume is constant: squeeze it and the pressure rises (separate physics only).',
      p: [
        '<b>Force on walls:</b> gas pressure produces a net force at right angles to the walls of the container (or any surface).',
        '<b>Bigger volume:</b> at constant temperature, molecules hit the walls less often, so the pressure decreases.',
        '<b>Smaller volume:</b> molecules hit the walls more often, so the pressure increases.',
        '<b>Equation:</b> pV = constant, pressure × volume = constant (given), for a fixed mass of gas at constant temperature.',
        '<b>Using it:</b> p₁V₁ = p₂V₂.',
        '<b>Units:</b> pressure in pascals (Pa), volume in m³. Any units work as long as both sides match.',
      ],
      more: [
        ['Why it works', [
          'Squeezing a gas into half the volume puts the same molecules in half the space.',
          'At the same speed, they hit each part of the wall twice as often, so the pressure doubles.',
          'The temperature must stay the same, otherwise the speed of the molecules would also change.',
          'A graph of p against V is a curve (inversely proportional); p against 1/V is a straight line through the origin.',
        ]],
        ['Worked example', [
          'A gas at 100 kPa occupies 2 m³. It is compressed to 0.5 m³ at constant temperature.',
          'p₁V₁ = p₂V₂, so p₂ = (100 × 2) ÷ 0.5 = 400 kPa.',
          'A syringe holds 60 cm³ of air at 100 kPa. Pushed in to 20 cm³: p₂ = (100 × 60) ÷ 20 = 300 kPa.',
        ]],
        ['Exam-style question', [
          'A balloon contains 0.003 m³ of gas at 100 000 Pa. It is taken deep underwater where the pressure is 150 000 Pa. Calculate its new volume, assuming the temperature stays constant. [3 marks]',
          '✓ p₁V₁ = p₂V₂: 100 000 × 0.003 = 150 000 × V₂',
          '✓ V₂ = 300 ÷ 150 000',
          '✓ = 0.002 m³',
        ]],
        ['Common mistakes', [
          'Using pV = constant when the temperature changes.',
          'Multiplying when you should divide: check that a smaller volume gives a bigger pressure.',
        ]],
      ],
      figs: [['Why it works', 'pv-graph', '']],
      g9: 'pV = constant means pressure is inversely proportional to volume: halve V, double p. Check every answer for sense: compress the gas and the pressure must go up.',
    },
    'Increasing the pressure of a gas': {
      s: 'Doing work on a gas increases its internal energy, so its temperature rises (separate physics, HT).',
      p: [
        '<b>(HT) Work:</b> work is the transfer of energy by a force.',
        '<b>(HT) Doing work on a gas:</b> compressing it transfers energy to it, increasing its internal energy.',
        '<b>(HT) Temperature rise:</b> the extra internal energy makes the molecules move faster, so the temperature rises.',
        '<b>(HT) Bicycle pump:</b> pumping up a tyre quickly makes the pump warm, because work is done on the air.',
      ],
      more: [
        ['(HT) Explaining the bicycle pump', [
          'The pump’s piston pushes on the air with a force and moves it a distance: work is done on the gas.',
          'Moving molecules bounce off the moving piston faster than they hit it, so they gain kinetic energy.',
          'The average kinetic energy of the molecules rises, so the temperature rises.',
          'This also raises the pressure further, since the molecules are moving faster and are squeezed into a smaller space.',
        ]],
        ['Exam-style question', [
          '(HT) Explain why the air in a bicycle pump gets warmer when the pump is pushed in quickly. [3 marks]',
          '✓ Work is done on the gas (by the force of the piston)',
          '✓ This increases the internal energy / kinetic energy of the molecules',
          '✓ So the temperature increases',
        ]],
        ['Common mistakes', [
          'Saying friction in the pump is the only cause: the main reason is work done on the gas.',
        ]],
      ],
      g9: 'This links forces and particles: work done (W = Fs) becomes internal energy. In pV = constant the temperature must not change, so compress slowly; compress quickly and the gas heats up.',
    },
  });

  /* ============ 4.4 Atomic structure ============ */
  add('fatom', {
    'Structure of the atom': {
      s: 'An atom has a tiny, dense, positive nucleus of protons and neutrons, with electrons in energy levels around it.',
      p: [
        '<b>Size of an atom:</b> radius about 1 × 10⁻¹⁰ m.',
        '<b>Size of the nucleus:</b> radius less than 1/10 000 of the atom’s radius (about 1 × 10⁻¹⁴ m), but it holds almost all the mass.',
        '<b>Nucleus:</b> positively charged; contains protons (charge +1) and neutrons (charge 0).',
        '<b>Electrons:</b> negatively charged (−1), tiny mass, arranged at different distances from the nucleus (energy levels).',
        '<b>Neutral atom:</b> number of electrons = number of protons, so no overall charge.',
        '<b>Atomic number:</b> the number of protons. All atoms of an element have the same number of protons.',
        '<b>Mass number:</b> the total number of protons and neutrons.',
        '<b>Isotopes:</b> atoms of the same element with the same number of protons but different numbers of neutrons.',
        '<b>Positive ion:</b> an atom that has lost one or more outer electrons.',
      ],
      more: [
        ['Reading nuclear notation', [
          'Written as ᴬ_Z X: mass number A on top, atomic number Z below, then the symbol.',
          'Neutrons = mass number − atomic number. Example: ²³Na has 11 protons, 11 electrons and 23 − 11 = 12 neutrons.',
          'Carbon-12 and carbon-14 are isotopes: both have 6 protons; they have 6 and 8 neutrons.',
        ]],
        ['Electrons and energy levels', [
          'Electrons sit in fixed energy levels (shells) at different distances from the nucleus.',
          'Absorbing electromagnetic radiation can move an electron to a higher energy level (further from the nucleus).',
          'When it drops back to a lower level (closer to the nucleus) it emits electromagnetic radiation.',
          'If an outer electron absorbs enough energy it can leave the atom altogether: the atom becomes a positive ion (ionisation).',
        ]],
        ['Exam-style question', [
          'An atom of oxygen-17 has 8 protons. State the number of neutrons and electrons, and explain why it is an isotope of oxygen-16. [3 marks]',
          '✓ 17 − 8 = 9 neutrons',
          '✓ 8 electrons',
          '✓ Same number of protons (8) but a different number of neutrons',
        ]],
        ['Common mistakes', [
          'Saying isotopes have different numbers of protons: that would make them a different element.',
          'Saying an ion gains or loses protons: only electrons change.',
        ]],
      ],
      figs: [['', 'atom-structure', ''], ['Reading nuclear notation', 'notation', ''], ['Reading nuclear notation', 'subatomic', ''], ['Electrons and energy levels', 'energy-levels', '']],
      g9: 'Sizes are a favourite: the nucleus is about 10 000 times smaller in radius than the atom, so the atom is mostly empty space. Link this to the alpha scattering evidence when explaining the model.',
    },
    'Development of the model': {
      s: 'The model of the atom changed as new evidence appeared: from solid spheres, to plum pudding, to the nuclear model, Bohr’s shells, protons and neutrons.',
      p: [
        '<b>Tiny spheres:</b> before electrons were discovered, atoms were thought to be tiny spheres that could not be divided.',
        '<b>Plum pudding model:</b> after the electron was discovered (J.J. Thomson), the atom was a ball of positive charge with negative electrons embedded in it.',
        '<b>Alpha scattering experiment:</b> Rutherford, Geiger and Marsden fired alpha particles at thin gold foil.',
        '<b>Nuclear model:</b> the result showed the mass is concentrated in a tiny positive nucleus, with electrons around it.',
        '<b>Bohr:</b> suggested electrons orbit at specific distances (energy levels); his calculations agreed with experiments.',
        '<b>Protons:</b> later experiments showed the positive charge of the nucleus is split into smaller particles, each with the same charge.',
        '<b>Chadwick:</b> about 20 years after the nucleus was accepted, he provided evidence for neutrons in the nucleus.',
        '<b>Scientific models:</b> new experimental evidence may lead to a model being changed or replaced.',
      ],
      more: [
        ['What the alpha scattering experiment showed', [
          'Most alpha particles went straight through the foil → the atom is mostly empty space.',
          'Some were deflected by small angles → the nucleus is positively charged (it repels the positive alpha particles).',
          'A very few bounced back → the mass and positive charge are concentrated in a tiny nucleus.',
          'The plum pudding model could not explain the bounces: spread-out positive charge would not deflect alpha particles that much.',
        ]],
        ['Models of the atom over time', []],
        ['Exam-style question', [
          'Explain how the results of the alpha particle scattering experiment led to the nuclear model replacing the plum pudding model. [4 marks]',
          '✓ Most alpha particles passed straight through, so most of the atom is empty space',
          '✓ Some were deflected, so the centre has a positive charge',
          '✓ A few bounced back, so the mass is concentrated in a very small nucleus',
          '✓ The plum pudding model predicted that all would pass through with little deflection',
        ]],
        ['Common mistakes', [
          'Saying Rutherford discovered the electron (it was Thomson) or the neutron (Chadwick).',
          'Saying the alpha particles bounced off electrons.',
        ]],
      ],
      figs: [['What the alpha scattering experiment showed', 'alpha-scattering', ''], ['Models of the atom over time', 'atom-models', '']],
      g9: 'Pair each observation with its conclusion (straight through → empty space; deflected → positive nucleus; bounced back → mass concentrated). This is also a model answer to “how science changes”: new evidence replaced the old model.',
    },
    'Radioactive decay': {
      s: 'Unstable nuclei give out radiation to become more stable. This is random. Activity is measured in becquerels.',
      p: [
        '<b>Radioactive decay:</b> an unstable nucleus gives out radiation as it changes to become more stable.',
        '<b>Random:</b> you cannot predict which nucleus will decay next or when; it is not affected by temperature or chemical reactions.',
        '<b>Activity:</b> the rate at which a source of unstable nuclei decays, in becquerels (Bq).',
        '<b>1 becquerel:</b> 1 decay per second.',
        '<b>Count rate:</b> the number of decays recorded each second by a detector, e.g. a Geiger–Müller tube.',
        '<b>Types of radiation:</b> alpha particles, beta particles, gamma rays and neutrons.',
      ],
      more: [
        ['Activity and count rate', [
          'Count rate is lower than activity, because a detector only catches radiation going in its direction, and some is absorbed on the way.',
          'Always subtract the background count rate from your readings to get the count from the source alone.',
          'Because decay is random, readings fluctuate: take readings over a longer time or repeat and average.',
        ]],
        ['Exam-style question', [
          'A detector records 1800 counts in 1 minute from a source. The background count is 30 counts per minute. Calculate the corrected count rate in counts per second. [3 marks]',
          '✓ Corrected count = 1800 − 30 = 1770 counts per minute',
          '✓ 1770 ÷ 60',
          '✓ = 29.5 counts per second',
        ]],
        ['Common mistakes', [
          'Saying that heating a source changes its rate of decay.',
          'Forgetting to subtract background radiation.',
        ]],
      ],
      g9: 'Random means unpredictable for one nucleus, but predictable for a large number. That is the idea behind half-life: say this when asked what “random” means.',
    },
    'Alpha, beta and gamma': {
      s: 'Alpha, beta and gamma radiation differ in what they are, how far they penetrate and how strongly they ionise.',
      p: [
        '<b>Alpha particle (α):</b> two protons and two neutrons, the same as a helium nucleus. Charge +2.',
        '<b>Alpha properties:</b> strongly ionising; range a few cm in air; stopped by a sheet of paper (or skin).',
        '<b>Beta particle (β):</b> a high-speed electron ejected from the nucleus as a neutron turns into a proton. Charge −1.',
        '<b>Beta properties:</b> moderately ionising; range about 1 m in air; stopped by a few mm of aluminium.',
        '<b>Gamma ray (γ):</b> electromagnetic radiation from the nucleus. No mass, no charge.',
        '<b>Gamma properties:</b> weakly ionising; travels a long way in air; reduced by thick lead or concrete.',
        '<b>Neutron (n):</b> may also be emitted by some unstable nuclei.',
        '<b>Ionising:</b> knocks electrons off atoms, turning them into ions. More ionising = shorter range (it loses energy faster).',
      ],
      more: [
        ['Choosing a source for a job', [
          'Smoke alarm: alpha. It ionises the air so a small current flows; smoke absorbs the alpha particles and the current drops. Short range, so it is safe outside the alarm.',
          'Paper or foil thickness control: beta. Some passes through; the amount detected changes with thickness. Alpha would all be stopped; gamma would all pass through.',
          'Medical tracers and sterilising equipment: gamma. It can pass out of the body or through packaging.',
          'Also consider half-life: a tracer should have a short half-life; a smoke alarm source a long one.',
        ]],
        ['Danger inside and outside the body', [
          'Outside the body: alpha is least dangerous (stopped by skin); beta and gamma are more dangerous because they penetrate to organs.',
          'Inside the body: alpha is most dangerous, because it is strongly ionising and all its energy is absorbed in nearby cells.',
        ]],
        ['Exam-style question', [
          'Explain why a beta source is used to monitor the thickness of aluminium foil being made, rather than an alpha or gamma source. [3 marks]',
          '✓ Alpha would be completely absorbed by the foil, so the reading would not change',
          '✓ Gamma would pass straight through, with almost no change with thickness',
          '✓ Beta is partly absorbed, so the count rate changes noticeably with thickness',
        ]],
        ['Common mistakes', [
          'Saying a beta particle comes from the electron shells: it comes from the nucleus.',
          'Saying gamma is “stopped” by lead: thick lead greatly reduces it.',
        ]],
      ],
      figs: [['', 'radiation-types', ''], ['Choosing a source for a job', 'penetration', '']],
      g9: 'Penetration and ionisation are opposite: alpha ionises most, so it loses energy quickly and is stopped soonest. Use this link to explain both the range and the danger inside the body.',
    },
    'Nuclear equations': {
      s: 'Nuclear equations show how a nucleus changes in decay. Mass numbers and atomic numbers must balance.',
      p: [
        '<b>Format:</b> each particle is written with its mass number on top and atomic number below.',
        '<b>Alpha particle symbol:</b> ⁴₂He (or ⁴₂α).',
        '<b>Beta particle symbol:</b> ⁰₋₁e (or ⁰₋₁β).',
        '<b>Alpha decay:</b> mass number falls by 4; atomic number falls by 2 (a new element).',
        '<b>Beta decay:</b> mass number stays the same; atomic number rises by 1 (a neutron becomes a proton, so a new element).',
        '<b>Gamma emission:</b> no change to mass number or atomic number; the nucleus just loses energy.',
        '<b>Balancing:</b> the top numbers add up to the same on both sides, and so do the bottom numbers.',
      ],
      more: [
        ['Worked example', [
          'Alpha: ²¹⁹₈₆Rn → ²¹⁵₈₄Po + ⁴₂He. Top: 219 = 215 + 4 ✓. Bottom: 86 = 84 + 2 ✓.',
          'Beta: ¹⁴₆C → ¹⁴₇N + ⁰₋₁e. Top: 14 = 14 + 0 ✓. Bottom: 6 = 7 + (−1) ✓.',
          'Find the missing nucleus: ²³⁸₉₂U → ? + ⁴₂He. Mass number 238 − 4 = 234; atomic number 92 − 2 = 90. So ²³⁴₉₀Th.',
        ]],
        ['Exam-style question', [
          'Strontium-90 (⁹⁰₃₈Sr) decays by beta emission to yttrium (Y). Write the nuclear equation. [3 marks]',
          '✓ ⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁e',
          '✓ Mass number of Y = 90',
          '✓ Atomic number of Y = 39',
        ]],
        ['Common mistakes', [
          'Forgetting that both the top and bottom numbers must balance.',
          'Taking 1 off the atomic number in beta decay: it goes up by 1.',
        ]],
      ],
      figs: [['', 'nuclear-equations', '']],
      g9: 'In beta decay, a neutron changes into a proton and an electron; the electron is emitted. That is why the atomic number goes up by one while the mass number stays the same.',
    },
    'Half-life': {
      s: 'The half-life is the time for half the unstable nuclei in a sample to decay, or for the count rate to halve.',
      p: [
        '<b>Half-life:</b> the time for the number of nuclei of the isotope in a sample to halve.',
        '<b>Or:</b> the time for the count rate (or activity) from a sample to fall to half its initial level.',
        '<b>Random but predictable:</b> you cannot predict which nucleus will decay, but for large numbers you can predict how many will decay in a given time.',
        '<b>Each half-life:</b> the activity halves again: 1 → ½ → ¼ → ⅛.',
        '<b>(HT) Net decline as a ratio:</b> after n half-lives, the fraction remaining is (½)ⁿ, e.g. after 3 half-lives, 1/8 remains.',
        '<b>Range:</b> half-lives vary from fractions of a second to billions of years.',
      ],
      more: [
        ['Finding half-life from a graph', [
          'Read the starting activity, e.g. 80 counts/s. Find half of it (40) on the y-axis.',
          'Go across to the curve and down to the time axis: that time is the half-life.',
          'Check by finding the time from 40 to 20: it should be the same.',
        ]],
        ['Worked example', [
          'A sample has an activity of 800 Bq and a half-life of 2 hours. After 6 hours (3 half-lives): 800 → 400 → 200 → 100 Bq.',
          '(HT) Net decline: the activity fell by 700 Bq; the ratio of final to initial is 100 : 800 = 1 : 8.',
          'A source falls from 1200 Bq to 150 Bq in 24 days. 1200 → 600 → 300 → 150 is 3 half-lives, so the half-life is 24 ÷ 3 = 8 days.',
        ]],
        ['Short and long half-lives', [
          'Short half-life: activity drops quickly, so the source does not stay hazardous for long. Good for medical tracers.',
          'Long half-life: stays radioactive for a long time. Nuclear waste with a long half-life must be stored safely for thousands of years.',
        ]],
        ['Exam-style question', [
          '(HT) A sample contains 6.4 × 10⁶ unstable nuclei and has a half-life of 5 days. Calculate the number of nuclei that have decayed after 15 days. [3 marks]',
          '✓ 15 days = 3 half-lives',
          '✓ Remaining = 6.4 × 10⁶ ÷ 8 = 8.0 × 10⁵',
          '✓ Decayed = 6.4 × 10⁶ − 8.0 × 10⁵ = 5.6 × 10⁶',
        ]],
        ['Common mistakes', [
          'Saying half-life is half the time for the whole sample to decay: it never fully decays.',
          'Giving the number remaining when the question asks how many have decayed.',
        ]],
      ],
      figs: [['Finding half-life from a graph', 'half-life', '']],
      g9: 'Read the question carefully: “remaining” and “decayed” are different. After 2 half-lives, ¼ remains but ¾ has decayed. Higher papers often test this.',
    },
    'Contamination and irradiation': {
      s: 'Irradiation is exposure to radiation from outside; contamination is radioactive material getting onto or into something. They carry different risks.',
      p: [
        '<b>Irradiation:</b> exposing an object to nuclear radiation. The irradiated object does not become radioactive.',
        '<b>Contamination:</b> the unwanted presence of materials containing radioactive atoms on or in other materials.',
        '<b>Why contamination is a hazard:</b> the radioactive atoms keep decaying where they are, so exposure continues.',
        '<b>Type of radiation matters:</b> the hazard level depends on whether it is alpha, beta or gamma.',
        '<b>Precautions:</b> gloves and tongs, shielding (lead), keeping your distance, limiting time of exposure, film badges to monitor workers.',
        '<b>Peer review:</b> findings on the effects of radiation on humans must be published and shared so other scientists can check them.',
      ],
      more: [
        ['Which is worse?', [
          'Irradiation stops as soon as you move away from or shield the source.',
          'Contamination is harder to deal with, because the source is on or in you (e.g. swallowed or breathed in) and keeps irradiating you.',
          'Alpha contamination inside the body is the most dangerous: strongly ionising radiation is absorbed by nearby cells.',
          'Gamma is the main irradiation hazard from outside, because it penetrates the body.',
        ]],
        ['Exam-style question', [
          'Explain why food that has been irradiated with gamma rays is safe to eat. [2 marks]',
          '✓ Irradiation does not make the food radioactive',
          '✓ No radioactive atoms are left in the food (it is not contaminated)',
        ]],
        ['Common mistakes', [
          'Saying an irradiated object becomes radioactive.',
        ]],
      ],
      figs: [['', 'contamination', '']],
      g9: 'Distinguish the source location: irradiation = source outside, stops when removed; contamination = source on or inside, keeps decaying. Then judge the hazard by the type of radiation and its half-life.',
    },
    'Background radiation': {
      s: 'Background radiation is low-level radiation around us all the time, from natural and man-made sources (separate physics).',
      p: [
        '<b>Background radiation:</b> the radiation around us all the time.',
        '<b>Natural sources:</b> rocks (including radon gas) and cosmic rays from space.',
        '<b>Man-made sources:</b> fallout from nuclear weapons testing and nuclear accidents; medical X-rays.',
        '<b>Varies with:</b> location (e.g. granite areas have more radon) and occupation (e.g. pilots, radiographers, nuclear workers).',
        '<b>Radiation dose:</b> measured in sieverts (Sv). 1000 millisieverts (mSv) = 1 Sv.',
        '<b>In experiments:</b> measure the background count and subtract it from each reading.',
      ],
      more: [
        ['Why dose varies', [
          'Radon gas seeps out of granite rocks, so some parts of the UK (e.g. Cornwall) have higher background levels.',
          'Aircrew receive extra cosmic radiation at high altitude.',
          'Dose depends on the type of radiation, the time exposed and which part of the body is exposed.',
        ]],
        ['Exam-style question', [
          'Give two natural sources of background radiation. [2 marks]',
          '✓ Rocks / radon gas',
          '✓ Cosmic rays (from space)',
        ]],
        ['Common mistakes', [
          'Listing mobile phones or microwaves: they give non-ionising radiation, not nuclear radiation.',
        ]],
      ],
      figs: [['', 'background', '']],
      g9: 'Background count is a random reading too, so measure it over a long time and subtract it from every reading. Forgetting this is a common source of systematic error in half-life experiments.',
    },
    'Uses of nuclear radiation': {
      s: 'Nuclear radiation is used in medicine to look inside the body (tracers) and to destroy unwanted tissue (radiotherapy) (separate physics).',
      p: [
        '<b>Medical tracers:</b> a radioactive isotope is swallowed or injected and followed with a detector outside the body, e.g. technetium-99m.',
        '<b>Tracer choice:</b> a gamma emitter (passes out of the body to the detector, weakly ionising) with a short half-life (does not stay radioactive in the body for long).',
        '<b>Radiotherapy:</b> beams of gamma rays (or implants) aimed at a tumour to kill cancer cells.',
        '<b>Implants:</b> a beta or gamma source placed near the tumour.',
        '<b>Risks:</b> radiation can damage healthy cells and cause cancer.',
        '<b>Evaluating use:</b> the benefits of diagnosis or treatment usually outweigh the small risk.',
      ],
      more: [
        ['Why gamma, and why a short half-life', [
          'Alpha would not leave the body (it would be absorbed and very damaging), so it cannot be detected outside.',
          'Gamma passes out of the body and is weakly ionising, so it does least harm.',
          'A short half-life (hours) means it is detectable long enough for the scan, but the activity drops quickly afterwards.',
          'Too short a half-life and it would decay before the scan finished.',
        ]],
        ['Radiotherapy', [
          'Gamma beams are aimed at the tumour from several directions, so the tumour gets a high dose but healthy tissue gets less.',
          'Side effects come from damage to healthy cells near the tumour.',
        ]],
        ['Exam-style question', [
          'Explain why technetium-99m (a gamma emitter with a half-life of 6 hours) is suitable as a medical tracer. [3 marks]',
          '✓ Gamma passes out of the body so it can be detected',
          '✓ Gamma is weakly ionising, so it causes little damage',
          '✓ The half-life is long enough to do the scan but short enough that the activity falls quickly afterwards',
        ]],
        ['Common mistakes', [
          'Choosing an alpha emitter as a tracer.',
          'Saying a long half-life is better for a tracer.',
        ]],
      ],
      figs: [['', 'radiation-uses', '']],
      g9: 'Every “choose a source” question has two parts: the type of radiation (penetration and ionisation) and the half-life (how long it needs to be active). Justify both.',
    },
    'Nuclear fission': {
      s: 'Fission is the splitting of a large unstable nucleus after it absorbs a neutron, releasing energy and more neutrons (separate physics).',
      p: [
        '<b>Nuclear fission:</b> the splitting of a large and unstable nucleus, e.g. uranium-235 or plutonium-239.',
        '<b>Trigger:</b> spontaneous fission is rare; usually the nucleus must first absorb a neutron.',
        '<b>Products:</b> two smaller nuclei (roughly equal in size), two or three neutrons, and gamma rays.',
        '<b>Energy:</b> released; all the fission products have kinetic energy.',
        '<b>Chain reaction:</b> the released neutrons can be absorbed by other nuclei, causing more fissions.',
        '<b>Nuclear reactor:</b> the chain reaction is controlled so the energy is released at a steady rate.',
        '<b>Nuclear weapon:</b> an uncontrolled chain reaction causes an explosion.',
      ],
      more: [
        ['Inside a reactor', [
          'Control rods (e.g. boron) absorb neutrons. Lowering them in slows the chain reaction; raising them speeds it up.',
          'The moderator (e.g. water or graphite) slows the neutrons down so they are more likely to be absorbed by uranium nuclei.',
          'The energy released heats water to make steam, which drives turbines and generators.',
          'Concrete shielding absorbs radiation.',
        ]],
        ['Exam-style question', [
          'Describe how a chain reaction happens in a nuclear reactor and how it is controlled. [4 marks]',
          '✓ A uranium nucleus absorbs a neutron and splits into two smaller nuclei',
          '✓ Two or three neutrons are released',
          '✓ These neutrons go on to cause more fissions',
          '✓ Control rods absorb some neutrons, so only about one neutron per fission causes another',
        ]],
        ['Common mistakes', [
          'Confusing fission (splitting) with fusion (joining).',
          'Saying control rods slow the neutrons down: that is the moderator; control rods absorb them.',
        ]],
      ],
      figs: [['', 'fission', '']],
      g9: 'A steady reactor needs exactly one neutron from each fission to cause another. Explain the control rods (absorb neutrons) and moderator (slows them) separately: examiners penalise mixing them up.',
    },
    'Nuclear fusion': {
      s: 'Fusion joins two light nuclei to make a heavier one; some mass becomes energy. It powers the stars (separate physics).',
      p: [
        '<b>Nuclear fusion:</b> the joining of two light nuclei to form a heavier nucleus.',
        '<b>Energy:</b> some of the mass may be converted into the energy of radiation.',
        '<b>Example:</b> two isotopes of hydrogen fuse to make helium.',
        '<b>Stars:</b> are powered by fusion.',
        '<b>Conditions:</b> needs extremely high temperatures and pressures to overcome the electrostatic repulsion between the positive nuclei.',
        '<b>On Earth:</b> very hard to achieve and contain, so it is not yet used in power stations.',
      ],
      more: [
        ['Fusion vs fission', [
          'Fusion joins light nuclei; fission splits heavy nuclei.',
          'Fusion fuel (hydrogen isotopes from sea water) is plentiful; it gives little long-lived radioactive waste.',
          'Fission works in power stations now; fusion still uses more energy to reach the conditions than it gives out in most experiments.',
        ]],
        ['Exam-style question', [
          'Explain why nuclear fusion needs very high temperatures. [2 marks]',
          '✓ Nuclei are positively charged and repel each other',
          '✓ Very high temperatures give them enough kinetic energy to get close enough to fuse',
        ]],
        ['Common mistakes', [
          'Saying fusion splits atoms.',
        ]],
      ],
      figs: [['', 'fusion', '']],
      g9: 'Fusion needs high temperature for a reason: nuclei must move fast enough to overcome electrostatic repulsion. Give that reason; “it needs to be hot” alone earns nothing.',
    },
  });

  /* ============ 4.5 Forces ============ */
  add('fforce', {
    'Scalars and vectors': {
      s: 'A scalar has size (magnitude) only. A vector has size and direction, and is drawn as an arrow.',
      p: [
        '<b>Scalar:</b> a quantity with magnitude (size) only, e.g. distance, speed, mass, energy, time, temperature.',
        '<b>Vector:</b> a quantity with magnitude and direction, e.g. displacement, velocity, force, acceleration, momentum, weight.',
        '<b>Vector arrows:</b> the length of the arrow shows the magnitude; the arrow points in the direction.',
        '<b>Pairs to know:</b> distance (scalar) vs displacement (vector); speed (scalar) vs velocity (vector).',
        '<b>Negative sign:</b> for a vector, a minus sign shows the opposite direction, e.g. −5 m/s means 5 m/s backwards.',
      ],
      more: [
        ['Why direction matters', [
          'A car going round a roundabout at a constant 10 m/s has a constant speed, but its velocity keeps changing because its direction changes.',
          'Walking 3 m forwards then 3 m back: distance = 6 m, but displacement = 0.',
          'Forces in opposite directions can cancel; masses cannot.',
        ]],
        ['Exam-style question', [
          'Explain the difference between speed and velocity. [2 marks]',
          '✓ Speed is a scalar: it has magnitude only',
          '✓ Velocity is a vector: it has magnitude and direction',
        ]],
        ['Common mistakes', [
          'Calling weight a scalar: it is a force, so it is a vector. Mass is the scalar.',
        ]],
      ],
      figs: [['', 'scalars-vectors', '']],
      g9: 'Mass and weight are the classic trap: mass (kg) is a scalar property of the object; weight (N) is a force with a direction (towards the centre of the Earth), so it is a vector.',
    },
    'Contact and non-contact forces': {
      s: 'A force is a push or pull from an interaction between objects. Contact forces need the objects to touch; non-contact forces act at a distance.',
      p: [
        '<b>Force:</b> a push or pull on an object caused by its interaction with another object. Measured in newtons (N); a vector.',
        '<b>Contact forces:</b> the objects are physically touching, e.g. friction, air resistance, tension, normal contact force.',
        '<b>Non-contact forces:</b> the objects are physically separated, e.g. gravitational force, electrostatic force, magnetic force.',
        '<b>Normal contact force:</b> the push of a surface on an object, at right angles to the surface.',
        '<b>Tension:</b> the pulling force in a stretched rope, string or cable.',
        '<b>Friction and air resistance:</b> act against the direction of motion.',
      ],
      more: [
        ['Forces come from interactions', [
          'Every force involves two objects. A book on a table: the Earth pulls the book down (weight); the table pushes the book up (normal contact force).',
          'Non-contact forces act through fields: gravitational, electric or magnetic.',
          'Draw forces as arrows starting on the object, pointing in the direction the force acts.',
        ]],
        ['Exam-style question', [
          'A magnet is held above a paper clip on a table. Name one contact force and one non-contact force acting on the paper clip. [2 marks]',
          '✓ Contact: normal contact force (from the table) / friction',
          '✓ Non-contact: magnetic force / weight (gravitational force)',
        ]],
        ['Common mistakes', [
          'Calling weight a contact force: gravity acts at a distance.',
        ]],
      ],
      figs: [['', 'contact-forces', '']],
      g9: 'Name the two objects in every force (“the Earth pulls the book”, “the road pushes the tyre”). This habit makes Newton’s third law and free body diagrams much easier.',
    },
    'Weight and gravity': {
      s: 'Weight is the force of gravity on an object’s mass: W = mg. Mass stays the same everywhere; weight depends on where you are.',
      p: [
        '<b>Weight:</b> the force acting on an object due to gravity, in newtons (N).',
        '<b>Weight equation:</b> W = mg, weight = mass × gravitational field strength. Learn this.',
        '<b>Gravitational field strength g:</b> 9.8 N/kg on Earth; about 1.6 N/kg on the Moon.',
        '<b>Mass:</b> the amount of matter in an object, in kg; it is the same everywhere.',
        '<b>Directly proportional:</b> weight ∝ mass (double the mass, double the weight).',
        '<b>Centre of mass:</b> the single point where the weight of an object can be thought of as acting.',
        '<b>Measuring weight:</b> with a calibrated spring balance (newtonmeter).',
      ],
      more: [
        ['Why weight changes', [
          'The gravitational field around the Earth (or any planet) causes the force of gravity.',
          'g depends on the mass of the planet and how far you are from its centre, so weight changes from place to place.',
          'In space, far from any planet, you would be nearly weightless, but your mass would be the same.',
        ]],
        ['Worked example', [
          'A 65 kg person on Earth weighs 65 × 9.8 = 637 N.',
          'On the Moon they weigh 65 × 1.6 = 104 N, but their mass is still 65 kg.',
          'An object weighs 49 N on Earth. m = W ÷ g = 49 ÷ 9.8 = 5 kg.',
        ]],
        ['Exam-style question', [
          'A rover has a mass of 900 kg. On Mars, g = 3.7 N/kg. Calculate its weight on Mars. [2 marks]',
          '✓ W = mg = 900 × 3.7',
          '✓ = 3330 N',
        ]],
        ['Common mistakes', [
          'Giving weight in kg: weight is a force, in N.',
          'Saying mass changes on the Moon.',
        ]],
      ],
      g9: 'Weight ∝ mass only if g is constant. On a graph of W against m, the gradient is g, so you can compare planets from the steepness of their lines.',
    },
    'Resultant forces': {
      s: 'The resultant force is the single force that has the same effect as all the forces acting on an object.',
      p: [
        '<b>Resultant force:</b> a single force that has the same effect as all the forces acting together.',
        '<b>Same direction:</b> add the forces.',
        '<b>Opposite directions:</b> subtract; the resultant acts in the direction of the bigger force.',
        '<b>Balanced forces:</b> resultant force = 0; the object stays still or moves at a constant velocity.',
        '<b>Unbalanced forces:</b> a resultant force makes the object accelerate (speed up, slow down or change direction).',
        '<b>Free body diagram:</b> shows the object and all the forces on it as arrows, with size and direction.',
        '<b>(HT) Equilibrium:</b> forces are balanced; on a vector diagram the force arrows form a closed shape.',
      ],
      more: [
        ['Free body diagrams', [
          'Draw the object as a box or dot. Draw each force as an arrow from the object, labelled with its name and size.',
          'For a car at steady speed: driving force forward = drag + friction backwards; weight down = normal contact force up.',
        ]],
        ['(HT) Forces at an angle: scale drawing', [
          'To add two forces at an angle, draw them tip-to-tail to scale (e.g. 1 cm = 1 N).',
          'The resultant is the arrow from the start of the first to the end of the second. Measure its length and angle.',
          'To resolve a single force into two components at right angles, draw it to scale as the diagonal of a rectangle; the sides are the components.',
          'If three forces are in equilibrium, their arrows drawn tip-to-tail make a closed triangle.',
        ]],
        ['Worked example', [
          'A 30 N push to the right and 12 N friction to the left: resultant = 30 − 12 = 18 N to the right.',
          '(HT) Forces of 3 N east and 4 N north: a scale drawing gives a resultant of 5 N at about 53° north of east (3–4–5 triangle).',
        ]],
        ['Exam-style question', [
          'A parachutist has a weight of 800 N and air resistance of 650 N. Calculate the resultant force and describe the motion. [2 marks]',
          '✓ Resultant = 800 − 650 = 150 N downwards',
          '✓ The parachutist accelerates downwards (speeds up)',
        ]],
        ['Common mistakes', [
          'Saying a moving object must have a resultant force: at constant velocity, the resultant is zero.',
        ]],
      ],
      figs: [['Free body diagrams', 'free-body', ''], ['(HT) Forces at an angle: scale drawing', 'vector-diagram', '']],
      g9: 'In scale drawings, state your scale and give the answer with a direction (an angle). Examiners allow a small range, so draw carefully with a sharp pencil and a protractor.',
    },
    'Work done': {
      s: 'Work is done when a force moves an object through a distance. Work done = energy transferred: W = Fs.',
      p: [
        '<b>Work done:</b> energy transferred when a force moves an object through a distance.',
        '<b>Work done equation:</b> W = Fs, work done = force × distance moved along the line of action of the force. Learn this.',
        '<b>Units:</b> W in joules (J), F in newtons (N), s in metres (m).',
        '<b>1 joule:</b> the work done when a force of 1 N moves an object 1 m. 1 J = 1 N m.',
        '<b>Distance:</b> must be in the direction of the force.',
        '<b>Work against friction:</b> transfers energy to the thermal store, so the object’s temperature rises.',
      ],
      more: [
        ['Worked example', [
          'Pushing a box with a force of 40 N for 5 m: W = 40 × 5 = 200 J.',
          'Lifting a 20 N bag up 1.5 m: W = 20 × 1.5 = 30 J (this equals the GPE gained).',
          'A 2400 J job done by a 120 N force: s = W ÷ F = 2400 ÷ 120 = 20 m.',
        ]],
        ['Where the energy goes', [
          'Lifting: work done against gravity fills the gravitational potential store.',
          'Accelerating: work done fills the kinetic store.',
          'Against friction (e.g. sliding, braking): energy goes to the thermal store; rub your hands together and they warm up.',
        ]],
        ['Exam-style question', [
          'A car’s brakes exert a force of 6000 N and the car stops in 25 m. Calculate the work done by the brakes and state where the energy goes. [3 marks]',
          '✓ W = 6000 × 25',
          '✓ = 150 000 J',
          '✓ Transferred to the thermal store of the brakes (and surroundings)',
        ]],
        ['Common mistakes', [
          'Using distance in cm or km.',
          'Saying work is done when holding a heavy object still: no distance moved, so no work is done on it.',
        ]],
      ],
      g9: 'Work done is just energy transferred by a force. When a question gives a force and a distance, think W = Fs; when it gives a height and a mass, W = mgh is the same idea.',
    },
    'Elasticity': {
      s: 'Elastic objects go back to their original shape when the forces are removed. For a spring, F = ke up to the limit of proportionality.',
      p: [
        '<b>Changing shape:</b> more than one force is needed to stretch, bend or compress an object.',
        '<b>Elastic deformation:</b> the object returns to its original shape and length when the forces are removed.',
        '<b>Inelastic (plastic) deformation:</b> the object does not return to its original shape.',
        '<b>Hooke’s law:</b> F = ke, force = spring constant × extension. Learn this.',
        '<b>Spring constant k:</b> in N/m; a stiffer spring has a bigger k.',
        '<b>Limit of proportionality:</b> beyond this point, extension is no longer proportional to force; the graph curves.',
        '<b>Energy stored:</b> the work done stretching a spring is stored as elastic potential energy (if not inelastically deformed).',
        '<b>Compression:</b> F = ke also works for compressing a spring (e = compression).',
      ],
      more: [
        ['Force–extension graphs', [
          'A straight line through the origin shows extension ∝ force (Hooke’s law). The gradient is k.',
          'Where the line starts to curve is the limit of proportionality.',
          'Area under the graph = work done = elastic potential energy stored.',
          'Linear relationship: a straight line. Non-linear: a curve.',
        ]],
        ['Required practical: force and extension', [
          'Hang a spring from a clamp, with a metre ruler beside it. Record the original length (with a pointer on the bottom).',
          'Add 100 g masses one at a time (each adds about 1 N). Record the new length each time.',
          'Extension = new length − original length. Plot force (y) against extension (x).',
          'Read the ruler at eye level to avoid parallax error. Check the spring returns to its original length (elastic).',
        ]],
        ['Worked example', [
          'A 6 N load stretches a spring 0.04 m. k = F ÷ e = 6 ÷ 0.04 = 150 N/m.',
          'The same spring with 9 N: e = 9 ÷ 150 = 0.06 m (6 cm).',
        ]],
        ['Exam-style question', [
          'A spring of original length 12.0 cm is 15.0 cm long with a 4.5 N weight hanging from it. Calculate the spring constant in N/m. [3 marks]',
          '✓ e = 15.0 − 12.0 = 3.0 cm = 0.030 m',
          '✓ k = F ÷ e = 4.5 ÷ 0.030',
          '✓ = 150 N/m',
        ]],
        ['Common mistakes', [
          'Using the length instead of the extension.',
          'Forgetting to convert cm to m.',
        ]],
      ],
      figs: [['Force–extension graphs', 'force-extension', ''], ['Required practical: force and extension', 'spring-setup', '']],
      g9: 'If a graph is plotted with extension on the y-axis and force on the x-axis, the gradient is 1/k, not k. Check which way round the axes are before using a gradient.',
    },
    'Moments': {
      s: 'A moment is the turning effect of a force: M = Fd. A balanced object has equal clockwise and anticlockwise moments (separate physics).',
      p: [
        '<b>Moment:</b> the turning effect of a force about a pivot.',
        '<b>Moment equation:</b> M = Fd, moment = force × perpendicular distance from the pivot to the line of action of the force. Learn this.',
        '<b>Units:</b> M in newton-metres (N m), F in N, d in m.',
        '<b>Bigger moment:</b> a bigger force, or a force further from the pivot.',
        '<b>Principle of moments:</b> if an object is balanced, total clockwise moment = total anticlockwise moment about the pivot.',
        '<b>Perpendicular distance:</b> measured at right angles to the force, not along the object.',
      ],
      more: [
        ['Everyday moments', [
          'A door handle is far from the hinge so a small force gives a big moment.',
          'A long spanner makes it easier to undo a tight nut.',
          'A see-saw balances when the heavier person sits nearer the pivot.',
        ]],
        ['Worked example', [
          'A 400 N child sits 1.5 m from the pivot of a see-saw. Where must a 600 N adult sit to balance?',
          'Anticlockwise moment = 400 × 1.5 = 600 N m. Clockwise moment = 600 × d.',
          '600 × d = 600, so d = 1.0 m from the pivot.',
        ]],
        ['Exam-style question', [
          'A 15 N force is applied to a spanner 0.20 m from the nut. Calculate the moment. [2 marks]',
          '✓ M = Fd = 15 × 0.20',
          '✓ = 3.0 N m',
        ]],
        ['Common mistakes', [
          'Using the distance in cm without converting.',
          'Measuring along the object rather than perpendicular to the force.',
        ]],
      ],
      figs: [['', 'moments', '']],
      g9: 'In balance problems, write “sum of clockwise moments = sum of anticlockwise moments” first and put each moment as F × d. With two or more weights on one side, add their moments.',
    },
    'Levers and gears': {
      s: 'Levers and gears transmit the turning effect of forces and can act as force multipliers (separate physics).',
      p: [
        '<b>Lever:</b> a rigid bar that turns about a pivot; it transmits the rotational effect of a force.',
        '<b>Force multiplier:</b> a small effort far from the pivot can move a large load close to the pivot.',
        '<b>Examples of levers:</b> crowbar, wheelbarrow, scissors, bottle opener.',
        '<b>Gears:</b> toothed wheels that transmit rotation from one shaft to another.',
        '<b>Small gear driving a large gear:</b> the large gear turns more slowly but with a bigger moment (force multiplier).',
        '<b>Large gear driving a small gear:</b> the small gear turns faster but with a smaller moment.',
        '<b>Direction:</b> two meshed gears turn in opposite directions.',
      ],
      more: [
        ['How a lever multiplies force', [
          'Moments balance: effort × effort distance = load × load distance.',
          'If the effort is 10 times further from the pivot, it can balance a load 10 times bigger.',
          'Example: effort 1.2 m from the pivot, load 0.2 m from it. A 50 N effort can lift 50 × 1.2 ÷ 0.2 = 300 N.',
        ]],
        ['How gears change the moment', [
          'The same force acts where the teeth meet. A larger gear has a bigger radius, so the same force gives a bigger moment.',
          'Bicycles: a low gear (small front, big rear) makes hills easier to climb but you pedal faster.',
        ]],
        ['Exam-style question', [
          'A small gear with 10 teeth drives a large gear with 30 teeth. Describe how the speed and moment of the large gear compare with the small gear. [2 marks]',
          '✓ The large gear turns more slowly (one third of the speed)',
          '✓ The large gear has a bigger moment (three times as big)',
        ]],
        ['Common mistakes', [
          'Saying a lever creates energy: the effort moves further, so the work done is the same (or more).',
        ]],
      ],
      figs: [['How gears change the moment', 'gears', '']],
      g9: 'Force multipliers trade distance for force: the effort moves further than the load. Energy is still conserved, so a lever never gives out more work than is put in.',
    },
    'Pressure in fluids': {
      s: 'Pressure is force per unit area. In a fluid it acts at right angles to every surface and increases with depth and density (separate physics).',
      p: [
        '<b>Fluid:</b> a liquid or a gas.',
        '<b>Pressure in a fluid:</b> causes a force at right angles (normal) to any surface.',
        '<b>Pressure equation:</b> p = F ÷ A, pressure = force normal to a surface ÷ area of that surface. Learn this.',
        '<b>Units:</b> pressure in pascals (Pa); 1 Pa = 1 N/m².',
        '<b>(HT) Pressure due to a column of liquid:</b> p = hρg, pressure = height of column × density × gravitational field strength (given).',
        '<b>(HT) Depth:</b> pressure increases with depth, because there is more liquid above pushing down.',
        '<b>(HT) Density:</b> a denser liquid gives a bigger pressure at the same depth.',
      ],
      more: [
        ['Using p = F ÷ A', [
          'Same force on a smaller area = bigger pressure: a knife cuts because its edge has a tiny area; snowshoes spread weight over a big area so you do not sink.',
          'Convert cm² to m²: 1 m² = 10 000 cm².',
          'Example: a 600 N person standing on 0.04 m² of shoe: p = 600 ÷ 0.04 = 15 000 Pa.',
        ]],
        ['(HT) Worked example', [
          'The pressure due to water 10 m below the surface (ρ = 1000 kg/m³, g = 9.8 N/kg): p = 10 × 1000 × 9.8 = 98 000 Pa.',
          'Total pressure there = this + atmospheric pressure (about 100 000 Pa) ≈ 198 000 Pa.',
          'Water spurts furthest from the lowest hole in a tall container, because the pressure is greatest there.',
        ]],
        ['Exam-style question', [
          '(HT) A diver is 25 m below the surface of sea water of density 1030 kg/m³. Calculate the pressure due to the water. g = 9.8 N/kg. [2 marks]',
          '✓ p = hρg = 25 × 1030 × 9.8',
          '✓ = 252 350 Pa (≈ 250 000 Pa)',
        ]],
        ['Common mistakes', [
          'Forgetting to convert cm² to m².',
          'Saying pressure only acts downwards: in a fluid it acts in all directions.',
        ]],
      ],
      figs: [['(HT) Worked example', 'fluid-pressure', '']],
      g9: 'p = hρg explains why dams are thicker at the bottom and why water pressure does not depend on the shape or width of the container, only on depth and density.',
    },
    'Upthrust and atmospheric pressure': {
      s: 'A submerged object has more pressure on its bottom than its top, giving an upward force called upthrust. Atmospheric pressure falls with height (separate physics).',
      p: [
        '<b>(HT) Upthrust:</b> a submerged (or partly submerged) object has a greater pressure on its bottom surface than its top surface, so there is a resultant force upwards.',
        '<b>(HT) Size of upthrust:</b> equal to the weight of fluid displaced.',
        '<b>(HT) Floating:</b> an object floats when the upthrust equals its weight.',
        '<b>(HT) Sinking:</b> if the weight is more than the upthrust, the object sinks.',
        '<b>(HT) Density and floating:</b> an object less dense than the fluid floats; denser than the fluid sinks.',
        '<b>Atmosphere:</b> a thin layer of air around the Earth that gets less dense with height.',
        '<b>Atmospheric pressure:</b> caused by air molecules colliding with surfaces. At sea level it is about 100 000 Pa.',
        '<b>Higher altitude:</b> lower atmospheric pressure, because there is less air (fewer molecules, less weight of air) above.',
      ],
      more: [
        ['(HT) Why things float', [
          'A floating object sinks until it has pushed aside (displaced) its own weight of water. Then upthrust = weight.',
          'A steel ship floats because its hollow shape displaces a large volume of water, so its average density is less than water.',
          'A submarine takes water into tanks to increase its weight and sink, and blows it out to rise.',
        ]],
        ['Atmospheric pressure in more detail', [
          'The air is densest near the ground, because the air above presses it down.',
          'Climbers on high mountains find it hard to breathe because the pressure (and so the oxygen per breath) is lower.',
          'Your ears “pop” on a plane as the pressure outside changes.',
        ]],
        ['Exam-style question', [
          'Explain why atmospheric pressure decreases with height. [2 marks]',
          '✓ There are fewer air molecules above / the air is less dense higher up',
          '✓ So there are fewer collisions / less weight of air above a surface, so less pressure',
        ]],
        ['Common mistakes', [
          'Saying heavy objects always sink: it depends on density compared with the fluid.',
        ]],
      ],
      figs: [['', 'upthrust', '']],
      g9: 'Explain upthrust from pressure, not as a mystery force: pressure increases with depth, so the bottom face feels more force than the top face. The difference is the upthrust.',
    },
    'Distance, displacement, speed and velocity': {
      s: 'Distance and speed are scalars; displacement and velocity are vectors. Distance travelled = speed × time.',
      p: [
        '<b>Distance:</b> how far an object moves; a scalar.',
        '<b>Displacement:</b> the distance in a straight line from start to finish, with a direction; a vector.',
        '<b>Speed:</b> how fast something moves; a scalar.',
        '<b>Velocity:</b> speed in a given direction; a vector.',
        '<b>Speed equation:</b> s = vt, distance travelled = speed × time. Learn this.',
        '<b>Average speed:</b> total distance ÷ total time.',
        '<b>Typical speeds:</b> walking 1.5 m/s; running 3 m/s; cycling 6 m/s; car in town 13 m/s; sound in air 330 m/s.',
        '<b>Circular motion:</b> an object moving in a circle at constant speed has a changing velocity (direction changes).',
      ],
      more: [
        ['Speed is rarely constant', [
          'Speed depends on age, fitness, distance travelled, terrain and so on. Wind speed is not constant either.',
          'So most calculations use average speed.',
          'Convert km/h to m/s by dividing by 3.6 (e.g. 72 km/h = 20 m/s).',
        ]],
        ['Worked example', [
          'A cyclist travels 3 km in 10 minutes. v = s ÷ t = 3000 ÷ 600 = 5 m/s.',
          'How far does sound travel in 2.5 s? s = 330 × 2.5 = 825 m.',
          'A runner goes once round a 400 m track: distance 400 m, displacement 0.',
        ]],
        ['Exam-style question', [
          'Estimate how long it takes a student to walk 1.2 km to school. [3 marks]',
          '✓ Typical walking speed ≈ 1.5 m/s',
          '✓ t = s ÷ v = 1200 ÷ 1.5',
          '✓ = 800 s (about 13 minutes)',
        ]],
        ['Common mistakes', [
          'Using km and minutes without converting to m and s.',
        ]],
      ],
      g9: 'Estimate questions want a sensible typical value stated clearly (“walking speed about 1.5 m/s”) and an answer to 1 or 2 significant figures. Learn the typical speeds list.',
    },
    'Acceleration': {
      s: 'Acceleration is the rate of change of velocity: a = Δv ÷ t. For uniform acceleration, v² − u² = 2as.',
      p: [
        '<b>Acceleration:</b> the rate of change of velocity.',
        '<b>Acceleration equation:</b> a = Δv ÷ t, acceleration = change in velocity ÷ time taken. Learn this.',
        '<b>Units:</b> a in m/s², Δv in m/s, t in s.',
        '<b>Deceleration:</b> slowing down; a negative acceleration.',
        '<b>Uniform acceleration equation:</b> v² − u² = 2as, (final velocity)² − (initial velocity)² = 2 × acceleration × distance (given).',
        '<b>Free fall:</b> near the Earth’s surface, an object falling freely accelerates at about 9.8 m/s².',
        '<b>Typical accelerations:</b> a car about 2–3 m/s²; a sprinter at the start about 5 m/s².',
      ],
      more: [
        ['Choosing the equation', [
          'Know the time? Use a = (v − u) ÷ t.',
          'Know the distance but not the time? Use v² − u² = 2as.',
          '“From rest” means u = 0. “Comes to a stop” means v = 0.',
        ]],
        ['Worked example', [
          'A car goes from 5 m/s to 25 m/s in 8 s. a = (25 − 5) ÷ 8 = 2.5 m/s².',
          'A ball is dropped from rest and falls 20 m: v² = 0² + 2 × 9.8 × 20 = 392, so v = √392 = 19.8 m/s.',
          'A car braking from 30 m/s to rest at 6 m/s²: 0 − 30² = 2 × (−6) × s, so s = 900 ÷ 12 = 75 m.',
        ]],
        ['Exam-style question', [
          'A train accelerates uniformly from 12 m/s to 28 m/s over 400 m. Calculate its acceleration. [3 marks]',
          '✓ v² − u² = 2as: 28² − 12² = 2 × a × 400',
          '✓ 784 − 144 = 640 = 800a',
          '✓ a = 0.8 m/s²',
        ]],
        ['Common mistakes', [
          'Using the final velocity instead of the change in velocity.',
          'Forgetting to square u and v, or forgetting the square root at the end.',
        ]],
      ],
      g9: 'In v² − u² = 2as, square first, then subtract: (28 − 12)² is wrong. Write each step on a new line so method marks are safe even if the arithmetic slips.',
    },
    'Distance–time graphs': {
      s: 'On a distance–time graph, the gradient is the speed. A flat line means stopped; a curve means changing speed.',
      p: [
        '<b>Gradient:</b> the gradient (slope) of a distance–time graph is the speed.',
        '<b>Horizontal line:</b> the object is stationary.',
        '<b>Straight sloping line:</b> constant speed. Steeper = faster.',
        '<b>Curve getting steeper:</b> accelerating.',
        '<b>Curve getting flatter:</b> decelerating.',
        '<b>(HT) Speed at a point on a curve:</b> draw a tangent at that point and find its gradient.',
      ],
      more: [
        ['Finding a gradient', [
          'Pick two points far apart on the line. Gradient = change in distance (up) ÷ change in time (across).',
          'Example: from (2 s, 10 m) to (6 s, 30 m): speed = (30 − 10) ÷ (6 − 2) = 5 m/s.',
        ]],
        ['(HT) Drawing a tangent', [
          'Place a ruler so it just touches the curve at the point, with equal angles on each side.',
          'Draw a long line, then make a big triangle under it to calculate the gradient. Bigger triangle = more accurate.',
        ]],
        ['Exam-style question', [
          'A distance–time graph shows a straight line from (0, 0) to (40 s, 200 m), then a horizontal line until 60 s. Describe the motion and calculate the speed in the first part. [3 marks]',
          '✓ Constant speed for the first 40 s',
          '✓ Speed = 200 ÷ 40 = 5 m/s',
          '✓ Then stationary from 40 s to 60 s',
        ]],
        ['Common mistakes', [
          'Confusing distance–time with velocity–time graphs: a flat line means stopped on one, but constant velocity on the other.',
        ]],
      ],
      figs: [['', 'distance-time', '']],
      g9: 'Always check the axes before reading a graph. The same shape means different things on distance–time and velocity–time graphs, and examiners deliberately use both.',
    },
    'Velocity–time graphs': {
      s: 'On a velocity–time graph, the gradient is the acceleration and the area under the line is the distance travelled.',
      p: [
        '<b>Gradient:</b> the gradient of a velocity–time graph is the acceleration.',
        '<b>Horizontal line:</b> constant velocity (zero acceleration).',
        '<b>Positive gradient:</b> accelerating; steeper = greater acceleration.',
        '<b>Negative gradient:</b> decelerating.',
        '<b>(HT) Area under the graph:</b> equals the distance travelled (displacement).',
        '<b>(HT) Finding the area:</b> split into rectangles and triangles, or count squares for curves.',
      ],
      more: [
        ['(HT) Worked example', [
          'A car accelerates uniformly from 0 to 20 m/s in 10 s, then travels at 20 m/s for 15 s.',
          'Acceleration = 20 ÷ 10 = 2 m/s².',
          'Distance = triangle + rectangle = (½ × 10 × 20) + (15 × 20) = 100 + 300 = 400 m.',
        ]],
        ['(HT) Counting squares', [
          'For a curved line, count the whole squares under the line, then count squares more than half full as one, ignoring those less than half full.',
          'Work out the distance one square represents (e.g. 1 s × 2 m/s = 2 m) and multiply.',
        ]],
        ['Exam-style question', [
          '(HT) A cyclist decelerates uniformly from 8 m/s to rest in 4 s. Use a velocity–time graph to find the deceleration and the distance travelled. [3 marks]',
          '✓ Deceleration = 8 ÷ 4 = 2 m/s²',
          '✓ Distance = area of triangle = ½ × 4 × 8',
          '✓ = 16 m',
        ]],
        ['Common mistakes', [
          'Reading the distance off the y-axis: on a velocity–time graph you need the area.',
        ]],
      ],
      figs: [['', 'velocity-time', '']],
      g9: 'Velocity–time graphs give two answers from one diagram: gradient = acceleration, area = distance. Many questions ask for both, so label each step.',
    },
    'Terminal velocity': {
      s: 'A falling object speeds up until air resistance equals its weight. Then the resultant force is zero and it falls at its terminal velocity (separate physics).',
      p: [
        '<b>At the start:</b> weight is greater than air resistance, so there is a resultant force down and the object accelerates.',
        '<b>As speed increases:</b> air resistance (drag) increases.',
        '<b>Resultant force falls:</b> so the acceleration decreases.',
        '<b>Terminal velocity:</b> when air resistance equals weight, the resultant force is zero and the object falls at a constant speed.',
        '<b>Parachute:</b> increases the surface area and drag, so the terminal velocity is lower.',
        '<b>Free fall at the start:</b> acceleration is about 9.8 m/s² (no air resistance yet).',
      ],
      more: [
        ['The skydiver story', [
          '1. Jumps out: speed 0, only weight acts, acceleration 9.8 m/s².',
          '2. Speeds up: drag increases, resultant force decreases, acceleration decreases.',
          '3. Drag = weight: resultant force zero, terminal velocity (about 55 m/s).',
          '4. Opens parachute: drag suddenly much bigger than weight, resultant force upwards, so the skydiver decelerates.',
          '5. Slower, so drag decreases until it equals weight again: a new, lower terminal velocity (about 5 m/s).',
        ]],
        ['Exam-style question', [
          'Explain why a skydiver reaches a terminal velocity. [4 marks]',
          '✓ At first weight is greater than air resistance, so the skydiver accelerates',
          '✓ As speed increases, air resistance increases',
          '✓ Eventually air resistance equals weight',
          '✓ So the resultant force is zero and the speed is constant',
        ]],
        ['Common mistakes', [
          'Saying the skydiver moves upwards when the parachute opens: they slow down but keep falling.',
          'Saying weight decreases.',
        ]],
      ],
      figs: [['The skydiver story', 'terminal-velocity', '']],
      g9: 'Use the language of resultant force at every stage: weight vs drag → resultant force → acceleration. On a velocity–time graph, the gradient falling to zero shows the acceleration decreasing.',
    },
    'Newton’s first law': {
      s: 'If the resultant force on an object is zero, it stays still or keeps moving at the same velocity.',
      p: [
        '<b>Newton’s first law:</b> if the resultant force on an object is zero, a stationary object stays stationary and a moving object keeps moving at the same speed in the same direction.',
        '<b>Changing velocity:</b> only happens when a resultant force acts (speeding up, slowing down or changing direction).',
        '<b>Steady speed:</b> a car at constant velocity has its driving force balanced by resistive forces (friction and air resistance).',
        '<b>(HT) Inertia:</b> the tendency of an object to continue in its state of rest or uniform motion.',
      ],
      more: [
        ['Applying the first law', [
          'A puck on ice keeps sliding because there is very little friction to slow it.',
          'A passenger lurches forward when a car brakes: their body keeps moving at the same velocity until a force (the seat belt) acts on them.',
          'A spacecraft far from planets keeps moving with its engines off.',
        ]],
        ['Exam-style question', [
          'A lorry travels at a constant 25 m/s on a straight, level road. The driving force is 4000 N. State the total resistive force and explain why. [2 marks]',
          '✓ 4000 N',
          '✓ Constant velocity means the resultant force is zero, so forces are balanced',
        ]],
        ['Common mistakes', [
          'Thinking a force is needed to keep something moving: a force is only needed to change its velocity.',
        ]],
      ],
      figs: [['', 'newtons-laws', '']],
      g9: 'The first law is the key to “constant velocity” questions: no change in velocity means zero resultant force, so the forces must be balanced. Use it to find a missing force.',
    },
    'Newton’s second law': {
      s: 'Acceleration is proportional to the resultant force and inversely proportional to the mass: F = ma.',
      p: [
        '<b>Newton’s second law:</b> the acceleration of an object is directly proportional to the resultant force on it, and inversely proportional to its mass.',
        '<b>Equation:</b> F = ma, resultant force = mass × acceleration. Learn this.',
        '<b>Units:</b> F in N, m in kg, a in m/s².',
        '<b>1 newton:</b> the force needed to give a 1 kg mass an acceleration of 1 m/s².',
        '<b>(HT) Inertial mass:</b> a measure of how difficult it is to change the velocity of an object; the ratio force ÷ acceleration.',
        '<b>Estimating:</b> e.g. a car accelerating at about 2 m/s² with a mass of about 1000 kg needs about 2000 N.',
      ],
      more: [
        ['Worked example', [
          'A 1500 kg car accelerates at 2 m/s². F = 1500 × 2 = 3000 N (resultant force).',
          'A 0.5 kg ball is hit with a resultant force of 20 N. a = F ÷ m = 20 ÷ 0.5 = 40 m/s².',
          'A sprinter (70 kg) accelerating at about 5 m/s² needs a resultant force of about 350 N.',
          'If a car has a 4000 N driving force and 1000 N of drag, the resultant is 3000 N; use that in F = ma.',
        ]],
        ['Required practical: acceleration', [
          'A trolley on a bench is pulled by a string over a pulley to a hanging mass. The weight of the hanging masses is the accelerating force.',
          'Light gates (or a ticker timer, or a video) measure the speed at two points; calculate the acceleration.',
          'Varying force: move masses from the trolley to the hanger, so the total mass being accelerated stays constant.',
          'Varying mass: keep the hanging mass the same and add masses to the trolley.',
          'Results: a ∝ F (straight line through the origin) at constant mass; a ∝ 1/m at constant force.',
          'Tilt the bench slightly to compensate for friction.',
        ]],
        ['Exam-style question', [
          'A 1200 kg car has a driving force of 3000 N and air resistance of 600 N. Calculate its acceleration. [3 marks]',
          '✓ Resultant force = 3000 − 600 = 2400 N',
          '✓ a = F ÷ m = 2400 ÷ 1200',
          '✓ = 2 m/s²',
        ]],
        ['Common mistakes', [
          'Using the driving force instead of the resultant force in F = ma.',
          'Using weight (N) as mass (kg).',
        ]],
      ],
      figs: [['Required practical: acceleration', 'trolley-setup', '']],
      g9: 'In the trolley practical, the masses must be moved from trolley to hanger (not added) when varying force, so the total accelerating mass stays constant. Explaining this control is a typical 6-mark discriminator.',
    },
    'Newton’s third law': {
      s: 'Whenever two objects interact, they exert equal and opposite forces on each other.',
      p: [
        '<b>Newton’s third law:</b> whenever two objects interact, the forces they exert on each other are equal and opposite.',
        '<b>Different objects:</b> the two forces in a pair act on different objects.',
        '<b>Same type:</b> both forces are the same type (e.g. both gravitational, both contact).',
        '<b>Walking:</b> your foot pushes the ground backwards; the ground pushes you forwards.',
        '<b>Rocket:</b> the rocket pushes gas backwards; the gas pushes the rocket forwards.',
        '<b>Not a pair:</b> weight and normal contact force on a book on a table act on the same object, so they are not a third-law pair.',
      ],
      more: [
        ['Spotting a third-law pair', [
          'Write it as “A pushes B, so B pushes A”.',
          'The Earth pulls the book down (weight); the book pulls the Earth up with the same force. That is a pair (both gravitational).',
          'The book pushes down on the table; the table pushes up on the book. That is another pair (both contact).',
          'Equal forces do not mean equal effects: the Earth’s huge mass means its acceleration is tiny.',
        ]],
        ['Exam-style question', [
          'A swimmer pushes off from the side of a pool. Use Newton’s third law to explain why they move away from the wall. [2 marks]',
          '✓ The swimmer exerts a force on the wall',
          '✓ The wall exerts an equal and opposite force on the swimmer, pushing them away',
        ]],
        ['Common mistakes', [
          'Saying the two forces cancel out: they act on different objects, so they cannot cancel.',
        ]],
      ],
      figs: [['', 'newtons-laws', '']],
      g9: 'Third-law pairs never cancel because they act on different objects. Check any proposed pair: same type of force, same size, opposite directions, different objects.',
    },
    'Stopping distances': {
      s: 'Stopping distance = thinking distance + braking distance. Both increase with speed; tiredness and road conditions matter too.',
      p: [
        '<b>Stopping distance:</b> thinking distance + braking distance.',
        '<b>Thinking distance:</b> the distance travelled during the driver’s reaction time.',
        '<b>Braking distance:</b> the distance travelled under the braking force.',
        '<b>Reaction time:</b> typically 0.2–0.9 s; increased by tiredness, drugs, alcohol and distractions (e.g. phones).',
        '<b>Braking distance affected by:</b> speed, wet or icy roads, worn brakes or tyres, and the mass of the vehicle.',
        '<b>Speed:</b> for a given braking force, the greater the speed, the greater the stopping distance.',
        '<b>Braking:</b> friction between brakes and wheel does work, transferring kinetic energy to the thermal store of the brakes, whose temperature rises.',
        '<b>Large decelerations:</b> can make the brakes overheat or the vehicle skid (lose control).',
      ],
      more: [
        ['How speed affects each part', [
          'Thinking distance is proportional to speed (s = vt with the same reaction time): double the speed, double the thinking distance.',
          'Braking distance rises much faster: kinetic energy is ½mv², and work done by brakes = Fs, so braking distance ∝ v². Double the speed, four times the braking distance.',
        ]],
        ['Measuring reaction time', [
          'Ruler drop test: someone drops a ruler between your finger and thumb; the distance it falls before you catch it gives your reaction time (using v² − u² = 2as or a table).',
          'Online clicking tests are another method. Repeat and average.',
        ]],
        ['Worked example', [
          'Thinking distance at 20 m/s with a reaction time of 0.7 s = 20 × 0.7 = 14 m.',
          '(HT) A 1000 kg car decelerates from 20 m/s to rest in 40 m. a = (0 − 20²) ÷ (2 × 40) = −5 m/s². Braking force = 1000 × 5 = 5000 N.',
          '(HT) Check with energy: kinetic energy = ½ × 1000 × 20² = 200 000 J = F × 40, so F = 5000 N ✓.',
        ]],
        ['Exam-style question', [
          'Explain why a driver who has drunk alcohol is more likely to have an accident in icy conditions. [4 marks]',
          '✓ Alcohol increases reaction time, so thinking distance increases',
          '✓ Ice reduces friction between the tyres and the road',
          '✓ So braking distance increases',
          '✓ Stopping distance (thinking + braking) is much greater, so the car may not stop in time',
        ]],
        ['Common mistakes', [
          'Saying alcohol affects braking distance: it affects thinking distance.',
          'Saying wet roads affect thinking distance: they affect braking distance.',
        ]],
      ],
      figs: [['', 'stopping-distance', ''], ['How speed affects each part', 'stopping-factors', '']],
      g9: 'Sort every factor into thinking (the driver) or braking (the car and road). Then link speed with the maths: thinking ∝ v, braking ∝ v². That level of reasoning is what the top band needs.',
    },
    'Momentum': {
      s: 'Momentum is mass × velocity: p = mv. It is a vector (HT).',
      p: [
        '<b>(HT) Momentum:</b> a property of all moving objects.',
        '<b>(HT) Momentum equation:</b> p = mv, momentum = mass × velocity. Learn this.',
        '<b>(HT) Units:</b> momentum in kg m/s, mass in kg, velocity in m/s.',
        '<b>(HT) Vector:</b> momentum has a direction (the same as the velocity). Choose one direction as positive.',
        '<b>(HT) Stationary objects:</b> have zero momentum.',
      ],
      more: [
        ['(HT) Worked example', [
          'A 0.15 kg ball moving at 20 m/s has momentum 0.15 × 20 = 3 kg m/s.',
          'A 1200 kg car moving at 25 m/s: p = 1200 × 25 = 30 000 kg m/s.',
          'A 60 kg runner has 300 kg m/s of momentum. v = p ÷ m = 300 ÷ 60 = 5 m/s.',
          'A ball at 4 m/s to the left: if right is positive, v = −4 m/s and its momentum is negative.',
        ]],
        ['Exam-style question', [
          '(HT) A 0.4 kg football has a momentum of 6 kg m/s. Calculate its velocity. [2 marks]',
          '✓ v = p ÷ m = 6 ÷ 0.4',
          '✓ = 15 m/s',
        ]],
        ['Common mistakes', [
          'Ignoring the direction when objects move opposite ways.',
          'Using grams instead of kg.',
        ]],
      ],
      g9: 'Treat momentum as a vector from the start: pick a positive direction, and give anything moving the other way a negative velocity. Collision and explosion questions are impossible otherwise.',
    },
    'Conservation of momentum': {
      s: 'In a closed system, total momentum before an event equals total momentum after it (HT).',
      p: [
        '<b>(HT) Conservation of momentum:</b> in a closed system, the total momentum before an event is equal to the total momentum after the event.',
        '<b>(HT) Closed system:</b> no external forces act (e.g. ignore friction).',
        '<b>(HT) Collisions:</b> add up the momentum of each object before and after.',
        '<b>(HT) Explosions (from rest):</b> total momentum before is zero, so afterwards the parts move in opposite directions with equal and opposite momentum.',
        '<b>(HT) Recoil:</b> a gun recoils backwards when a bullet is fired forwards.',
      ],
      more: [
        ['(HT) Worked example: collision', [
          'A 2 kg trolley at 3 m/s hits a stationary 1 kg trolley and they stick together.',
          'Momentum before = 2 × 3 + 1 × 0 = 6 kg m/s.',
          'Momentum after = (2 + 1) × v = 3v. So 3v = 6 and v = 2 m/s.',
        ]],
        ['(HT) Worked example: explosion', [
          'A 4 kg gun fires a 0.01 kg bullet at 400 m/s. Momentum before = 0.',
          'Bullet momentum = 0.01 × 400 = 4 kg m/s forwards, so the gun must have 4 kg m/s backwards.',
          'Recoil velocity = 4 ÷ 4 = 1 m/s backwards.',
        ]],
        ['Exam-style question', [
          '(HT) A 900 kg car at 20 m/s collides with a stationary 1100 kg car. They move off together. Calculate their velocity just after the collision. [3 marks]',
          '✓ Momentum before = 900 × 20 = 18 000 kg m/s',
          '✓ 18 000 = (900 + 1100) × v',
          '✓ v = 9 m/s',
        ]],
        ['Common mistakes', [
          'Forgetting to add the masses when objects stick together.',
          'Forgetting that momentum is a vector in head-on collisions.',
        ]],
      ],
      figs: [['', 'momentum-collision', '']],
      g9: 'In explosions the total momentum stays zero, so the lighter part moves faster. Kinetic energy is not conserved though (it comes from a chemical store), so never use ½mv² to solve a collision.',
    },
    'Changes in momentum': {
      s: 'Force equals the rate of change of momentum. Safety features make a collision last longer, so the force is smaller (separate physics, HT).',
      p: [
        '<b>(HT) Change in momentum:</b> happens whenever a resultant force acts on a moving (or movable) object.',
        '<b>(HT) Equation:</b> F = mΔv ÷ Δt, force = change in momentum ÷ time taken (given).',
        '<b>(HT) Link to F = ma:</b> since a = Δv ÷ Δt, F = mΔv ÷ Δt is the same as F = ma.',
        '<b>(HT) Longer time:</b> the same change in momentum over a longer time means a smaller force.',
        '<b>(HT) Safety features:</b> air bags, seat belts, crumple zones, cycle helmets, crash mats and soft playground surfaces all increase the time of impact.',
      ],
      more: [
        ['(HT) How safety features work', [
          'In a crash, a passenger’s momentum must drop to zero. The change in momentum is fixed (mass × speed).',
          'A crumple zone crushes slowly; a seat belt stretches a little; an air bag inflates and compresses. All increase the time to stop.',
          'Longer time → smaller rate of change of momentum → smaller force on the body → fewer injuries.',
          'The same idea explains bending your knees when you land and catching a ball by moving your hands back.',
        ]],
        ['(HT) Worked example', [
          'A 60 kg person stops from 15 m/s in 0.1 s. F = 60 × 15 ÷ 0.1 = 9000 N.',
          'With an air bag making it 0.5 s: F = 60 × 15 ÷ 0.5 = 1800 N, five times smaller.',
        ]],
        ['Exam-style question', [
          '(HT) Explain how a cycle helmet reduces the risk of head injury in a fall. [3 marks]',
          '✓ The helmet’s padding compresses and increases the time taken for the head to stop',
          '✓ This reduces the rate of change of momentum',
          '✓ So the force on the head is smaller',
        ]],
        ['Common mistakes', [
          'Saying safety features reduce the change in momentum: they reduce the rate of change by increasing the time.',
          'Saying air bags “absorb the force”.',
        ]],
      ],
      figs: [['(HT) How safety features work', 'safety-features', '']],
      g9: 'The full chain for 3 marks: increases the time of the collision → reduces the rate of change of momentum → reduces the force. Missing the “rate” step is the most common reason answers drop a mark.',
    },
  });

  /* ============ 4.6 Waves ============ */
  add('fwave', {
    'Transverse and longitudinal waves': {
      s: 'Waves transfer energy from one place to another without transferring matter. They are either transverse or longitudinal.',
      p: [
        '<b>Wave:</b> an oscillation (vibration) that transfers energy without transferring matter.',
        '<b>Transverse wave:</b> the oscillations are perpendicular (at right angles) to the direction of energy transfer.',
        '<b>Examples of transverse waves:</b> ripples on water, all electromagnetic waves (including light), S-waves.',
        '<b>Longitudinal wave:</b> the oscillations are parallel to the direction of energy transfer.',
        '<b>Examples of longitudinal waves:</b> sound waves in air, P-waves (seismic).',
        '<b>Compressions and rarefactions:</b> regions where the particles in a longitudinal wave are squashed together (compression) and spread apart (rarefaction).',
        '<b>Evidence that matter is not transferred:</b> a cork on a ripple tank bobs up and down but does not travel with the wave.',
      ],
      more: [
        ['Showing the difference with a slinky', [
          'Move one end of a slinky from side to side: a transverse wave travels along it.',
          'Push and pull the end back and forth: a longitudinal wave of compressions and rarefactions travels along it.',
          'In both cases a marked coil only oscillates about one position; it does not move along with the wave.',
        ]],
        ['Mechanical vs electromagnetic', [
          'Mechanical waves (sound, water, seismic) need a medium (a material) to travel through.',
          'Electromagnetic waves can travel through a vacuum, e.g. light from the Sun.',
          'For sound in air, it is the wave that travels, not the air.',
        ]],
        ['Exam-style question', [
          'Describe the difference between a transverse and a longitudinal wave. Give one example of each. [4 marks]',
          '✓ Transverse: oscillations perpendicular to the direction of energy transfer',
          '✓ Example: light / water ripples / any EM wave',
          '✓ Longitudinal: oscillations parallel to the direction of energy transfer',
          '✓ Example: sound / P-waves',
        ]],
        ['Common mistakes', [
          'Saying waves transfer matter.',
          'Saying “direction of the wave” instead of “direction of energy transfer” in definitions.',
        ]],
      ],
      figs: [['', 'wave-types', '']],
      g9: 'Use the phrase “direction of energy transfer” in definitions: it is the exact wording on the mark scheme, and it shows you know waves carry energy, not matter.',
    },
    'Properties of waves': {
      s: 'Waves are described by amplitude, wavelength, frequency, period and speed. Wave speed = frequency × wavelength.',
      p: [
        '<b>Amplitude:</b> the maximum displacement of a point on a wave from its undisturbed (rest) position.',
        '<b>Wavelength (λ):</b> the distance from a point on one wave to the equivalent point on the next wave, e.g. crest to crest.',
        '<b>Frequency (f):</b> the number of waves passing a point each second, in hertz (Hz). 1 Hz = 1 wave per second.',
        '<b>Period (T):</b> the time for one complete wave to pass a point. T = 1 ÷ f (given).',
        '<b>Wave speed:</b> the speed at which energy is transferred (or the wave moves) through the medium.',
        '<b>Wave speed equation:</b> v = fλ, wave speed = frequency × wavelength. Learn this.',
        '<b>Units:</b> v in m/s, f in Hz, λ in m, T in s.',
      ],
      more: [
        ['Worked example', [
          'A wave has a frequency of 50 Hz and a wavelength of 0.3 m. v = 50 × 0.3 = 15 m/s. Period T = 1 ÷ 50 = 0.02 s.',
          'A radio wave has f = 100 MHz (100 000 000 Hz) and travels at 3 × 10⁸ m/s. λ = v ÷ f = 3 × 10⁸ ÷ 1 × 10⁸ = 3 m.',
        ]],
        ['Required practical: waves', [
          'Ripple tank: a vibrating bar makes water waves; a lamp above casts shadows of the waves onto paper below.',
          'Wavelength: measure across 10 waves on the shadow and divide by 10 (more accurate than one).',
          'Frequency: count the waves passing a point in 10 s and divide by 10 (or use the signal generator setting).',
          'Speed: v = fλ, or time one wave crossing a known distance.',
          'Waves on a string: a vibration generator at one end, a pulley and masses at the other. Adjust the frequency for a clear standing wave; measure the length of several half-wavelengths with a metre ruler; v = fλ.',
        ]],
        ['Measuring the speed of sound in air', [
          'Echo method: stand a measured distance from a wall, clap and time the echo. Speed = 2 × distance ÷ time.',
          'Or use two microphones connected to an oscilloscope, a known distance apart, and time the delay.',
          'Typical answer: about 330–340 m/s.',
        ]],
        ['Exam-style question', [
          'Water waves have a wavelength of 0.04 m. 20 waves pass a point in 4 s. Calculate the wave speed. [3 marks]',
          '✓ f = 20 ÷ 4 = 5 Hz',
          '✓ v = fλ = 5 × 0.04',
          '✓ = 0.2 m/s',
        ]],
        ['Common mistakes', [
          'Measuring amplitude from crest to trough: it is from the rest position to the crest.',
          'Forgetting to convert kHz or MHz to Hz.',
        ]],
      ],
      figs: [['', 'wave-parts', ''], ['Required practical: waves', 'ripple-tank', '']],
      g9: 'In the ripple tank, measuring many wavelengths and dividing reduces the uncertainty. Explain why: the percentage error in a longer measurement is smaller. That earns evaluation marks.',
    },
    'Reflection and refraction': {
      s: 'At a boundary, waves can be reflected, absorbed or transmitted. Transmitted waves can refract (change direction) because their speed changes.',
      p: [
        '<b>At a boundary:</b> waves may be reflected, absorbed or transmitted, depending on the wavelength and the materials.',
        '<b>Law of reflection:</b> angle of incidence = angle of reflection, both measured from the normal.',
        '<b>Normal:</b> an imaginary line at right angles to the surface where the ray hits it.',
        '<b>Refraction:</b> a change in direction when a wave crosses a boundary at an angle, because the wave changes speed.',
        '<b>Slowing down (e.g. air → glass):</b> the wave bends towards the normal.',
        '<b>Speeding up (e.g. glass → air):</b> the wave bends away from the normal.',
        '<b>Along the normal:</b> a wave that hits at 90° changes speed but does not change direction.',
        '<b>Frequency:</b> stays the same when a wave refracts; the wavelength changes.',
      ],
      more: [
        ['(HT) Wave fronts explain refraction', [
          'A wave front hitting a boundary at an angle reaches the new material at one end first.',
          'That end slows down first, while the other end is still moving fast.',
          'So the wave front turns, changing direction. The wave fronts also get closer together (shorter wavelength).',
        ]],
        ['Ray diagrams', [
          'Draw the normal as a dashed line at 90° to the surface at the point the ray hits.',
          'Measure all angles from the normal, not the surface.',
          'For reflection, draw the reflected ray at the same angle on the other side of the normal.',
        ]],
        ['Required practical: light (separate physics)', [
          'Shine a ray of light from a ray box into a glass block at different angles of incidence. Mark the rays with crosses, then join them up.',
          'Draw the normal and measure the angles of incidence and refraction with a protractor.',
          'Repeat with a plastic block, or with a mirror for reflection. Do it in a darkened room so the ray is clear.',
          'Use a narrow ray so it is easier to mark the centre accurately.',
        ]],
        ['Exam-style question', [
          'Explain why light changes direction when it enters a glass block at an angle. [2 marks]',
          '✓ Light travels more slowly in glass than in air',
          '✓ The change in speed at the boundary makes it change direction (bend towards the normal)',
        ]],
        ['Common mistakes', [
          'Measuring angles from the surface instead of from the normal.',
          'Saying the frequency changes on refraction: only speed and wavelength change.',
        ]],
      ],
      figs: [['', 'reflect-refract', ''], ['Required practical: light (separate physics)', 'glass-block', '']],
      g9: 'Refraction is caused by a change of speed, not by a change of material. A wave entering at 90° still changes speed but does not bend. Say “changes speed” in every refraction explanation.',
    },
    'Sound waves': {
      s: 'Sound is a longitudinal wave that needs a medium. Humans hear from about 20 Hz to 20 kHz (separate physics, HT).',
      p: [
        '<b>(HT) Sound:</b> a longitudinal wave made by vibrating objects; it needs a medium (solid, liquid or gas) and cannot travel through a vacuum.',
        '<b>(HT) In solids:</b> sound waves make the particles of the solid vibrate.',
        '<b>(HT) Hearing:</b> sound waves make the eardrum and other parts of the ear vibrate, which causes the sensation of sound.',
        '<b>(HT) Range of human hearing:</b> about 20 Hz to 20 kHz. Limited because the conversion of sound to vibrations in solids only works over a certain frequency range.',
        '<b>(HT) Speed of sound:</b> fastest in solids, slower in liquids, slowest in gases (about 330 m/s in air).',
        '<b>Pitch and loudness:</b> higher frequency = higher pitch; bigger amplitude = louder.',
      ],
      more: [
        ['(HT) Sound changing medium', [
          'When sound passes from air into a solid, its speed increases. The frequency stays the same, so the wavelength increases (v = fλ).',
          'Sound reflects off hard surfaces (echoes) and can refract when its speed changes.',
        ]],
        ['Exam-style question', [
          '(HT) Explain why humans cannot hear sounds with a frequency of 30 kHz. [2 marks]',
          '✓ 30 kHz is above the upper limit of human hearing (20 kHz)',
          '✓ The parts of the ear cannot vibrate / convert sound waves to vibrations at that frequency',
        ]],
        ['Common mistakes', [
          'Saying sound travels fastest in gases.',
          'Saying sound can travel through space.',
        ]],
      ],
      g9: 'When sound changes medium, frequency is fixed by the source, so the speed change shows up as a wavelength change (v = fλ). This idea also explains refraction of light.',
    },
    'Ultrasound and seismic waves': {
      s: 'Ultrasound is reflected at boundaries, so it is used for scans and echo sounding. Seismic waves revealed the Earth’s structure (separate physics, HT).',
      p: [
        '<b>(HT) Ultrasound:</b> sound with a frequency above 20 kHz, too high for humans to hear.',
        '<b>(HT) Partial reflection:</b> ultrasound is partly reflected at a boundary between two different media; the time for the echo gives the distance to the boundary.',
        '<b>(HT) Uses of ultrasound:</b> medical imaging (e.g. scans of unborn babies) and industrial imaging (finding cracks in metal).',
        '<b>(HT) Echo sounding:</b> high-frequency sound used to detect objects in deep water and measure its depth.',
        '<b>(HT) Seismic waves:</b> produced by earthquakes.',
        '<b>(HT) P-waves:</b> longitudinal; travel through solids and liquids, at different speeds.',
        '<b>(HT) S-waves:</b> transverse; cannot travel through liquids.',
        '<b>(HT) Evidence for the core:</b> S-waves are not detected on the far side of the Earth (the S-wave shadow zone), so the outer core must be liquid.',
      ],
      more: [
        ['(HT) Calculating distances from echoes', [
          'The pulse goes there and back, so distance = speed × time ÷ 2.',
          'Example: an ultrasound pulse returns after 0.0002 s in tissue where sound travels at 1500 m/s. Distance = (1500 × 0.0002) ÷ 2 = 0.15 m.',
          'A ship’s sonar echo returns in 0.8 s; sound in sea water travels at 1500 m/s. Depth = 1500 × 0.8 ÷ 2 = 600 m.',
        ]],
        ['(HT) How seismic waves revealed the Earth', [
          'Seismometers around the world record which waves arrive and when.',
          'S-waves cannot pass through the liquid outer core, leaving a large S-wave shadow zone opposite the earthquake.',
          'P-waves refract at the boundaries (they change speed), creating smaller P-wave shadow zones; this shows there is a solid inner core too.',
          'Waves curve as they travel because the density of the mantle changes gradually with depth.',
        ]],
        ['Why ultrasound is used for scans', [
          'It is not ionising, so it is safe for unborn babies (unlike X-rays).',
          'It reflects partly at each tissue boundary, so a computer can build an image from the echo times.',
        ]],
        ['Exam-style question', [
          '(HT) Explain how the detection of seismic waves shows that the Earth’s outer core is liquid. [3 marks]',
          '✓ S-waves are transverse and cannot travel through liquids',
          '✓ S-waves are not detected on the opposite side of the Earth from an earthquake (shadow zone)',
          '✓ So they must have been stopped by a liquid layer (the outer core)',
        ]],
        ['Common mistakes', [
          'Forgetting to halve the time (or distance) in echo calculations.',
          'Swapping P and S: P = primary, pressure, push-pull (longitudinal).',
        ]],
      ],
      figs: [['(HT) How seismic waves revealed the Earth', 'seismic', '']],
      g9: 'Seismic waves are a model example of indirect evidence: nobody has seen the core, but the shadow zone pattern only makes sense if the outer core is liquid. Say “evidence” and “not directly observable”.',
    },
    'The electromagnetic spectrum': {
      s: 'Electromagnetic waves are transverse and travel at the same speed in a vacuum. They form a continuous spectrum from radio to gamma.',
      p: [
        '<b>EM waves:</b> transverse waves that transfer energy from the source to an absorber.',
        '<b>Continuous spectrum:</b> the waves are grouped by wavelength and frequency, with no gaps.',
        '<b>Order (long to short wavelength):</b> radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays.',
        '<b>Wavelength:</b> decreases from radio to gamma.',
        '<b>Frequency and energy:</b> increase from radio to gamma.',
        '<b>Speed:</b> all EM waves travel at the same speed in a vacuum or air: 3 × 10⁸ m/s.',
        '<b>Visible light:</b> the only part our eyes detect; red has the longest wavelength, violet the shortest.',
        '<b>Different behaviour:</b> different wavelengths are absorbed, transmitted, refracted or reflected differently by different substances.',
      ],
      more: [
        ['Remembering the order', [
          'Mnemonic: Rich Men In Vegas Use X-ray Glasses (radio, microwaves, infrared, visible, ultraviolet, X-ray, gamma).',
          'Radio wavelengths can be over 1 km long; gamma wavelengths are smaller than an atom’s nucleus.',
        ]],
        ['Worked example', [
          'Visible light with λ = 5 × 10⁻⁷ m: f = v ÷ λ = 3 × 10⁸ ÷ 5 × 10⁻⁷ = 6 × 10¹⁴ Hz.',
          'A microwave with f = 2.4 × 10⁹ Hz: λ = 3 × 10⁸ ÷ 2.4 × 10⁹ = 0.125 m.',
        ]],
        ['Exam-style question', [
          'State two properties that all electromagnetic waves share. [2 marks]',
          '✓ All are transverse',
          '✓ All travel at the same speed in a vacuum (3 × 10⁸ m/s) / all transfer energy / all can travel through a vacuum',
        ]],
        ['Common mistakes', [
          'Saying gamma rays travel faster than radio waves: all EM waves have the same speed in a vacuum.',
          'Calling sound an EM wave.',
        ]],
      ],
      figs: [['', 'em-spectrum', '']],
      g9: 'With v fixed at 3 × 10⁸ m/s, v = fλ means frequency and wavelength are inversely proportional: higher frequency, shorter wavelength, more energy. Use standard form carefully on a calculator.',
    },
    'Uses of EM waves': {
      s: 'Each part of the EM spectrum has uses that depend on its properties.',
      p: [
        '<b>Radio waves:</b> television and radio broadcasting (long wavelengths travel far and diffract around hills).',
        '<b>Microwaves:</b> satellite communications (pass through the atmosphere) and cooking food (absorbed by water molecules).',
        '<b>Infrared:</b> electric heaters, cooking food (grills, toasters), infrared cameras (detect warm objects).',
        '<b>Visible light:</b> fibre optic communications (light reflects along glass fibres), photography, seeing.',
        '<b>Ultraviolet:</b> energy-efficient lamps, sun tanning, security marking (fluorescence).',
        '<b>X-rays:</b> medical imaging, e.g. broken bones; airport security.',
        '<b>Gamma rays:</b> treating cancer (radiotherapy), sterilising medical equipment and food.',
      ],
      more: [
        ['(HT) Why each wave suits its use', [
          'Microwaves pass through the atmosphere without much absorption, so they can reach satellites.',
          'Microwaves in an oven are absorbed by water molecules in food, heating it.',
          'Infrared is absorbed by surfaces and heats them, so it is used in heaters and grills.',
          'X-rays pass through soft tissue but are absorbed by bone, so bones show up as shadows on the image.',
          'Gamma rays penetrate deeply and kill cells, so they can destroy tumours or bacteria.',
          'Visible light is used in optical fibres because glass is transparent to it and it carries a lot of information.',
        ]],
        ['Exam-style question', [
          'Explain why X-rays are used to look for broken bones. [2 marks]',
          '✓ X-rays pass through soft tissue / skin and muscle',
          '✓ But are absorbed by bone, so the bone shows up on the image',
        ]],
        ['Common mistakes', [
          'Saying microwaves heat food “from the inside out”: they are absorbed in the outer few cm, then conduction heats the middle.',
        ]],
      ],
      figs: [['', 'em-uses', '']],
      g9: 'For every use, give the property that makes it work (passes through, absorbed by, reflected by). A use with no property usually earns only half the marks.',
    },
    'Dangers of EM waves': {
      s: 'Ultraviolet, X-rays and gamma rays can harm body tissue. The effect depends on the type of radiation and the dose.',
      p: [
        '<b>Origins:</b> changes in atoms and in the nuclei of atoms can generate or absorb EM waves over a wide frequency range. Gamma rays come from changes in the nucleus.',
        '<b>Hazardous waves:</b> ultraviolet, X-rays and gamma rays can harm body tissue.',
        '<b>Ultraviolet:</b> causes skin to age prematurely and increases the risk of skin cancer; can damage eyes.',
        '<b>X-rays and gamma rays:</b> ionising radiation that can cause mutation of genes and cancer.',
        '<b>Depends on:</b> the type of radiation and the size of the dose.',
        '<b>Radiation dose:</b> measured in sieverts (Sv); a measure of the risk of harm from exposure of the body to radiation. 1000 mSv = 1 Sv.',
      ],
      more: [
        ['Why higher frequency is more dangerous', [
          'Higher-frequency EM waves carry more energy.',
          'UV, X-rays and gamma have enough energy to ionise atoms in cells, damaging DNA.',
          'Lower-frequency waves (radio, microwaves, infrared) can heat tissue but do not ionise.',
        ]],
        ['Reducing the risk', [
          'Sun cream and sunglasses block UV.',
          'Radiographers stand behind lead screens and wear dosimeter badges; patients’ other organs are shielded with lead aprons.',
          'Keep the number of X-rays as low as possible; the benefit must outweigh the risk.',
        ]],
        ['Exam-style question', [
          'A patient has a CT scan giving a dose of 10 mSv. Explain what the unit mSv tells you. [2 marks]',
          '✓ It measures the radiation dose (10 thousandths of a sievert)',
          '✓ Which is a measure of the risk of harm to the body',
        ]],
        ['Common mistakes', [
          'Saying UV is ionising enough to make you radioactive.',
          'Saying all EM waves are dangerous in the same way.',
        ]],
      ],
      figs: [['', 'em-dangers', '']],
      g9: 'Link danger to energy: higher frequency = more energy per wave = able to ionise. Then name the effect for each wave (UV: skin ageing and cancer; X-rays and gamma: gene mutation and cancer).',
    },
    'Radio waves and circuits': {
      s: 'Radio waves are made by oscillating currents in circuits, and they can create alternating currents in receiving aerials (HT).',
      p: [
        '<b>(HT) Producing radio waves:</b> radio waves can be produced by oscillations (alternating currents) in electrical circuits, e.g. in a transmitting aerial.',
        '<b>(HT) Receiving radio waves:</b> when radio waves are absorbed by a conductor they may create an alternating current with the same frequency as the radio wave.',
        '<b>(HT) Same frequency:</b> the current in the receiver oscillates at the same frequency as the current in the transmitter.',
        '<b>(HT) Aerials:</b> a transmitting aerial emits radio waves; a receiving aerial absorbs them.',
      ],
      more: [
        ['(HT) How a radio link works', [
          'An alternating current in the transmitter makes electrons in the aerial oscillate.',
          'This produces radio waves at the same frequency, which travel to the receiver.',
          'In the receiving aerial, the radio waves make electrons oscillate, creating an alternating current at the same frequency.',
          'The signal (sound or pictures) is carried by the radio wave and decoded by the receiver.',
        ]],
        ['Exam-style question', [
          '(HT) Describe how a radio wave produces a signal in a receiving aerial. [2 marks]',
          '✓ The radio wave is absorbed by the aerial',
          '✓ It causes an alternating current with the same frequency as the radio wave',
        ]],
        ['Common mistakes', [
          'Saying radio waves are sound waves: they are electromagnetic waves.',
        ]],
      ],
      g9: 'Transmission and reception are mirror images: oscillating charges produce EM waves, and EM waves make charges oscillate. Use “alternating current of the same frequency” for both.',
    },
    'Lenses': {
      s: 'Lenses refract light to form images. Convex (converging) lenses can form real or virtual images; concave (diverging) lenses always form virtual images (separate physics).',
      p: [
        '<b>Convex (converging) lens:</b> thicker in the middle; parallel rays are brought together at the principal focus.',
        '<b>Concave (diverging) lens:</b> thinner in the middle; parallel rays spread out as if they came from a virtual principal focus.',
        '<b>Principal focus (F):</b> where rays parallel to the axis meet (or appear to come from).',
        '<b>Focal length:</b> the distance from the centre of the lens to the principal focus.',
        '<b>Real image:</b> light actually meets there; it can be shown on a screen. Formed by a convex lens when the object is beyond F.',
        '<b>Virtual image:</b> light only appears to come from it; it cannot be shown on a screen. A concave lens always gives a virtual image; a convex lens does when the object is closer than F (a magnifying glass).',
        '<b>Magnification equation:</b> magnification = image height ÷ object height (given). It has no units.',
        '<b>Lens symbols:</b> a line with outward arrows (convex) or inward arrows (concave).',
      ],
      more: [
        ['Drawing ray diagrams', [
          'Ray 1: from the top of the object parallel to the axis; after a convex lens it passes through F on the far side.',
          'Ray 2: from the top of the object straight through the centre of the lens, without bending.',
          'Where the rays cross is the top of the image. If they spread apart, trace them back with dashed lines: the image is virtual.',
          'Describe an image by three things: real or virtual; upright or inverted; magnified or diminished.',
        ]],
        ['Images from a convex lens', [
          'Object far beyond 2F: real, inverted, smaller (a camera).',
          'Object between F and 2F: real, inverted, magnified (a projector).',
          'Object closer than F: virtual, upright, magnified (a magnifying glass).',
        ]],
        ['Concave lens', []],
        ['Worked example', [
          'An object 2 cm tall forms an image 6 cm tall. Magnification = 6 ÷ 2 = 3.',
          'A magnifying glass with magnification 4 is used on a 0.5 mm insect leg. Image height = 4 × 0.5 = 2 mm.',
        ]],
        ['Exam-style question', [
          'A convex lens forms an image 4.8 cm tall of an object 1.2 cm tall. Calculate the magnification and state whether the image is magnified. [2 marks]',
          '✓ Magnification = 4.8 ÷ 1.2 = 4',
          '✓ Magnified (magnification greater than 1)',
        ]],
        ['Common mistakes', [
          'Giving magnification units.',
          'Dividing object height by image height.',
        ]],
      ],
      figs: [['Drawing ray diagrams', 'converging-lens', ''], ['Concave lens', 'diverging-lens', '']],
      g9: 'In ray diagrams use a ruler and only the two standard rays. If the rays diverge after the lens, the image is virtual and on the same side as the object: show it with dashed construction lines.',
    },
    'Visible light and colour': {
      s: 'Each colour is a narrow band of wavelengths. The colour of an object depends on which wavelengths it reflects or transmits (separate physics).',
      p: [
        '<b>Visible spectrum:</b> red, orange, yellow, green, blue, indigo, violet. Each colour has its own narrow band of wavelength and frequency.',
        '<b>Red and violet:</b> red has the longest wavelength (lowest frequency); violet the shortest (highest frequency).',
        '<b>Specular reflection:</b> reflection from a smooth surface in a single direction (like a mirror).',
        '<b>Diffuse reflection:</b> reflection from a rough surface, scattering light in many directions.',
        '<b>Opaque object colour:</b> determined by which wavelengths are most strongly reflected; the rest are absorbed.',
        '<b>White object:</b> reflects all wavelengths equally.',
        '<b>Black object:</b> absorbs all wavelengths.',
        '<b>Colour filters:</b> absorb certain wavelengths and transmit others, e.g. a red filter transmits only red light.',
        '<b>Transparent and translucent:</b> objects that transmit light; transparent ones let you see clearly through them, translucent ones scatter the light.',
      ],
      more: [
        ['Predicting colours', [
          'A red apple in white light reflects red and absorbs the rest: it looks red.',
          'The same apple in blue light: there is no red light to reflect, so it absorbs the blue and looks black.',
          'White paper seen through a green filter looks green: only green light gets through.',
          'A blue object seen through a red filter looks black: the filter blocks the blue light.',
        ]],
        ['Exam-style question', [
          'A white shirt with red writing is viewed in red light. Describe and explain what is seen. [3 marks]',
          '✓ The shirt looks red',
          '✓ The writing also looks red',
          '✓ Both reflect red light, so the writing cannot be seen against the shirt',
        ]],
        ['Common mistakes', [
          'Saying a filter “adds” colour or “dyes” the light: it only removes wavelengths.',
        ]],
      ],
      figs: [['', 'colour', '']],
      g9: 'Colour questions are all about subtraction: start with the light that arrives, remove what the filter or object absorbs, and say what is left. If nothing is left, it looks black.',
    },
    'Black body radiation': {
      s: 'All objects emit and absorb infrared radiation. A perfect black body absorbs all radiation and is the best possible emitter (separate physics).',
      p: [
        '<b>All bodies:</b> emit and absorb infrared radiation, whatever their temperature.',
        '<b>Hotter body:</b> emits more infrared radiation in a given time.',
        '<b>Perfect black body:</b> an object that absorbs all the radiation that hits it; it does not reflect or transmit any.',
        '<b>Best emitter:</b> a good absorber is also a good emitter, so a perfect black body is the best possible emitter.',
        '<b>Temperature and spectrum:</b> the intensity and wavelength distribution of the radiation depend on the temperature. Hotter = more intensity and a shorter peak wavelength.',
        '<b>(HT) Constant temperature:</b> a body at constant temperature absorbs radiation at the same rate as it emits it.',
        '<b>(HT) Warming and cooling:</b> a body warms up if it absorbs faster than it emits, and cools if it emits faster.',
        '<b>(HT) Earth’s temperature:</b> depends on the rates of absorption and emission of radiation and reflection of radiation into space.',
      ],
      more: [
        ['Surfaces and radiation', [
          'Matt black surfaces are the best absorbers and emitters.',
          'Shiny silver (light, smooth) surfaces are the poorest absorbers and emitters: they reflect.',
          'This is why kettles and teapots may be shiny (keep heat in) and solar panels are black (absorb more).',
        ]],
        ['Required practical: infrared radiation', [
          'Fill a Leslie cube (a metal cube with four different faces: matt black, shiny black, matt white, shiny silver) with hot water.',
          'Hold an infrared detector (or thermometer) the same distance from each face and record the reading.',
          'Result: matt black emits the most infrared; shiny silver emits the least.',
          'Control: same distance, same temperature of water (take readings quickly), same detector.',
        ]],
        ['(HT) The Earth’s temperature', [
          'The Earth absorbs short-wavelength radiation from the Sun and emits longer-wavelength infrared.',
          'Some of this infrared is absorbed by greenhouse gases and re-emitted, some back towards Earth, so the Earth is warmer than it would otherwise be.',
          'Clouds and ice reflect some radiation into space.',
          'If the rate of absorption increases (e.g. more greenhouse gases) the Earth warms until it emits at the same rate again, at a higher temperature.',
        ]],
        ['Exam-style question', [
          '(HT) A cup of tea stays at a constant temperature for a while in a warm room. Explain this in terms of radiation. [2 marks]',
          '✓ The tea absorbs radiation at the same rate as it emits radiation',
          '✓ So there is no net change in its energy, and its temperature stays constant',
        ]],
        ['Common mistakes', [
          'Saying cold objects do not emit radiation: all objects do.',
          'Saying white surfaces are the best emitters.',
        ]],
      ],
      figs: [['', 'black-body', ''], ['Required practical: infrared radiation', 'leslie-cube', ''], ['(HT) The Earth’s temperature', 'greenhouse', '']],
      g9: 'Temperature stays constant when absorption rate = emission rate, not when “nothing is happening”. Use this balance to explain both a cup of tea and global warming at Higher level.',
    },
  });

  /* ============ 4.7 Magnetism and electromagnetism ============ */
  add('fmag', {
    'Poles and fields': {
      s: 'Magnets have north and south poles and a magnetic field around them. Like poles repel; unlike poles attract.',
      p: [
        '<b>Poles:</b> the places on a magnet where the magnetic forces are strongest (north and south).',
        '<b>Like poles:</b> repel (N–N or S–S). This is a non-contact force.',
        '<b>Unlike poles:</b> attract (N–S).',
        '<b>Permanent magnet:</b> produces its own magnetic field all the time.',
        '<b>Induced magnet:</b> a material that becomes a magnet when placed in a magnetic field. The force is always attraction, and it loses most or all of its magnetism quickly when removed.',
        '<b>Magnetic materials:</b> iron, steel, cobalt and nickel.',
        '<b>Magnetic field:</b> the region around a magnet where a force acts on another magnet or a magnetic material.',
        '<b>Field strength:</b> strongest at the poles; weaker further away.',
        '<b>Field lines:</b> point from north to south; the closer together the lines, the stronger the field.',
        '<b>Compass:</b> contains a small bar magnet that points along the field lines. It points north because of the Earth’s magnetic field, evidence that the Earth’s core is magnetic.',
      ],
      more: [
        ['Plotting a field', [
          'Place a bar magnet on paper. Put a plotting compass near the north pole and mark where its needle points.',
          'Move the compass to that mark and repeat, building up a line. Join the dots and add arrows from N to S.',
          'Repeat starting at different points to get several field lines.',
          'Iron filings sprinkled around a magnet also show the pattern, but not the direction.',
        ]],
        ['Exam-style question', [
          'Describe the difference between a permanent magnet and an induced magnet. [2 marks]',
          '✓ A permanent magnet produces its own magnetic field',
          '✓ An induced magnet only becomes magnetic when placed in a magnetic field, and loses it (quickly) when removed',
        ]],
        ['Common mistakes', [
          'Saying all metals are magnetic: only iron, steel, cobalt and nickel (and their alloys).',
          'Drawing field lines that cross, or with arrows from S to N.',
        ]],
      ],
      figs: [['', 'bar-magnet', '']],
      g9: 'Repulsion is the only true test for a permanent magnet: induced magnetism always attracts, so attraction cannot tell you whether an object is a magnet or just a magnetic material.',
    },
    'Electromagnets': {
      s: 'A current in a wire produces a magnetic field around it. Coiling the wire into a solenoid, and adding an iron core, makes a strong electromagnet.',
      p: [
        '<b>Current in a wire:</b> produces a magnetic field of concentric circles around the wire.',
        '<b>Direction of field:</b> given by the right-hand grip rule: thumb points along the current, fingers curl in the direction of the field.',
        '<b>Strength near a wire:</b> depends on the size of the current and the distance from the wire (stronger closer, and with more current).',
        '<b>Solenoid:</b> a coil of wire. Its magnetic field is strong and uniform inside; outside, it is like the field of a bar magnet.',
        '<b>Iron core:</b> adding an iron core increases the strength of the field. This makes an electromagnet.',
        '<b>Stronger electromagnet:</b> bigger current, more turns of wire, or an iron core.',
        '<b>Switching:</b> an electromagnet can be turned on and off, unlike a permanent magnet.',
      ],
      more: [
        ['Uses of electromagnets', [
          'Scrapyard cranes: switch on to pick up iron and steel, switch off to drop it.',
          'Electric bells and door locks.',
          'Relays: a small current in one circuit switches an electromagnet that closes a switch in a second circuit with a large current (e.g. a car starter motor).',
          'MRI scanners use very strong electromagnets.',
        ]],
        ['Exam-style question', [
          'Give three ways to increase the strength of an electromagnet. [3 marks]',
          '✓ Increase the current',
          '✓ Increase the number of turns on the coil',
          '✓ Add an iron core',
        ]],
        ['Common mistakes', [
          'Saying a steel core is best: steel stays magnetised, so the electromagnet would not switch off. Soft iron is used.',
        ]],
      ],
      figs: [['', 'solenoid', '']],
      g9: 'Explain a relay as two circuits: a small current energises the electromagnet, which attracts an iron armature and closes contacts in a separate high-current circuit. This links electromagnets and safety.',
    },
    'Fleming’s left-hand rule': {
      s: 'A wire carrying a current in a magnetic field feels a force (the motor effect). Fleming’s left-hand rule gives its direction; F = BIl gives its size (HT).',
      p: [
        '<b>Motor effect:</b> a conductor carrying a current in a magnetic field experiences a force (and so does the magnet producing the field).',
        '<b>(HT) Fleming’s left-hand rule:</b> first finger = field (N to S); second finger = current (+ to −); thumb = motion (force). Hold them at right angles.',
        '<b>(HT) Force equation:</b> F = BIl, force = magnetic flux density × current × length (given).',
        '<b>(HT) Units:</b> F in N, B in tesla (T), I in A, l in m.',
        '<b>(HT) Magnetic flux density (B):</b> the strength of the magnetic field, in tesla.',
        '<b>(HT) Condition:</b> F = BIl applies when the wire is at right angles to the field. A wire parallel to the field feels no force.',
        '<b>Bigger force:</b> increase the current or the strength of the magnetic field.',
        '<b>Reverse the force:</b> reverse the current or reverse the field.',
      ],
      more: [
        ['Why there is a force', [
          'The current makes its own magnetic field around the wire.',
          'This interacts with the field of the magnet: the fields add on one side of the wire and partly cancel on the other.',
          'The wire is pushed from the stronger field towards the weaker field.',
        ]],
        ['(HT) Worked example', [
          'A 0.5 m wire carrying 3 A sits at right angles in a 0.2 T field. F = 0.2 × 3 × 0.5 = 0.3 N.',
          'Finding B: a 0.05 m wire carrying 2 A feels 0.004 N. B = F ÷ (Il) = 0.004 ÷ (2 × 0.05) = 0.04 T.',
        ]],
        ['Exam-style question', [
          '(HT) A wire 8 cm long carrying 1.5 A is placed at right angles to a magnetic field of 0.25 T. Calculate the force on the wire. [3 marks]',
          '✓ l = 0.08 m',
          '✓ F = BIl = 0.25 × 1.5 × 0.08',
          '✓ = 0.03 N',
        ]],
        ['Common mistakes', [
          'Using the right hand.',
          'Taking current from − to +: Fleming’s rule uses conventional current (+ to −).',
        ]],
      ],
      figs: [['', 'motor-effect', ''], ['Why there is a force', 'flemings', '']],
      g9: 'Practise Fleming’s rule on diagrams with the current going into or out of the page (⊗ and ⊙). Examiners like these because you must turn your hand round properly to get the direction.',
    },
    'Electric motors': {
      s: 'A coil carrying a current in a magnetic field turns, because the forces on its two sides act in opposite directions. A split-ring commutator keeps it turning (HT).',
      p: [
        '<b>(HT) Basis of a motor:</b> a coil of wire carrying a current in a magnetic field tends to rotate.',
        '<b>(HT) Turning effect:</b> current flows in opposite directions on the two sides of the coil, so the forces on them act in opposite directions, making a moment.',
        '<b>(HT) Split-ring commutator:</b> reverses the current in the coil every half turn, so the forces keep turning the coil the same way.',
        '<b>(HT) Brushes:</b> carbon contacts that press on the commutator and connect the spinning coil to the supply.',
        '<b>(HT) Faster motor:</b> bigger current, stronger magnetic field, or more turns on the coil.',
        '<b>(HT) Reverse direction:</b> reverse the current or reverse the magnetic field.',
      ],
      more: [
        ['(HT) Step by step', [
          'One side of the coil is pushed up and the other pushed down, so the coil turns.',
          'When the coil is vertical, the forces would start to turn it back. Just then, the gaps in the split ring swap the connections.',
          'The current in the coil reverses, so the forces reverse, and the coil keeps turning the same way.',
        ]],
        ['Exam-style question', [
          '(HT) Explain why the split-ring commutator is needed in a d.c. motor. [3 marks]',
          '✓ It reverses the current in the coil every half turn',
          '✓ So the direction of the forces on each side of the coil reverses',
          '✓ So the coil keeps rotating in the same direction (instead of rocking back)',
        ]],
        ['Common mistakes', [
          'Saying the commutator reverses the magnetic field.',
        ]],
      ],
      figs: [['', 'motor', '']],
      g9: 'A motor answer needs three linked ideas: opposite currents on each side → opposite forces → a turning moment; plus the commutator reversing the current every half turn so the rotation continues.',
    },
    'Loudspeakers': {
      s: 'Loudspeakers and headphones use the motor effect to turn a varying current into sound waves (separate physics, HT).',
      p: [
        '<b>(HT) Purpose:</b> loudspeakers and headphones convert variations in current in a circuit into the pressure variations of sound waves.',
        '<b>(HT) Structure:</b> a coil of wire attached to a paper cone, placed around (or in the field of) a permanent magnet.',
        '<b>(HT) How it works:</b> an alternating current in the coil causes a force on it (motor effect) that keeps reversing, so the coil and cone vibrate back and forth.',
        '<b>(HT) Sound produced:</b> the cone pushes and pulls the air, making compressions and rarefactions: sound waves.',
        '<b>(HT) Frequency:</b> the sound has the same frequency as the alternating current.',
        '<b>(HT) Volume:</b> a bigger current gives bigger vibrations (bigger amplitude), so a louder sound.',
      ],
      more: [
        ['(HT) Step by step', [
          'The amplifier sends an alternating current through the coil.',
          'The coil is in a magnetic field, so it feels a force (motor effect).',
          'Each time the current reverses, the force reverses, so the coil moves in and out.',
          'The cone moves with the coil and makes the air vibrate, creating sound.',
        ]],
        ['Exam-style question', [
          '(HT) Explain how a loudspeaker produces a sound wave. [4 marks]',
          '✓ An alternating current flows in the coil, which is in a magnetic field',
          '✓ A force acts on the coil (motor effect)',
          '✓ The force reverses as the current reverses, so the coil and cone vibrate',
          '✓ The cone makes the air vibrate, producing pressure variations (a sound wave)',
        ]],
        ['Common mistakes', [
          'Confusing loudspeakers (motor effect) with microphones (generator effect).',
        ]],
      ],
      figs: [['', 'loudspeaker', '']],
      g9: 'Loudspeakers and microphones are mirror images: a loudspeaker uses the motor effect (current → movement); a microphone uses the generator effect (movement → current). Naming the right effect is often the first mark.',
    },
    'The generator effect': {
      s: 'Moving a wire relative to a magnetic field (or changing the field) induces a potential difference. In a complete circuit this drives a current (separate physics, HT).',
      p: [
        '<b>(HT) Generator effect:</b> a potential difference is induced across a conductor when it moves relative to a magnetic field, or when the magnetic field around it changes.',
        '<b>(HT) Induced current:</b> flows if the conductor is part of a complete circuit.',
        '<b>(HT) Bigger induced p.d.:</b> move the wire (or magnet) faster, use a stronger magnetic field, or use more turns of wire.',
        '<b>(HT) Reversing:</b> moving in the opposite direction, or using the other pole, reverses the induced p.d.',
        '<b>(HT) No movement:</b> no relative movement (or no change in field) = no induced p.d.',
        '<b>(HT) Opposing the change:</b> an induced current makes its own magnetic field that opposes the original change (the movement of the conductor or the change in field).',
      ],
      more: [
        ['(HT) Demonstrations', [
          'Push a bar magnet into a coil connected to a sensitive ammeter: the needle flicks one way.',
          'Hold the magnet still inside the coil: no reading.',
          'Pull it out: the needle flicks the other way. Move it faster: a bigger reading.',
        ]],
        ['(HT) Why the induced current opposes the change', [
          'Pushing the north pole of a magnet into a coil induces a current that makes the end of the coil a north pole, repelling the magnet.',
          'So you have to do work to push the magnet in. That work is the energy that becomes electrical energy, so energy is conserved.',
        ]],
        ['Exam-style question', [
          '(HT) A magnet is pushed into a coil connected to an ammeter. Give two ways to increase the reading on the ammeter. [2 marks]',
          '✓ Move the magnet faster',
          '✓ Use a stronger magnet / more turns on the coil',
        ]],
        ['Common mistakes', [
          'Saying a current is induced when the magnet is still: there must be relative movement or a changing field.',
        ]],
      ],
      g9: 'The “opposes the change” rule is conservation of energy in disguise: if the induced field helped the movement, you would get energy for nothing. Mention this link for a top-band answer.',
    },
    'Alternators and dynamos': {
      s: 'Generators use the generator effect. An alternator (slip rings) gives a.c.; a dynamo (split-ring commutator) gives d.c. (separate physics, HT).',
      p: [
        '<b>(HT) Generator:</b> a coil rotating in a magnetic field (or a magnet rotating in a coil) induces a p.d.',
        '<b>(HT) Alternator:</b> uses slip rings and brushes; produces alternating current (a.c.).',
        '<b>(HT) Dynamo:</b> uses a split-ring commutator; produces direct current (d.c.), because the connections swap every half turn.',
        '<b>(HT) Alternator graph:</b> p.d. against time is a wave that goes above and below zero.',
        '<b>(HT) Dynamo graph:</b> p.d. against time is a series of humps, all on the same side of zero.',
        '<b>(HT) Faster rotation:</b> gives a bigger peak p.d. and a higher frequency (more cycles per second).',
      ],
      more: [
        ['(HT) Reading the graphs', [
          'Peaks happen when the coil is horizontal (cutting the field lines fastest); zero when the coil is vertical (moving along the field lines).',
          'Doubling the rotation speed doubles the peak p.d. and halves the time period (doubles the frequency).',
          'A stronger magnet or more turns increases the peak p.d. but not the frequency.',
        ]],
        ['Exam-style question', [
          '(HT) The coil of an alternator is made to rotate twice as fast. Describe how the graph of p.d. against time changes. [2 marks]',
          '✓ The peaks are higher (peak p.d. doubles)',
          '✓ The peaks are closer together (frequency doubles / period halves)',
        ]],
        ['Common mistakes', [
          'Mixing up slip rings (a.c.) and the split-ring commutator (d.c.).',
        ]],
      ],
      figs: [['', 'generator-output', '']],
      g9: 'Speed affects two things on the graph (height and frequency), while field strength and turns affect only height. Examiners love asking which change does which.',
    },
    'Microphones': {
      s: 'Microphones use the generator effect to turn sound waves into a varying current (separate physics, HT).',
      p: [
        '<b>(HT) Purpose:</b> microphones convert the pressure variations in sound waves into variations in current in electrical circuits.',
        '<b>(HT) Structure:</b> a flexible diaphragm attached to a coil of wire, around a permanent magnet.',
        '<b>(HT) How it works:</b> sound waves make the diaphragm vibrate; the coil moves in the magnetic field, so a p.d. is induced (generator effect).',
        '<b>(HT) Output:</b> an alternating current with the same frequency as the sound wave; louder sound gives a bigger current.',
      ],
      more: [
        ['(HT) Step by step', [
          'Compressions and rarefactions in the air push and pull the diaphragm.',
          'The coil attached to it moves back and forth relative to the magnet.',
          'This induces an alternating p.d. across the coil, so a varying current flows in the circuit.',
          'The current matches the sound wave: same frequency, and amplitude depending on loudness.',
        ]],
        ['Exam-style question', [
          '(HT) Explain how a moving-coil microphone produces an electrical signal. [3 marks]',
          '✓ Sound waves make the diaphragm (and coil) vibrate',
          '✓ The coil moves in the magnetic field of the magnet',
          '✓ So a (varying / alternating) p.d. is induced in the coil',
        ]],
        ['Common mistakes', [
          'Saying the microphone uses the motor effect.',
        ]],
      ],
      figs: [['', 'microphone', '']],
      g9: 'Structure a microphone answer as an energy chain: sound wave → vibrating diaphragm → coil moving in a field → induced p.d. → signal. Each arrow is usually a mark.',
    },
    'Transformers': {
      s: 'Transformers change the size of an alternating p.d. using two coils on an iron core. Vp ÷ Vs = np ÷ ns (separate physics, HT).',
      p: [
        '<b>(HT) Structure:</b> a primary coil and a secondary coil wound on an iron core.',
        '<b>(HT) Iron core:</b> used because iron is easily magnetised (and demagnetised).',
        '<b>(HT) How it works:</b> an alternating current in the primary coil makes a changing magnetic field in the core, which induces an alternating p.d. in the secondary coil.',
        '<b>(HT) Turns equation:</b> Vp ÷ Vs = np ÷ ns, p.d. ratio = turns ratio (given).',
        '<b>(HT) Step-up transformer:</b> more turns on the secondary coil, so Vs > Vp.',
        '<b>(HT) Step-down transformer:</b> fewer turns on the secondary coil, so Vs < Vp.',
        '<b>(HT) Power equation:</b> Vp × Ip = Vs × Is, if the transformer is 100% efficient (given).',
        '<b>(HT) Needs a.c.:</b> a changing field is needed to induce a p.d.; d.c. would give a constant field and no output.',
      ],
      more: [
        ['(HT) Worked example', [
          'A transformer has 200 primary turns and 4000 secondary turns, with 230 V input. Vs = 230 × 4000 ÷ 200 = 4600 V (step-up).',
          'If Ip = 10 A: power in = 230 × 10 = 2300 W, so Is = 2300 ÷ 4600 = 0.5 A.',
          'Stepping the p.d. up steps the current down by the same factor.',
        ]],
        ['(HT) Transformers and the National Grid', [
          'Step-up transformers raise the p.d. at power stations so the current in the cables is low, reducing energy wasted by heating (P = I²R).',
          'Step-down transformers lower the p.d. to 230 V for homes.',
        ]],
        ['Exam-style question', [
          '(HT) A phone charger steps 230 V down to 5 V. The primary coil has 920 turns. Calculate the number of turns on the secondary coil. [3 marks]',
          '✓ Vp ÷ Vs = np ÷ ns: 230 ÷ 5 = 920 ÷ ns',
          '✓ ns = 920 × 5 ÷ 230',
          '✓ = 20 turns',
        ]],
        ['Common mistakes', [
          'Saying a step-up transformer increases the power: it increases p.d. but decreases current.',
          'Saying the current flows through the iron core from one coil to the other.',
        ]],
      ],
      figs: [['', 'transformer', '']],
      g9: 'Transformers do not create energy: power in = power out (at best). So whatever happens to the p.d., the current does the opposite by the same factor. Check that in every answer.',
    },
  });

  /* ============ 4.8 Space physics ============ */
  add('fspace', {
    'The solar system': {
      s: 'Our solar system has one star (the Sun), eight planets, dwarf planets and moons. It is a small part of the Milky Way galaxy (separate physics).',
      p: [
        '<b>Solar system:</b> one star (the Sun), the eight planets and the dwarf planets that orbit it, and natural satellites (moons) that orbit planets.',
        '<b>Planets in order:</b> Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.',
        '<b>Dwarf planets:</b> e.g. Pluto.',
        '<b>Artificial satellites:</b> human-made objects that orbit the Earth (communications, weather, GPS).',
        '<b>Galaxy:</b> our solar system is a small part of the Milky Way galaxy, which contains billions of stars.',
        '<b>Formation:</b> the Sun formed from a cloud of dust and gas (a nebula) pulled together by gravitational attraction.',
      ],
      more: [
        ['How the Sun formed', [
          'Gravity pulled dust and gas in a nebula together.',
          'As it collapsed, it got hotter and denser, forming a protostar.',
          'When the core became hot enough, nuclear fusion of hydrogen nuclei began: the Sun became a star.',
          'Leftover material formed the planets.',
        ]],
        ['Exam-style question', [
          'Describe how the Sun was formed. [3 marks]',
          '✓ A cloud of dust and gas (nebula)',
          '✓ Pulled together by gravity, increasing the temperature (protostar)',
          '✓ Until hot enough for nuclear fusion (of hydrogen) to start',
        ]],
        ['Common mistakes', [
          'Saying the Sun is a planet or that the Moon is a planet.',
        ]],
      ],
      g9: 'Order of size: moon < planet < star < solar system < galaxy < universe. A common 1-mark question asks you to put these in order; another asks what each orbits.',
    },
    'Life cycle of a star': {
      s: 'Stars form from nebulae and spend most of their life on the main sequence. What happens next depends on their mass (separate physics).',
      p: [
        '<b>Nebula:</b> a cloud of dust and gas.',
        '<b>Protostar:</b> gravity pulls the dust and gas together; the temperature rises.',
        '<b>Main sequence star:</b> hydrogen nuclei fuse into helium. The outward pressure from fusion energy balances the inward pull of gravity, so the star is stable for billions of years.',
        '<b>Star about the size of the Sun:</b> main sequence → red giant → white dwarf → black dwarf.',
        '<b>Star much bigger than the Sun:</b> main sequence → red super giant → supernova → neutron star, or a black hole if very massive.',
        '<b>Making elements:</b> fusion in stars produces all the naturally occurring elements up to iron.',
        '<b>Heavier elements:</b> elements heavier than iron are produced in a supernova.',
        '<b>Spreading elements:</b> the explosion of a massive star (supernova) distributes the elements throughout the universe.',
      ],
      more: [
        ['The balance in a main sequence star', [
          'Gravity pulls the star’s material inwards.',
          'Energy released by fusion heats the core, making an outward pressure.',
          'When these are balanced (equilibrium), the star stays the same size.',
          'When the hydrogen in the core runs out, the balance changes and the star swells into a red giant (or super giant).',
        ]],
        ['What each stage is', [
          'Red giant: the star expands and cools; helium fuses into heavier elements.',
          'White dwarf: the hot, dense core left behind after the outer layers drift away.',
          'Black dwarf: a white dwarf that has cooled and no longer gives out much energy.',
          'Supernova: a huge explosion of a massive star.',
          'Neutron star: an extremely dense core left after a supernova. Black hole: so dense that not even light can escape.',
        ]],
        ['Exam-style question', [
          'Explain why a main sequence star is stable for a long time. [2 marks]',
          '✓ The inward force of gravity',
          '✓ Is balanced by the outward pressure from the energy released by fusion',
        ]],
        ['Common mistakes', [
          'Saying the Sun will become a supernova or a black hole: it is not massive enough.',
          'Saying all elements were made in the Big Bang.',
        ]],
      ],
      figs: [['', 'star-life', '']],
      g9: 'Stars are element factories: fusion makes everything up to iron, and supernovae make heavier elements and scatter them. So the atoms in your body were made in stars; a good link between space and atomic structure.',
    },
    'Orbital motion': {
      s: 'Gravity provides the force that keeps planets, moons and satellites in their orbits (separate physics).',
      p: [
        '<b>Gravity:</b> provides the force that allows planets and satellites (natural and artificial) to maintain their circular orbits.',
        '<b>Direction of the force:</b> towards the centre of the orbit (the object being orbited).',
        '<b>(HT) Changing velocity:</b> in a circular orbit the speed is constant but the direction keeps changing, so the velocity changes.',
        '<b>(HT) Accelerating:</b> a changing velocity means the object is accelerating, towards the centre of the circle.',
        '<b>(HT) Radius and speed:</b> for a stable orbit, if the speed changes the radius must change. A smaller orbit needs a higher speed.',
        '<b>Natural satellites:</b> moons, which orbit planets.',
        '<b>Artificial satellites:</b> human-made, e.g. for communications or GPS.',
      ],
      more: [
        ['(HT) Why orbits work', [
          'Without gravity, the satellite would move off in a straight line (Newton’s first law).',
          'Gravity constantly pulls it towards the centre, so its path bends into a circle.',
          'The force is at right angles to the motion, so it changes the direction but not the speed.',
          'Closer to the planet, gravity is stronger, so the satellite must move faster to stay in orbit rather than falling in.',
        ]],
        ['Exam-style question', [
          '(HT) A satellite moves at a constant speed in a circular orbit. Explain why it is accelerating. [3 marks]',
          '✓ Its direction is constantly changing',
          '✓ So its velocity is changing (velocity is a vector)',
          '✓ Acceleration is a change in velocity; the acceleration is towards the centre, caused by gravity',
        ]],
        ['Common mistakes', [
          'Saying there is no force on a satellite in orbit, or that it is weightless because there is no gravity.',
        ]],
      ],
      figs: [['', 'orbit', '']],
      g9: 'Orbits combine Newton’s first law (a straight line without a force) with a central force (gravity). Saying “velocity changes because direction changes, even though speed is constant” is the key Higher-tier phrase.',
    },
    'Red-shift and the Big Bang': {
      s: 'Light from distant galaxies is red-shifted, and the further away a galaxy is, the bigger its red-shift. This is evidence that the universe is expanding and supports the Big Bang theory (separate physics).',
      p: [
        '<b>Red-shift:</b> an observed increase in the wavelength of light from most distant galaxies (the light is shifted towards the red end of the spectrum).',
        '<b>Meaning:</b> the galaxies are moving away from us.',
        '<b>Further galaxies:</b> have a bigger red-shift, so they are moving away faster.',
        '<b>Expanding universe:</b> this is evidence that space itself is expanding.',
        '<b>Big Bang theory:</b> the universe began from a very small region that was extremely hot and dense, and has been expanding ever since.',
        '<b>Accelerating expansion:</b> since 1998, observations of supernovae suggest distant galaxies are moving away ever faster.',
        '<b>Still unknown:</b> there is much about the universe that is not understood, e.g. dark mass (dark matter) and dark energy.',
      ],
      more: [
        ['How red-shift is measured', [
          'Elements absorb light at particular wavelengths, giving dark lines in a spectrum.',
          'In light from distant galaxies, the same pattern of lines appears shifted towards the red (longer wavelength) end.',
          'The bigger the shift, the faster the galaxy is moving away.',
        ]],
        ['How the evidence fits the Big Bang', [
          'If galaxies are all moving apart, they must once have been much closer together.',
          'Running the expansion backwards points to everything starting from one tiny, hot, dense region.',
          'Scientists changed their model when new evidence appeared, as with the atom.',
          'Beyond the AQA specification but useful: the cosmic microwave background radiation is further evidence for the Big Bang.',
        ]],
        ['Exam-style question', [
          'Explain how red-shift provides evidence for the Big Bang theory. [3 marks]',
          '✓ Light from distant galaxies is red-shifted, so they are moving away from us',
          '✓ The further away the galaxy, the greater the red-shift / the faster it is moving away',
          '✓ So the universe is expanding, suggesting it started from a single small, hot, dense point',
        ]],
        ['Common mistakes', [
          'Saying the light turns red: its wavelength increases, shifting the pattern of lines towards red.',
          'Saying galaxies are moving away from the Earth because Earth is at the centre: every galaxy sees the others moving away.',
        ]],
      ],
      figs: [['', 'red-shift', '']],
      g9: 'Two observations are needed for “expanding universe”: galaxies are moving away (red-shift), and the further ones are moving faster (bigger red-shift). One alone is not enough for full marks.',
    },
  });

  /* ============ Equations ============ */
  add('feq', {
    'Energy equations': {
      s: 'The energy equations you must learn by heart, with units and how to rearrange them.',
      p: [
        '<b>Kinetic energy:</b> Eₖ = ½mv² (J, kg, m/s).',
        '<b>Gravitational potential energy:</b> Eₚ = mgh (J, kg, N/kg, m).',
        '<b>Power (energy):</b> P = E ÷ t (W, J, s).',
        '<b>Power (work):</b> P = W ÷ t (W, J, s).',
        '<b>Efficiency (energy):</b> useful output energy transfer ÷ total input energy transfer.',
        '<b>Efficiency (power):</b> useful power output ÷ total power input.',
      ],
      more: [
        ['Rearranging', [
          'From Eₖ = ½mv²: m = 2Eₖ ÷ v²; v = √(2Eₖ ÷ m).',
          'From Eₚ = mgh: h = Eₚ ÷ (mg); m = Eₚ ÷ (gh).',
          'From P = E ÷ t: E = P × t; t = E ÷ P.',
          'From efficiency: useful = efficiency × total; total = useful ÷ efficiency.',
        ]],
        ['Linking equations', [
          'Falling object: mgh = ½mv², so v = √(2gh).',
          'Power of a lift: P = mgh ÷ t.',
          'Heating with an electric heater: P × t = mcΔθ (use the sheet for ΔE = mcΔθ).',
        ]],
        ['Exam-style question', [
          'A 0.5 kg ball is thrown upwards at 12 m/s. Calculate the maximum height it reaches, ignoring air resistance. g = 9.8 N/kg. [3 marks]',
          '✓ Eₖ = 0.5 × 0.5 × 12² = 36 J',
          '✓ 36 = 0.5 × 9.8 × h',
          '✓ h = 7.3 m',
        ]],
        ['Common mistakes', [
          'Using minutes in P = E ÷ t.',
          'Getting an efficiency greater than 1.',
        ]],
      ],
      figs: [['top', 'eq-energy', '']],
      g9: 'Learn every recall equation in words as well as symbols: some questions only give the word version, and you get a mark for writing the equation correctly before substituting.',
    },
    'Electricity equations': {
      s: 'The electricity (and density) equations you must learn by heart.',
      p: [
        '<b>Charge:</b> Q = It (C, A, s).',
        '<b>Potential difference:</b> V = IR (V, A, Ω).',
        '<b>Power (current and p.d.):</b> P = VI (W, V, A).',
        '<b>Power (current and resistance):</b> P = I²R (W, A, Ω).',
        '<b>Energy (power and time):</b> E = Pt (J, W, s).',
        '<b>Energy (charge and p.d.):</b> E = QV (J, C, V).',
        '<b>Density:</b> ρ = m ÷ V (kg/m³, kg, m³).',
      ],
      more: [
        ['Rearranging', [
          'From V = IR: I = V ÷ R; R = V ÷ I.',
          'From P = I²R: I = √(P ÷ R); R = P ÷ I².',
          'From E = QV: Q = E ÷ V; V = E ÷ Q.',
          'From ρ = m ÷ V: m = ρV; V = m ÷ ρ.',
        ]],
        ['Linking equations', [
          'P = VI and V = IR combine to give P = I²R (and P = V² ÷ R, not needed at GCSE).',
          'E = Pt and P = VI give E = VIt; with Q = It this is E = QV.',
        ]],
        ['Exam-style question', [
          'A 6 Ω resistor has a current of 2 A through it for 30 s. Calculate the energy transferred. [3 marks]',
          '✓ P = I²R = 2² × 6 = 24 W',
          '✓ E = Pt = 24 × 30',
          '✓ = 720 J',
        ]],
        ['Common mistakes', [
          'Using mA or kW without converting.',
          'Confusing V for volts with V for volume in the density equation.',
        ]],
      ],
      figs: [['top', 'eq-elec', '']],
      g9: 'If a question gives three quantities and asks for a fourth, you often need two equations in a row. Work out what you can find first, write it down with its unit, then use it.',
    },
    'Forces and motion equations': {
      s: 'The forces and motion equations you must learn by heart.',
      p: [
        '<b>Weight:</b> W = mg (N, kg, N/kg).',
        '<b>Work done:</b> W = Fs (J, N, m).',
        '<b>Spring force (Hooke’s law):</b> F = ke (N, N/m, m).',
        '<b>Moment:</b> M = Fd (N m, N, m). Separate physics.',
        '<b>Pressure:</b> p = F ÷ A (Pa, N, m²). Separate physics.',
        '<b>Distance:</b> s = vt (m, m/s, s).',
        '<b>Acceleration:</b> a = Δv ÷ t (m/s², m/s, s).',
        '<b>Newton’s second law:</b> F = ma (N, kg, m/s²).',
        '<b>(HT) Momentum:</b> p = mv (kg m/s, kg, m/s).',
      ],
      more: [
        ['Rearranging', [
          'From F = ma: a = F ÷ m; m = F ÷ a.',
          'From a = Δv ÷ t: Δv = at; t = Δv ÷ a.',
          'From F = ke: k = F ÷ e; e = F ÷ k.',
          'From p = F ÷ A: F = pA; A = F ÷ p.',
        ]],
        ['Watch the symbols', [
          'W means weight (N) in W = mg but work done (J) in W = Fs.',
          'p means pressure (Pa) in p = F ÷ A but momentum (kg m/s) in p = mv.',
          's means distance in s = vt and W = Fs.',
        ]],
        ['Exam-style question', [
          'A 1200 kg car accelerates from 10 m/s to 25 m/s in 6 s. Calculate the resultant force. [3 marks]',
          '✓ a = (25 − 10) ÷ 6 = 2.5 m/s²',
          '✓ F = ma = 1200 × 2.5',
          '✓ = 3000 N',
        ]],
        ['Common mistakes', [
          'Mixing up the two meanings of W and p.',
        ]],
      ],
      figs: [['top', 'eq-forces', '']],
      g9: 'Write units next to every number as you substitute. It catches mistakes like mixing grams and kilograms, and it makes it obvious whether W is a weight or a work done.',
    },
    'Waves and other equations': {
      s: 'The wave equation you must learn by heart, and how it links to the given wave equations.',
      p: [
        '<b>Wave speed:</b> v = fλ (m/s, Hz, m). Learn this.',
        '<b>Period:</b> T = 1 ÷ f (s, Hz). Given on the sheet.',
        '<b>Magnification:</b> image height ÷ object height (no units). Given on the sheet; separate physics.',
        '<b>Echo distance:</b> distance = speed × time ÷ 2 (from s = vt, because the wave goes there and back).',
      ],
      more: [
        ['Rearranging', [
          'From v = fλ: f = v ÷ λ; λ = v ÷ f.',
          'From T = 1 ÷ f: f = 1 ÷ T.',
        ]],
        ['Standard form', [
          'EM wave questions use very big and small numbers: c = 3 × 10⁸ m/s; light wavelengths about 5 × 10⁻⁷ m.',
          'Use the ×10ˣ (EXP) button on your calculator; do not type “× 10 ^”.',
        ]],
        ['Exam-style question', [
          'A sound wave has a frequency of 440 Hz and travels at 330 m/s. Calculate its wavelength. [2 marks]',
          '✓ λ = v ÷ f = 330 ÷ 440',
          '✓ = 0.75 m',
        ]],
        ['Common mistakes', [
          'Forgetting to convert kHz or MHz to Hz.',
        ]],
      ],
      figs: [['top', 'eq-waves', '']],
      g9: 'With v constant (e.g. all EM waves in a vacuum), f and λ are inversely proportional. Use this to answer “what happens to the wavelength if the frequency doubles?” without a calculation.',
    },
    'Equations you are given': {
      s: 'These equations are on the Physics equation sheet in the exam. You do not need to memorise them, but you must know when and how to use them.',
      p: [
        '<b>Elastic potential energy:</b> Eₑ = ½ke².',
        '<b>Change in thermal energy:</b> ΔE = mcΔθ.',
        '<b>Period:</b> T = 1 ÷ f.',
        '<b>Magnification:</b> image height ÷ object height (separate physics).',
        '<b>Thermal energy for a change of state:</b> E = mL.',
        '<b>Uniform acceleration:</b> v² − u² = 2as.',
        '<b>(HT) Force on a conductor:</b> F = BIl.',
        '<b>(HT) Transformers:</b> Vp ÷ Vs = np ÷ ns and Vp × Ip = Vs × Is (separate physics for the turns ratio).',
        '<b>Gas pressure and volume:</b> pV = constant (separate physics).',
        '<b>(HT) Pressure in a liquid:</b> p = hρg (separate physics).',
        '<b>(HT) Force and momentum:</b> F = mΔv ÷ Δt (separate physics).',
      ],
      more: [
        ['How to use the sheet', [
          'Know which equations are given and which you must recall. Recall equations are never on the sheet.',
          'Know what each symbol means and its unit: the sheet does not tell you units.',
          'Given equations still need rearranging and unit conversion, so practise them as much as the recall ones.',
          'AQA prints a new sheet for each exam series; check the current version on the AQA website.',
        ]],
        ['Exam-style question', [
          'A spring with a spring constant of 40 N/m is stretched by 15 cm. Calculate the elastic potential energy stored. [2 marks]',
          '✓ Eₑ = ½ × 40 × 0.15²',
          '✓ = 0.45 J',
        ]],
        ['Common mistakes', [
          'Not knowing the units of given equations, e.g. specific latent heat (J/kg) or flux density (T).',
          'Using ΔE = mcΔθ during a change of state (use E = mL).',
        ]],
      ],
      figs: [['top', 'eq-given', '']],
      g9: 'Recognising which equation a question needs is the real skill. Look at the quantities given and asked for (with their units), then find the one equation that links them.',
    },
  });

  /* ============ Required practicals ============ */
  add('frp', {
    'Specific heat capacity practical': {
      s: 'Measure the specific heat capacity of a metal block by heating it and recording the energy supplied and temperature rise.',
      p: [
        '<b>Aim:</b> find the specific heat capacity (c) of a material.',
        '<b>Equipment:</b> 1 kg metal block with two holes, immersion heater, thermometer, joulemeter (or ammeter, voltmeter and stopwatch), insulation, balance.',
        '<b>Method:</b> measure the mass; insert heater and thermometer; insulate; record the starting temperature; heat for about 10 minutes; record the energy supplied and the final temperature.',
        '<b>Energy supplied:</b> read from the joulemeter, or calculate E = VIt (or E = Pt).',
        '<b>Calculation:</b> c = ΔE ÷ (m × Δθ).',
        '<b>Insulation:</b> reduces energy lost to the surroundings.',
        '<b>Why the value is too high:</b> some energy heats the surroundings rather than the block, so ΔE is bigger than the energy that actually heated it.',
      ],
      more: [
        ['Graph method', [
          'Record the temperature and energy every minute. Plot temperature (y) against energy supplied (x).',
          'The gradient = Δθ ÷ ΔE = 1 ÷ (mc). So c = 1 ÷ (m × gradient).',
          'The start of the graph may be curved because the heater takes time to warm up: use the straight section.',
        ]],
        ['Improving the results', [
          'Put a drop of water or oil in the thermometer hole for good thermal contact.',
          'Use more insulation and a lid.',
          'Use a digital thermometer for higher resolution.',
        ]],
        ['Exam-style question', [
          'Suggest why the value of c found in this experiment is higher than the accepted value. [2 marks]',
          '✓ Energy is lost to the surroundings (the block is not perfectly insulated)',
          '✓ So more energy is supplied than goes into heating the block / the temperature rise is smaller than expected',
        ]],
        ['Common mistakes', [
          'Saying “to make it a fair test” without saying what is controlled.',
        ]],
      ],
      figs: [['', 'shc-setup', '']],
      g9: 'The keeping-in-thermal-contact detail (water in the hole) and the direction of the error (c too high) are the two points that separate top answers in this practical.',
    },
    'Thermal insulation': {
      s: 'Compare how well different materials (or thicknesses) insulate a beaker of hot water by measuring how fast it cools (separate physics).',
      p: [
        '<b>Aim:</b> investigate the effectiveness of different materials as thermal insulators, or the effect of thickness.',
        '<b>Method:</b> put hot water in a small beaker inside a larger one, packed with the insulator, with a lid; record the temperature every 3 minutes for about 20 minutes.',
        '<b>Independent variable:</b> type (or thickness) of insulating material.',
        '<b>Dependent variable:</b> temperature drop over a fixed time.',
        '<b>Control variables:</b> starting temperature, volume of water, size of beakers, lid, time.',
        '<b>Result:</b> the best insulator has the smallest temperature drop (flattest cooling curve).',
      ],
      more: [
        ['Analysing results', [
          'Plot a cooling curve (temperature against time) for each material on the same axes.',
          'Compare the temperature drop over the same time, e.g. the first 15 minutes.',
          'For thickness: more layers give a smaller temperature drop.',
        ]],
        ['Safety', [
          'Hot water can scald: use a kettle carefully, stand while pouring, and keep beakers away from the edge of the bench.',
        ]],
        ['Exam-style question', [
          'Explain why the starting temperature of the water must be the same for each material. [2 marks]',
          '✓ The rate of cooling depends on the temperature difference with the surroundings',
          '✓ So a hotter start would cool faster, making the comparison unfair',
        ]],
        ['Common mistakes', [
          'Comparing final temperatures when the starting temperatures differ.',
        ]],
      ],
      figs: [['', 'insulation-setup', '']],
      g9: 'Hotter objects cool faster, so the starting temperature is the most important control variable. Explaining why it matters, not just naming it, earns the extra mark.',
    },
    'Resistance': {
      s: 'Investigate how the length of a wire affects its resistance, and the resistance of resistors in series and parallel.',
      p: [
        '<b>Aim:</b> investigate factors that affect resistance: the length of a wire, and combinations of resistors.',
        '<b>Circuit:</b> wire on a metre ruler, ammeter in series, voltmeter across the measured length, crocodile clips to change the length.',
        '<b>Method:</b> measure V and I for lengths such as 10, 20 … 100 cm; R = V ÷ I.',
        '<b>Result:</b> resistance is directly proportional to length (a straight line through the origin).',
        '<b>Low current:</b> keep the current low and switch off between readings to stop the wire heating up, which would increase its resistance.',
        '<b>Series and parallel:</b> measure the total resistance of resistors in series (adds up) and in parallel (less than the smallest).',
      ],
      more: [
        ['Errors to discuss', [
          'If the graph does not go through the origin, there is a systematic (zero) error, e.g. the clips are not exactly at 0 cm or the leads have some resistance.',
          'It is hard to place the clips exactly; use a ruler with a clear scale.',
        ]],
        ['Exam-style question', [
          'Explain why the student switched off the circuit between readings. [2 marks]',
          '✓ To stop the wire getting hot',
          '✓ Because a higher temperature would increase the resistance of the wire',
        ]],
        ['Common mistakes', [
          'Putting the voltmeter across the whole circuit instead of the measured length.',
        ]],
      ],
      figs: [['', 'wire-length', '']],
      g9: 'A straight line that misses the origin shows a systematic error; scatter around the line shows random error. Naming which is which is a reliable evaluation mark.',
    },
    'I–V characteristics practical': {
      s: 'Plot current against potential difference for a resistor, a filament lamp and a diode.',
      p: [
        '<b>Aim:</b> find the I–V characteristics of a fixed resistor, a filament lamp and a diode.',
        '<b>Circuit:</b> supply, variable resistor, ammeter and component in series; voltmeter in parallel across the component.',
        '<b>Method:</b> adjust the variable resistor to change the p.d.; record V and I each time.',
        '<b>Negative values:</b> reverse the supply connections and repeat.',
        '<b>Graph:</b> plot current (y-axis) against potential difference (x-axis).',
        '<b>Diode:</b> use a protective resistor in series so the current does not get too large.',
      ],
      more: [
        ['What you should see', [
          'Resistor: straight line through the origin.',
          'Filament lamp: S-shaped curve, flattening at higher p.d. as the filament heats up.',
          'Diode: almost no current in reverse; current rises steeply after about 0.6 V forwards.',
        ]],
        ['Exam-style question', [
          'Describe how to use this circuit to get a set of results for a filament lamp. [4 marks]',
          '✓ Adjust the variable resistor to set a p.d.',
          '✓ Record the current and p.d.',
          '✓ Repeat for a range of p.d. values',
          '✓ Reverse the supply and repeat to get negative values',
        ]],
        ['Common mistakes', [
          'Forgetting to reverse the supply for negative values.',
        ]],
      ],
      figs: [['', 'resistance-circuit', ''], ['What you should see', 'iv-graphs', '']],
      g9: 'For a 6-mark method, name the equipment, give the circuit arrangement, describe changing the independent variable, measuring the dependent one, repeating, and how results are processed.',
    },
    'Density practical': {
      s: 'Find the density of regular solids, irregular solids and liquids by measuring mass and volume.',
      p: [
        '<b>Aim:</b> determine the densities of regular and irregular solids and liquids.',
        '<b>Regular solid:</b> measure length, width and height with a ruler (or vernier callipers); volume = l × w × h; mass on a balance.',
        '<b>Irregular solid:</b> volume by displacement in a eureka can (collect the water in a measuring cylinder) or a measuring cylinder (rise in level).',
        '<b>Liquid:</b> put a measuring cylinder on a balance, zero it, add a known volume of liquid, read the mass.',
        '<b>Calculation:</b> ρ = m ÷ V.',
        '<b>Accuracy:</b> read the meniscus at eye level; use a measuring cylinder with a small scale division.',
      ],
      more: [
        ['Sources of error', [
          'Water left in the spout of the eureka can, or splashing, gives a wrong volume.',
          'Wait until the eureka can stops dripping before starting; fill it to just overflowing first.',
          'Small objects give small volumes, so the percentage uncertainty is large: use a narrower measuring cylinder.',
        ]],
        ['Exam-style question', [
          'Describe how to find the volume of an irregular stone. [3 marks]',
          '✓ Fill a eureka can with water up to the spout',
          '✓ Lower the stone in carefully on a thread',
          '✓ Collect the displaced water in a measuring cylinder; this volume equals the stone’s volume',
        ]],
        ['Common mistakes', [
          'Reading the top of the meniscus.',
        ]],
      ],
      figs: [['', 'eureka', '']],
      g9: 'Volume is usually the biggest source of uncertainty, not mass (balances are very precise). Suggest ways to reduce volume error to show real evaluation skill.',
    },
    'Force and extension': {
      s: 'Investigate how the extension of a spring depends on the force applied.',
      p: [
        '<b>Aim:</b> investigate the relationship between force and extension for a spring.',
        '<b>Method:</b> clamp a spring next to a vertical metre ruler; record the original length; add 100 g (≈1 N) masses one at a time; record the new length each time.',
        '<b>Extension:</b> new length − original length.',
        '<b>Graph:</b> force (y) against extension (x); straight line through the origin up to the limit of proportionality.',
        '<b>Spring constant:</b> the gradient of the straight section of the force–extension graph.',
        '<b>Accuracy:</b> use a pointer attached to the bottom of the spring and read the ruler at eye level (avoid parallax).',
        '<b>Safety:</b> wear eye protection in case the spring snaps; keep feet clear of falling masses.',
      ],
      more: [
        ['Analysing the results', [
          'Where the graph curves is the limit of proportionality.',
          'Remove the masses at the end: if the spring does not return to its original length, it was inelastically deformed.',
          'Area under the straight section = elastic potential energy stored.',
        ]],
        ['Exam-style question', [
          'Explain why the student used a pointer and read the ruler at eye level. [2 marks]',
          '✓ To avoid parallax error',
          '✓ So the length readings are more accurate',
        ]],
        ['Common mistakes', [
          'Plotting length instead of extension.',
        ]],
      ],
      figs: [['', 'spring-setup', ''], ['Analysing the results', 'force-extension', '']],
      g9: 'If extension is on the y-axis, the gradient is 1/k. Always check the axes before finding k from a graph, and convert extension to metres.',
    },
    'Acceleration': {
      s: 'Investigate how force and mass affect acceleration using a trolley, a pulley and light gates.',
      p: [
        '<b>Aim:</b> investigate the effect of varying force on acceleration (constant mass), and of varying mass (constant force).',
        '<b>Equipment:</b> trolley, bench, pulley, string, hanging masses, light gates (or ticker timer or video), metre ruler.',
        '<b>Force:</b> the weight of the hanging masses pulls the trolley.',
        '<b>Varying force:</b> move masses from the trolley to the hanger, so the total mass being accelerated stays constant.',
        '<b>Varying mass:</b> add masses to the trolley, keeping the hanging mass the same.',
        '<b>Acceleration:</b> from two light gate speeds and the time between them, a = (v − u) ÷ t.',
        '<b>Results:</b> acceleration ∝ force (constant mass); acceleration ∝ 1 ÷ mass (constant force).',
      ],
      more: [
        ['Improving the results', [
          'Tilt the bench slightly so the trolley just keeps moving at constant speed when pushed: this compensates for friction.',
          'Light gates give more accurate timings than a stopwatch (no reaction time).',
          'Repeat each reading and calculate a mean.',
        ]],
        ['Exam-style question', [
          'Explain why the student moved masses from the trolley to the hanger rather than adding new masses. [2 marks]',
          '✓ The total mass of the system (trolley + hanging masses) stays the same',
          '✓ So only the force changes; mass is a control variable',
        ]],
        ['Common mistakes', [
          'Forgetting that the hanging masses are also being accelerated.',
        ]],
      ],
      figs: [['', 'trolley-setup', '']],
      g9: 'The system being accelerated is the trolley plus the hanging masses. That is why masses are moved, not added, and why using F = ma with only the trolley’s mass gives the wrong answer.',
    },
    'Waves': {
      s: 'Measure the frequency, wavelength and speed of waves in a ripple tank and on a stretched string.',
      p: [
        '<b>Aim:</b> make observations to identify suitable equipment to measure frequency, wavelength and speed of waves in a ripple tank and in a solid.',
        '<b>Ripple tank wavelength:</b> use the shadows from a lamp above; measure across several waves and divide.',
        '<b>Ripple tank frequency:</b> count the waves passing a point in 10 s and divide by 10.',
        '<b>String:</b> a vibration generator and a string over a pulley with masses; adjust the frequency to get a clear standing wave.',
        '<b>String wavelength:</b> measure across several half-wavelengths (loops) with a metre ruler; one loop is half a wavelength.',
        '<b>Calculation:</b> v = fλ.',
      ],
      more: [
        ['Making it accurate', [
          'Measuring across many waves reduces the uncertainty in the wavelength.',
          'A strobe light can “freeze” the waves so they are easier to measure.',
          'Take a photo of the shadows with a ruler in shot.',
          'For the string, the frequency is read from the signal generator.',
        ]],
        ['Exam-style question', [
          'A student measures 5 waves over 0.12 m in a ripple tank. The frequency is 8 Hz. Calculate the wave speed. [3 marks]',
          '✓ λ = 0.12 ÷ 5 = 0.024 m',
          '✓ v = fλ = 8 × 0.024',
          '✓ = 0.19 m/s',
        ]],
        ['Common mistakes', [
          'Taking one loop on a string as a whole wavelength.',
        ]],
      ],
      figs: [['', 'ripple-tank', '']],
      g9: 'Choosing to measure across many wavelengths is about reducing uncertainty, not about “fairness”. Use the word “uncertainty” or “percentage error” in evaluation answers.',
    },
    'Light': {
      s: 'Investigate reflection and refraction of light with a ray box, a mirror and blocks of different materials (separate physics).',
      p: [
        '<b>Aim:</b> investigate the reflection of light by different surfaces and the refraction of light by different substances.',
        '<b>Method:</b> place the block on paper and draw round it; shine a ray from a ray box at an angle; mark the ray with crosses; join them up.',
        '<b>Normal:</b> draw a line at 90° to the surface where the ray enters.',
        '<b>Measure:</b> the angle of incidence and the angle of refraction (or reflection), from the normal, with a protractor.',
        '<b>Repeat:</b> for a range of angles of incidence and for different materials (glass, Perspex, water in a container).',
        '<b>Dark room:</b> makes the ray easier to see; use a narrow slit for a thin ray.',
        '<b>Safety:</b> the ray box lamp gets hot; do not touch it.',
      ],
      more: [
        ['What you should find', [
          'Reflection: angle of incidence = angle of reflection.',
          'Refraction into the block: the ray bends towards the normal; out of the block it bends away.',
          'Different materials refract light by different amounts (glass and Perspex bend it more than water).',
        ]],
        ['Exam-style question', [
          'Suggest one way to improve the accuracy of the angles measured. [1 mark]',
          '✓ Use a narrower ray / work in a darker room / mark the ray with crosses further apart',
        ]],
        ['Common mistakes', [
          'Measuring angles from the surface of the block.',
        ]],
      ],
      figs: [['', 'glass-block', '']],
      g9: 'Marking crosses far apart along each ray reduces the error in drawing the ray’s direction. Small, specific improvements like this score better than “repeat it”.',
    },
    'Radiation and absorption': {
      s: 'Investigate how the type of surface affects the amount of infrared radiation it emits, using a Leslie cube.',
      p: [
        '<b>Aim:</b> investigate how the amount of infrared radiation absorbed or radiated by a surface depends on the nature of that surface.',
        '<b>Leslie cube:</b> a hollow metal cube with four different faces (matt black, shiny black, matt white, shiny silver).',
        '<b>Method:</b> fill with hot water; use an infrared detector (or thermometer) at the same distance from each face; record the readings.',
        '<b>Result:</b> matt black emits the most infrared radiation; shiny silver emits the least.',
        '<b>Control variables:</b> same distance from each face, same water temperature (take readings quickly), same detector.',
        '<b>Absorption version:</b> place two sheets (matt black and shiny) near a heater with wax holding a pin on the back; the pin on the black sheet falls first.',
      ],
      more: [
        ['Why these results', [
          'Good absorbers are good emitters.',
          'Matt black surfaces absorb (and emit) the most; light shiny surfaces reflect most radiation.',
        ]],
        ['Exam-style question', [
          'Give two variables that must be controlled in the Leslie cube investigation. [2 marks]',
          '✓ Distance between the detector and each face',
          '✓ Temperature of the water / same detector / same time of measurement',
        ]],
        ['Common mistakes', [
          'Saying shiny surfaces emit most because they look bright.',
        ]],
      ],
      figs: [['', 'leslie-cube', '']],
      g9: 'The water cools during the experiment, so readings must be taken quickly (or the cube refilled). Spotting this hidden variable shows you understand what makes the comparison valid.',
    },
  });

  /* ============ Exam skills ============ */
  add('fsk', {
    'Command words': {
      s: 'The command word tells you exactly what the examiner wants. Answering the wrong command is the easiest way to lose marks.',
      p: [
        '<b>State / Give / Name:</b> a short answer, no explanation needed.',
        '<b>Describe:</b> say what happens or what something is like; recall facts or describe a pattern in data.',
        '<b>Explain:</b> give reasons using physics ideas: “because…”, “so…”.',
        '<b>Calculate:</b> use numbers to find an answer; show working and give units.',
        '<b>Determine:</b> use the data or graph given to find an answer (may need a calculation).',
        '<b>Estimate:</b> use sensible approximate values to get an approximate answer.',
        '<b>Compare:</b> give similarities and differences, mentioning both things in each point.',
        '<b>Evaluate:</b> give points for and against, then a judgement backed by evidence.',
        '<b>Suggest:</b> apply your knowledge to an unfamiliar situation; there may be several acceptable answers.',
        '<b>Show that:</b> the answer is given; you must show every step that leads to it.',
      ],
      more: [
        ['Describe vs explain', [
          'Describe: “The temperature rises, then stays constant at 100 °C.”',
          'Explain: “The temperature stays constant because energy is being used to break the bonds between particles, not to increase their kinetic energy.”',
        ]],
        ['Show that questions', [
          'Write every step, and give your final answer to one more significant figure than the value given.',
          'If you cannot do a “show that”, use the given value in the next part anyway.',
        ]],
        ['Exam-style question', [
          'Compare alpha and gamma radiation. [3 marks]',
          '✓ Alpha is a particle (helium nucleus); gamma is an electromagnetic wave',
          '✓ Alpha is strongly ionising; gamma is weakly ionising',
          '✓ Alpha is stopped by paper; gamma is only reduced by thick lead or concrete',
        ]],
        ['Common mistakes', [
          'Describing when asked to explain.',
          'In “compare” questions, only writing about one of the two things.',
        ]],
      ],
      g9: 'Underline the command word and the number of marks. A 3-mark “explain” needs three linked steps; a 1-mark “state” needs one fact. Matching the length of your answer to the marks saves time.',
    },
    'Calculations': {
      s: 'About a third of the marks are maths. Clear, step-by-step working earns marks even if the final answer is wrong.',
      p: [
        '<b>Step 1:</b> write the equation (in symbols or words).',
        '<b>Step 2:</b> convert units first (kJ → J, g → kg, cm → m, minutes → s).',
        '<b>Step 3:</b> substitute the values.',
        '<b>Step 4:</b> rearrange and calculate.',
        '<b>Step 5:</b> give the answer with units and sensible significant figures (usually the same as the data).',
        '<b>Prefixes:</b> nano (n) 10⁻⁹, micro (µ) 10⁻⁶, milli (m) 10⁻³, kilo (k) 10³, mega (M) 10⁶, giga (G) 10⁹.',
        '<b>Standard form:</b> a number between 1 and 10 × a power of 10, e.g. 3 × 10⁸ m/s.',
      ],
      more: [
        ['Common conversions', [
          '1 kW = 1000 W; 1 MJ = 1 000 000 J; 1 hour = 3600 s; 1 g = 0.001 kg.',
          '1 cm = 0.01 m; 1 cm² = 0.0001 m²; 1 cm³ = 0.000 001 m³.',
          '1 km/h = 1 ÷ 3.6 m/s.',
        ]],
        ['Prefix table', []],
        ['Significant figures', [
          'Give answers to the same number of significant figures as the least precise data, usually 2 or 3.',
          'Do not round in the middle of a calculation; keep the full number in your calculator.',
        ]],
        ['Exam-style question', [
          'A 2.5 kW kettle runs for 3 minutes. Calculate the energy transferred in kJ. [3 marks]',
          '✓ E = Pt = 2500 × 180',
          '✓ = 450 000 J',
          '✓ = 450 kJ',
        ]],
        ['Common mistakes', [
          'Rounding too early.',
          'Leaving out units, or giving the wrong unit (e.g. J for power).',
        ]],
      ],
      figs: [['', 'calc-steps', ''], ['Prefix table', 'prefixes', '']],
      g9: 'Most lost calculation marks are unit errors, not maths errors. Convert everything to base SI units (m, kg, s, A, J) before substituting, every time.',
    },
    'Six-mark answers': {
      s: 'Six-mark questions are marked by level. They need a logical sequence of linked, correct physics points.',
      p: [
        '<b>Levels:</b> marks are given for the overall quality: level 3 (5–6 marks) needs a detailed, coherent, logically ordered answer.',
        '<b>Plan:</b> jot down the key points in order before you write.',
        '<b>Methods:</b> equipment, steps in order, what to measure and how, how to control variables, repeats, how to process the results.',
        '<b>Explanations:</b> link each step with “so” or “because”, building a chain from cause to effect.',
        '<b>Key terms:</b> use correct physics words, e.g. resultant force, energy store, potential difference, rate.',
        '<b>Evaluations:</b> give points on both sides and finish with a justified conclusion.',
      ],
      more: [
        ['Example plan: terminal velocity', [
          '1. Weight > air resistance, so resultant force down, so the skydiver accelerates.',
          '2. As speed increases, air resistance increases.',
          '3. Resultant force decreases, so acceleration decreases.',
          '4. Air resistance = weight; resultant force zero; terminal velocity.',
          '5. Parachute opens: air resistance > weight, so the skydiver decelerates.',
          '6. Air resistance falls until it equals weight: a new, lower terminal velocity.',
        ]],
        ['Exam-style question', [
          'Describe a method to investigate how the length of a wire affects its resistance. [6 marks]',
          '✓ Connect the wire in series with an ammeter and a power supply; voltmeter across the measured length',
          '✓ Attach crocodile clips at 0 cm and at a set length on a metre ruler',
          '✓ Record the p.d. and current; calculate R = V ÷ I',
          '✓ Repeat for a range of lengths (e.g. 10 cm to 100 cm in 10 cm steps)',
          '✓ Keep the current low / switch off between readings so the wire does not heat up',
          '✓ Repeat readings and calculate a mean; plot a graph of R against length',
        ]],
        ['Common mistakes', [
          'Writing a list of unlinked facts.',
          'Spending the whole answer on one point.',
        ]],
      ],
      g9: 'Examiners reward logical order. Number your points mentally before writing, and make each sentence follow from the last. A short, ordered answer beats a long, jumbled one.',
    },
    'Graphs': {
      s: 'Graph skills are tested on both papers: plotting, lines of best fit, gradients, intercepts and areas.',
      p: [
        '<b>Axes:</b> the independent variable on the x-axis; the dependent variable on the y-axis. Label both with quantity and unit, e.g. “Time in s”.',
        '<b>Scale:</b> use at least half the grid with an even scale (e.g. 1, 2, 5 or 10 per square).',
        '<b>Plotting:</b> plot points accurately with small crosses.',
        '<b>Line of best fit:</b> a smooth line or curve with roughly equal numbers of points either side; ignore anomalies.',
        '<b>Gradient:</b> change in y ÷ change in x, using a large triangle.',
        '<b>Directly proportional:</b> a straight line through the origin.',
        '<b>(HT) Tangent:</b> a straight line touching a curve at one point; its gradient gives the rate at that instant.',
        '<b>(HT) Area under a graph:</b> e.g. area under a velocity–time graph = distance travelled.',
      ],
      more: [
        ['What gradients and areas mean', [
          'Distance–time: gradient = speed.',
          'Velocity–time: gradient = acceleration; area = distance.',
          'Force–extension: gradient = spring constant; area = energy stored.',
          'Temperature–energy (heating a block): gradient = 1 ÷ (mc).',
        ]],
        ['Graph skills table', []],
        ['Exam-style question', [
          'A force–extension graph is a straight line through (0, 0) and (0.05 m, 2.0 N). Calculate the spring constant. [2 marks]',
          '✓ Gradient = 2.0 ÷ 0.05',
          '✓ k = 40 N/m',
        ]],
        ['Common mistakes', [
          'Joining points dot to dot instead of drawing a line of best fit.',
          'Using a tiny triangle for the gradient.',
        ]],
      ],
      figs: [['Graph skills table', 'graph-skills', '']],
      g9: 'Before reading any graph, say what its gradient and area represent. That one habit unlocks most graph questions in physics, especially at Higher tier.',
    },
  });
})();
