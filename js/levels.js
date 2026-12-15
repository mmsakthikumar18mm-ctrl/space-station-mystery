/**
 * levels.js
 * Stores Space Station room layouts, interactive objects, clues, and Level 1 / Level 2 data.
 */

const LEVEL_DATA = {
  1: {
    levelNumber: 1,
    title: "Control Room",
    totalClues: 3,
    objective: "Inspect NAV TERM, POWER LOG, and ELEC PANEL (press E) to find 3 clues.",
    readyObjective: "All 3 clues found! Inspect MAIN CORE (press E) to confirm the malfunction.",
    completionTitle: "LEVEL 1 COMPLETED!",
    completionSummary: "Malfunction Identified: Burned Relay Fuse #4 in ELEC PANEL.",
    startTimeSeconds: 120,
    playerStart: { x: 384, y: 240 },
    obstacles: [
      // Outer station walls (800x500 canvas)
      { x: 0, y: 0, width: 800, height: 52, type: "wall", label: "" },
      { x: 0, y: 468, width: 800, height: 32, type: "wall", label: "" },
      { x: 0, y: 0, width: 32, height: 500, type: "wall", label: "" },
      { x: 768, y: 0, width: 32, height: 500, type: "wall", label: "" },

      // Interactive terminals, panels, and room obstacles
      {
        id: "nav_term",
        x: 110,
        y: 110,
        width: 130,
        height: 52,
        type: "terminal",
        label: "NAV TERM",
        interactable: true,
        isClue: true,
        clueText: "NAV TERM: Navigation sensors are intact, but power spiked from the electrical grid.",
        repeatText: "NAV TERM [Logged]: Power surge came from the electrical grid."
      },
      {
        id: "power_log",
        x: 560,
        y: 110,
        width: 130,
        height: 52,
        type: "terminal",
        label: "POWER LOG",
        interactable: true,
        isClue: true,
        clueText: "POWER LOG: Voltage overload detected at 03:14. Check ELEC PANEL for damaged parts.",
        repeatText: "POWER LOG [Logged]: Voltage overload points directly to ELEC PANEL."
      },
      {
        id: "main_core",
        x: 330,
        y: 165,
        width: 140,
        height: 54,
        type: "console",
        label: "MAIN CORE",
        interactable: true,
        isFinalObjective: true,
        lockedText: "MAIN CORE: Diagnostics locked. Gather all 3 clues from NAV TERM, POWER LOG, and ELEC PANEL first."
      },
      {
        id: "elec_panel",
        x: 120,
        y: 345,
        width: 110,
        height: 50,
        type: "panel",
        label: "ELEC PANEL",
        interactable: true,
        isClue: true,
        clueText: "ELEC PANEL: Relay Fuse #4 is melted! Go to MAIN CORE and press E to confirm the malfunction.",
        repeatText: "ELEC PANEL [Logged]: Relay Fuse #4 is melted. Report to MAIN CORE."
      },
      {
        id: "supply_crate",
        x: 570,
        y: 345,
        width: 110,
        height: 50,
        type: "crate",
        label: "SUPPLY",
        interactable: true,
        isClue: false,
        infoText: "SUPPLY CRATE: Spare EVA tools and coolant packs. No malfunction here."
      }
    ]
  },

  2: {
    levelNumber: 2,
    title: "Reactor Corridor",
    totalClues: 3,
    objective: "Inspect SENSOR A, RELAY B, COOLANT and flip all 3 Power Switches (SW-1..3) ON.",
    readyObjective: "All clues & switches restored! Inspect REACTOR (press E) to stabilize Level 2.",
    completionTitle: "LEVEL 2 COMPLETED!",
    completionSummary: "System Failure Resolved: Coolant Valve & Relay B stabilized.",
    startTimeSeconds: 120,
    playerStart: { x: 384, y: 380 },
    obstacles: [
      // Outer station walls
      { x: 0, y: 0, width: 800, height: 52, type: "wall", label: "" },
      { x: 0, y: 468, width: 800, height: 32, type: "wall", label: "" },
      { x: 0, y: 0, width: 32, height: 500, type: "wall", label: "" },
      { x: 768, y: 0, width: 32, height: 500, type: "wall", label: "" },

      // Corridor bulkhead dividers
      { x: 250, y: 245, width: 70, height: 24, type: "wall", label: "" },
      { x: 480, y: 245, width: 70, height: 24, type: "wall", label: "" },

      // Interactive Level 2 equipment
      {
        id: "sensor_a",
        x: 90,
        y: 100,
        width: 130,
        height: 52,
        type: "terminal",
        label: "SENSOR A",
        interactable: true,
        isClue: true,
        clueText: "SENSOR A: Reactor heat rising! Secondary coolant flow dropped to 15%.",
        repeatText: "SENSOR A [Logged]: Coolant flow dropped to 15%."
      },
      {
        id: "relay_b",
        x: 580,
        y: 100,
        width: 130,
        height: 52,
        type: "panel",
        label: "RELAY B",
        interactable: true,
        isClue: true,
        clueText: "RELAY B: Backup power breaker tripped during the Sector 04 surge.",
        repeatText: "RELAY B [Logged]: Backup power breaker tripped."
      },
      {
        id: "coolant_unit",
        x: 90,
        y: 345,
        width: 125,
        height: 52,
        type: "panel",
        label: "COOLANT",
        interactable: true,
        isClue: true,
        clueText: "COOLANT: Intake valve #2 was jammed shut. Valve cleared! Inspect REACTOR now.",
        repeatText: "COOLANT [Logged]: Intake valve #2 cleared. Report to REACTOR."
      },
      {
        id: "reactor_core",
        x: 325,
        y: 145,
        width: 150,
        height: 58,
        type: "console",
        label: "REACTOR",
        interactable: true,
        isFinalObjective: true,
        lockedText: "REACTOR: Emergency lockdown active. Gather all 3 clues (SENSOR A, RELAY B, COOLANT) first."
      },
      {
        id: "cell_bay",
        x: 585,
        y: 345,
        width: 120,
        height: 52,
        type: "crate",
        label: "CELL BAY",
        interactable: true,
        isClue: false,
        infoText: "CELL BAY: Auxiliary battery cells are standby-charged."
      },
      {
        id: "switch_1",
        x: 255,
        y: 100,
        width: 52,
        height: 34,
        type: "switch",
        label: "SW-1",
        interactable: true,
        isSwitch: true,
        switchText: "SW-1: North-West power bus restored."
      },
      {
        id: "switch_2",
        x: 493,
        y: 100,
        width: 52,
        height: 34,
        type: "switch",
        label: "SW-2",
        interactable: true,
        isSwitch: true,
        switchText: "SW-2: North-East power bus restored."
      },
      {
        id: "switch_3",
        x: 374,
        y: 290,
        width: 52,
        height: 34,
        type: "switch",
        label: "SW-3",
        interactable: true,
        isSwitch: true,
        switchText: "SW-3: Central corridor relay restored."
      }
    ]
  },

  3: {
    levelNumber: 3,
    title: "Life Support Bay",
    totalClues: 3,
    usesOxygen: true,
    oxygenDrainRate: 4.5,
    objective: "Repair 3 leaking valves (VALVE 1-3) with E. Use O2 TANK stations to refill Oxygen!",
    readyObjective: "All 3 leaks sealed! Inspect LIFE CORE (press E) to stabilize Life Support.",
    completionTitle: "LEVEL 3 COMPLETED!",
    completionSummary: "Life Support Stabilized: All 3 oxygen leaks sealed.",
    startTimeSeconds: 110,
    playerStart: { x: 384, y: 390 },
    obstacles: [
      // Outer station walls
      { x: 0, y: 0, width: 800, height: 52, type: "wall", label: "" },
      { x: 0, y: 468, width: 800, height: 32, type: "wall", label: "" },
      { x: 0, y: 0, width: 32, height: 500, type: "wall", label: "" },
      { x: 768, y: 0, width: 32, height: 500, type: "wall", label: "" },

      // Life Support Bay conduit bulkheads
      { x: 180, y: 195, width: 120, height: 24, type: "wall", label: "" },
      { x: 500, y: 195, width: 120, height: 24, type: "wall", label: "" },

      // 3 Leaking Pipes / Valves
      {
        id: "leak_1",
        x: 80,
        y: 95,
        width: 90,
        height: 46,
        type: "leak",
        label: "VALVE 1",
        interactable: true,
        isClue: true,
        clueText: "VALVE 1: North-West oxygen pipe sealed! Pressure stabilizing.",
        repeatText: "VALVE 1 [Sealed]: Pipe integrity at 100%."
      },
      {
        id: "leak_2",
        x: 630,
        y: 95,
        width: 90,
        height: 46,
        type: "leak",
        label: "VALVE 2",
        interactable: true,
        isClue: true,
        clueText: "VALVE 2: North-East manifold leak repaired!",
        repeatText: "VALVE 2 [Sealed]: Manifold holding steady."
      },
      {
        id: "leak_3",
        x: 80,
        y: 360,
        width: 90,
        height: 46,
        type: "leak",
        label: "VALVE 3",
        interactable: true,
        isClue: true,
        clueText: "VALVE 3: South-West intake valve tightened and sealed!",
        repeatText: "VALVE 3 [Sealed]: Intake valve secure."
      },

      // O2 Refill Stations
      {
        id: "o2_north",
        x: 360,
        y: 80,
        width: 80,
        height: 42,
        type: "o2_station",
        label: "O2 TANK",
        interactable: true,
        isO2Station: true
      },
      {
        id: "o2_south",
        x: 630,
        y: 360,
        width: 90,
        height: 46,
        type: "o2_station",
        label: "O2 TANK",
        interactable: true,
        isO2Station: true
      },

      // Final Objective
      {
        id: "life_core",
        x: 330,
        y: 245,
        width: 140,
        height: 54,
        type: "console",
        label: "LIFE CORE",
        interactable: true,
        isFinalObjective: true,
        lockedText: "LIFE CORE: Locked. Seal all 3 leaking valves (VALVE 1, VALVE 2, VALVE 3) first."
      }
    ]
  },

  4: {
    levelNumber: 4,
    title: "Security Lockdown",
    totalClues: 2,
    objective: "Find RED CARD & BLUE CARD (press E) to unlock security doors, avoid lasers, and reach SECURITY TERM.",
    readyObjective: "All keycards acquired! Access SECURITY TERM inside the central vault (press E).",
    completionTitle: "LEVEL 4 COMPLETED!",
    completionSummary: "Security Lockdown Lifted: Central vault overridden.",
    startTimeSeconds: 105,
    playerStart: { x: 384, y: 400 },
    lasers: [
      { x: 204, y: 320, width: 150, height: 10, period: 3.0, activeDuration: 1.5, phase: 0 },
      { x: 540, y: 240, width: 180, height: 10, period: 3.0, activeDuration: 1.5, phase: 1.5 }
    ],
    obstacles: [
      // Outer station walls
      { x: 0, y: 0, width: 800, height: 52, type: "wall", label: "" },
      { x: 0, y: 468, width: 800, height: 32, type: "wall", label: "" },
      { x: 0, y: 0, width: 32, height: 500, type: "wall", label: "" },
      { x: 768, y: 0, width: 32, height: 500, type: "wall", label: "" },

      // Central Security Vault walls
      { x: 260, y: 52, width: 24, height: 150, type: "wall", label: "" },
      { x: 516, y: 52, width: 24, height: 150, type: "wall", label: "" },
      { x: 260, y: 202, width: 95, height: 24, type: "wall", label: "" },
      { x: 445, y: 202, width: 95, height: 24, type: "wall", label: "" },

      // West wing divider wall
      { x: 180, y: 270, width: 24, height: 198, type: "wall", label: "" },

      // Locked Security Doors
      {
        id: "red_door",
        x: 32,
        y: 270,
        width: 148,
        height: 24,
        type: "door",
        doorColor: "red",
        label: "RED DOOR",
        isDoor: true,
        interactable: false
      },
      {
        id: "blue_door",
        x: 355,
        y: 202,
        width: 90,
        height: 24,
        type: "door",
        doorColor: "blue",
        label: "BLUE DOOR",
        isDoor: true,
        interactable: false
      },

      // Keycards
      {
        id: "red_keycard",
        x: 640,
        y: 375,
        width: 56,
        height: 36,
        type: "keycard",
        keycardColor: "red",
        label: "RED CARD",
        interactable: true,
        isClue: true,
        isKeycard: true,
        clueText: "RED KEYCARD acquired! The Red Security Door in the West wing is now unlocked.",
        repeatText: "RED CARD [Collected]: Red Security Door unlocked."
      },
      {
        id: "blue_keycard",
        x: 80,
        y: 110,
        width: 56,
        height: 36,
        type: "keycard",
        keycardColor: "blue",
        label: "BLUE CARD",
        interactable: true,
        isClue: true,
        isKeycard: true,
        clueText: "BLUE KEYCARD acquired! The Blue Vault Door is now unlocked. Access SECURITY TERM!",
        repeatText: "BLUE CARD [Collected]: Blue Vault Door unlocked."
      },

      // Final Security Terminal
      {
        id: "security_term",
        x: 330,
        y: 100,
        width: 140,
        height: 52,
        type: "console",
        label: "SECURITY TERM",
        interactable: true,
        isFinalObjective: true,
        lockedText: "SECURITY TERM: Locked. Collect RED CARD and BLUE CARD first."
      }
    ]
  },

  5: {
    levelNumber: 5,
    title: "Reactor Core Chamber",
    totalClues: 3,
    usesEnergy: true,
    energyCostPerAction: 30,
    objective: "Stabilize 3 Containment Nodes (NODE ALPHA, BETA, GAMMA) using E. Watch Energy & Lasers!",
    readyObjective: "All 3 nodes stabilized! Activate CORE OVERRIDE (press E) to save the station!",
    completionTitle: "MISSION VICTORY!",
    completionSummary: "Reactor Core Stabilized! Space Station Sector 04 is saved.",
    startTimeSeconds: 95,
    playerStart: { x: 384, y: 400 },
    lasers: [
      { x: 215, y: 170, width: 370, height: 10, period: 2.8, activeDuration: 1.3, phase: 0 },
      { x: 215, y: 310, width: 370, height: 10, period: 2.8, activeDuration: 1.3, phase: 1.4 }
    ],
    obstacles: [
      // Outer station walls
      { x: 0, y: 0, width: 800, height: 52, type: "wall", label: "" },
      { x: 0, y: 468, width: 800, height: 32, type: "wall", label: "" },
      { x: 0, y: 0, width: 32, height: 500, type: "wall", label: "" },
      { x: 768, y: 0, width: 32, height: 500, type: "wall", label: "" },

      // Containment pylons
      { x: 215, y: 210, width: 24, height: 74, type: "wall", label: "" },
      { x: 561, y: 210, width: 24, height: 74, type: "wall", label: "" },

      // 3 Containment Nodes
      {
        id: "node_1",
        x: 90,
        y: 95,
        width: 100,
        height: 48,
        type: "node",
        label: "NODE ALPHA",
        interactable: true,
        isClue: true,
        clueText: "NODE ALPHA stabilized! (-30% Energy)",
        repeatText: "NODE ALPHA [Stabilized]: Magnetic containment holding."
      },
      {
        id: "node_2",
        x: 610,
        y: 95,
        width: 100,
        height: 48,
        type: "node",
        label: "NODE BETA",
        interactable: true,
        isClue: true,
        clueText: "NODE BETA stabilized! (-30% Energy)",
        repeatText: "NODE BETA [Stabilized]: Magnetic containment holding."
      },
      {
        id: "node_3",
        x: 90,
        y: 355,
        width: 100,
        height: 48,
        type: "node",
        label: "NODE GAMMA",
        interactable: true,
        isClue: true,
        clueText: "NODE GAMMA stabilized! (-30% Energy)",
        repeatText: "NODE GAMMA [Stabilized]: Magnetic containment holding."
      },

      // Energy Cells
      {
        id: "cell_north",
        x: 355,
        y: 78,
        width: 90,
        height: 40,
        type: "energy_cell",
        label: "ENERGY CELL",
        interactable: true,
        isEnergyCell: true
      },
      {
        id: "cell_south",
        x: 610,
        y: 355,
        width: 100,
        height: 48,
        type: "energy_cell",
        label: "ENERGY CELL",
        interactable: true,
        isEnergyCell: true
      },

      // Final Core Override
      {
        id: "core_override",
        x: 330,
        y: 220,
        width: 140,
        height: 54,
        type: "console",
        label: "CORE OVERRIDE",
        interactable: true,
        isFinalObjective: true,
        lockedText: "CORE OVERRIDE: Locked. Stabilize NODE ALPHA, NODE BETA, and NODE GAMMA first."
      }
    ]
  }
};

const SpaceLevel = {
  levelNumber: 1,
  title: "Control Room",
  totalClues: 3,
  objective: LEVEL_DATA[1].objective,
  readyObjective: LEVEL_DATA[1].readyObjective,
  completionTitle: LEVEL_DATA[1].completionTitle,
  completionSummary: LEVEL_DATA[1].completionSummary,
  startTimeSeconds: 120,
  usesOxygen: false,
  oxygenDrainRate: 0,
  usesEnergy: false,
  energyCostPerAction: 0,
  playerStart: { x: 384, y: 240 },
  obstacles: LEVEL_DATA[1].obstacles,
  lasers: [],

  load(levelNum) {
    const data = LEVEL_DATA[levelNum] || LEVEL_DATA[1];
    this.levelNumber = data.levelNumber;
    this.title = data.title;
    this.totalClues = data.totalClues;
    this.objective = data.objective;
    this.readyObjective = data.readyObjective;
    this.completionTitle = data.completionTitle;
    this.completionSummary = data.completionSummary;
    this.startTimeSeconds = data.startTimeSeconds;
    this.usesOxygen = Boolean(data.usesOxygen);
    this.oxygenDrainRate = data.oxygenDrainRate || 0;
    this.usesEnergy = Boolean(data.usesEnergy);
    this.energyCostPerAction = data.energyCostPerAction || 0;
    this.playerStart = { ...data.playerStart };
    this.obstacles = data.obstacles.map((o) => ({ ...o }));
    this.lasers = data.lasers ? data.lasers.map((l) => ({ ...l })) : [];
  },

  /**
   * Draws the space station floor, space window, walls, equipment, and emergency lights.
   */
  draw(ctx, canvasWidth, canvasHeight, elapsedSeconds, nearbyObj = null, discoveredClues = null, activatedSwitches = null) {
    // 1. Metallic floor background
    ctx.fillStyle = "#0b1324";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // 2. Pixel-art floor tile grid
    const tileSize = 40;
    ctx.strokeStyle = "#16233d";
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvasWidth; x += tileSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvasHeight);
      ctx.stroke();
    }
    for (let y = 0; y <= canvasHeight; y += tileSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvasWidth, y);
      ctx.stroke();
    }

    // Subtle center floor hazard markings around the main console
    ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
    ctx.lineWidth = 2;
    ctx.strokeRect(290, 125, 220, 185);

    // 3. Draw walls and station objects
    for (const item of this.obstacles) {
      if (item.type === "wall") {
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(item.x, item.y, item.width, item.height);
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 2;
        ctx.strokeRect(item.x + 1, item.y + 1, item.width - 2, item.height - 2);
      } else {
        const isNearby = nearbyObj && nearbyObj.id === item.id;
        const isDiscovered = (discoveredClues ? discoveredClues.has(item.id) : false) ||
          (activatedSwitches ? activatedSwitches.has(item.id) : false);
        this.drawStationObject(ctx, item, elapsedSeconds, isNearby, isDiscovered);
      }
    }

    // 4. Space viewport window built into the top wall
    this.drawSpaceWindow(ctx);

    // 5. Airlock door visual on the bottom wall
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(350, 468, 100, 32);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.strokeRect(350, 469, 100, 30);
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText("AIRLOCK", 400, 488);

    // 6. Blinking red emergency lights in the room corners
    this.drawEmergencyLights(ctx, elapsedSeconds);

    // 7. Pulsing laser hazards (Level 4+)
    for (const laser of this.lasers) {
      const cycle = (elapsedSeconds + laser.phase) % laser.period;
      const isActive = cycle < laser.activeDuration;
      if (isActive) {
        ctx.fillStyle = "rgba(239, 68, 68, 0.88)";
        ctx.fillRect(laser.x, laser.y, laser.width, laser.height);
        ctx.fillStyle = "#fecaca";
        ctx.fillRect(laser.x, laser.y + 3, laser.width, Math.max(2, laser.height - 6));
      } else {
        ctx.fillStyle = "rgba(239, 68, 68, 0.18)";
        ctx.fillRect(laser.x, laser.y + 3, laser.width, 2);
      }
    }
  },

  drawSpaceWindow(ctx) {
    const winX = 270;
    const winY = 10;
    const winW = 260;
    const winH = 32;

    ctx.fillStyle = "#020617";
    ctx.fillRect(winX, winY, winW, winH);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.strokeRect(winX, winY, winW, winH);

    // Tiny stars visible outside the station
    const stars = [
      [290, 20], [325, 30], [360, 17], [405, 28],
      [445, 19], [485, 31], [512, 22]
    ];
    ctx.fillStyle = "#e2e8f0";
    for (const [sx, sy] of stars) {
      ctx.fillRect(sx, sy, 2, 2);
    }
  },

  drawStationObject(ctx, item, elapsedSeconds, isNearby, isDiscovered) {
    // Base metallic casing
    ctx.fillStyle = "#17253b";
    ctx.fillRect(item.x, item.y, item.width, item.height);

    // Highlight border when player is nearby, or by object type
    if (isNearby) {
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3;
    } else if (item.type === "terminal" || item.type === "console") {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
    } else if (item.type === "energy_cell") {
      ctx.fillStyle = "#eab308";
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 10);
    } else if (item.type === "node") {
      if (isDiscovered) {
        ctx.fillStyle = "#22c55e";
      } else {
        const pulse = Math.floor(elapsedSeconds * 3) % 2 === 0;
        ctx.fillStyle = pulse ? "#f97316" : "#dc2626";
      }
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 10);
    } else if (item.type === "door") {
      ctx.fillStyle = item.doorColor === "red" ? "#991b1b" : "#1e40af";
      ctx.fillRect(item.x + 4, item.y + 4, item.width - 8, item.height - 8);
    } else if (item.type === "keycard") {
      ctx.fillStyle = item.keycardColor === "red" ? "#ef4444" : "#3b82f6";
      ctx.fillRect(item.x + 8, item.y + 8, item.width - 16, 12);
    } else if (item.type === "o2_station") {
      // Bright cyan O2 tank bar
      ctx.fillStyle = "#06b6d4";
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 10);
    } else if (item.type === "leak") {
      // Pulsing cyan/red leak indicator when unrepaired, steady green when sealed
      if (isDiscovered) {
        ctx.fillStyle = "#22c55e";
      } else {
        const pulse = Math.floor(elapsedSeconds * 4) % 2 === 0;
        ctx.fillStyle = pulse ? "#38bdf8" : "#ef4444";
      }
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 10);
    } else if (item.type === "switch") {
      // Power switch indicator: red when OFF, green when ON
      ctx.fillStyle = isDiscovered ? "#22c55e" : "#ef4444";
      ctx.fillRect(item.x + 8, item.y + 8, 12, 10);
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(item.x + 24, item.y + 8, 20, 10);
    } else if (item.type === "panel") {
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2;
    } else {
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
    }
    ctx.strokeRect(item.x, item.y, item.width, item.height);

    // Glowing screen strip on terminals and console
    if (item.type === "terminal" || item.type === "console") {
      ctx.fillStyle = isDiscovered ? "#22c55e" : "#0ea5e9";
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 12);
    } else if (item.type === "energy_cell") {
      ctx.fillStyle = "#eab308";
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 10);
    } else if (item.type === "node") {
      if (isDiscovered) {
        ctx.fillStyle = "#22c55e";
      } else {
        const pulse = Math.floor(elapsedSeconds * 3) % 2 === 0;
        ctx.fillStyle = pulse ? "#f97316" : "#dc2626";
      }
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 10);
    } else if (item.type === "door") {
      ctx.fillStyle = item.doorColor === "red" ? "#991b1b" : "#1e40af";
      ctx.fillRect(item.x + 4, item.y + 4, item.width - 8, item.height - 8);
    } else if (item.type === "keycard") {
      ctx.fillStyle = item.keycardColor === "red" ? "#ef4444" : "#3b82f6";
      ctx.fillRect(item.x + 8, item.y + 8, item.width - 16, 12);
    } else if (item.type === "o2_station") {
      // Bright cyan O2 tank bar
      ctx.fillStyle = "#06b6d4";
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 10);
    } else if (item.type === "leak") {
      // Pulsing cyan/red leak indicator when unrepaired, steady green when sealed
      if (isDiscovered) {
        ctx.fillStyle = "#22c55e";
      } else {
        const pulse = Math.floor(elapsedSeconds * 4) % 2 === 0;
        ctx.fillStyle = pulse ? "#38bdf8" : "#ef4444";
      }
      ctx.fillRect(item.x + 10, item.y + 8, item.width - 20, 10);
    } else if (item.type === "switch") {
      // Power switch indicator: red when OFF, green when ON
      ctx.fillStyle = isDiscovered ? "#22c55e" : "#ef4444";
      ctx.fillRect(item.x + 8, item.y + 8, 12, 10);
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(item.x + 24, item.y + 8, 20, 10);
    } else if (item.type === "panel") {
      // Blinking status LED on electrical panel (turns steady green once discovered)
      if (isDiscovered) {
        ctx.fillStyle = "#22c55e";
      } else {
        const blinkOn = Math.floor(elapsedSeconds * 2) % 2 === 0;
        ctx.fillStyle = blinkOn ? "#ef4444" : "#7f1d1d";
      }
      ctx.fillRect(item.x + 12, item.y + 10, 10, 10);
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(item.x + 28, item.y + 10, 10, 10);
    }

    // Discovered checkmark badge on top-right corner of inspected clue objects
    if (isDiscovered) {
      ctx.fillStyle = "#22c55e";
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "right";
      ctx.fillText("OK", item.x + item.width - 6, item.y + 18);
    }

    // Object label
    ctx.fillStyle = isNearby ? "#fef08a" : "#cbd5e1";
    ctx.font = "bold 11px monospace";
    ctx.textAlign = "center";
    ctx.fillText(item.label, item.x + item.width / 2, item.y + item.height - 10);
  },

  drawEmergencyLights(ctx, elapsedSeconds) {
    const pulse = (Math.sin(elapsedSeconds * 4) + 1) / 2;
    const glowAlpha = 0.08 + pulse * 0.16;

    const corners = [
      { x: 46, y: 66 },
      { x: 754, y: 66 },
      { x: 46, y: 454 },
      { x: 754, y: 454 }
    ];

    for (const light of corners) {
      ctx.fillStyle = `rgba(239, 68, 68, ${glowAlpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(light.x, light.y, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pulse > 0.5 ? "#ef4444" : "#991b1b";
      ctx.beginPath();
      ctx.arc(light.x, light.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
};
