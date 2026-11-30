// PROTOTYPE - NOT FOR PRODUCTION
// Question: Hành trình Luyện Khí → Tiên có giữ người chơi chơi tiếp khi mỗi vùng mở kỳ ngộ, người, tông môn và một boss buộc phối hợp mọi thứ đã học?
// Date: 2026-11-30
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// "Stage" s = realm*9 + (layer-1), 0..80 (Luyện Khí 1 .. Độ Kiếp 9). Most values grow by growth^s.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // --- growth across the 81 layers --------------------------------------------------------
  growth: { value: 1.075, min: 1.02, max: 1.15, step: 0.005 },       // stat multiplier per layer
  tuviGrowth: { value: 1.085, min: 1.02, max: 1.15, step: 0.005 },   // tu vi needed / gained per layer

  // --- the cultivator (stage 0 values, before weapon, manual, body) ------------------------
  hpBase: { value: 140, min: 40, max: 400, step: 5 },      // max HP
  atkBase: { value: 10, min: 2, max: 40, step: 1 },        // attack
  defBase: { value: 5, min: 0, max: 30, step: 1 },         // defence
  critBase: { value: 0.08, min: 0, max: 0.5, step: 0.01 }, // crit chance
  critMult: { value: 1.6, min: 1, max: 3, step: 0.05 },    // crit damage multiplier
  dmgScale: { value: 1.4, min: 0.5, max: 3, step: 0.05 },  // dmg = atk*mult*dmgScale*atk/(atk+def)
  variance: { value: 0.08, min: 0, max: 0.3, step: 0.01 }, // ± random spread on each hit

  // --- the Granblue-like turn --------------------------------------------------------------
  gaugePerAttack: { value: 22, min: 5, max: 60, step: 1 },  // ultimate gauge per normal attack (0..100)
  gaugePerHit: { value: 6, min: 0, max: 30, step: 1 },      // gauge when the cultivator is hit
  ougiMult: { value: 4.5, min: 2, max: 10, step: 0.25 },    // ultimate (tuyệt kỹ) damage multiplier
  guardReduce: { value: 0.6, min: 0, max: 0.9, step: 0.05 }, // damage cut while guarding
  specialMult: { value: 2.6, min: 1.2, max: 6, step: 0.1 },  // an enemy's charged (tụ lực) attack
  pillsPerBattle: { value: 2, min: 0, max: 9, step: 1 },     // heal pills usable inside one battle

  // --- persistent HP and losing ---------------------------------------------------------------
  woundLine: { value: 0.2, min: 0.05, max: 0.5, step: 0.05 },   // below this share of max HP a battle is lost (forced escape)
  lossHp: { value: 0.06, min: 0, max: 0.3, step: 0.01 },        // extra max-HP share lost on a lost battle or a flight
  lossTuvi: { value: 0.08, min: 0, max: 0.5, step: 0.01 },      // share of the layer's tu vi lost on a lost battle

  // --- enemies (stage es values) --------------------------------------------------------------
  enemyHp: { value: 42, min: 10, max: 200, step: 2 },
  enemyAtk: { value: 4.2, min: 1, max: 20, step: 0.1 },
  enemyDef: { value: 4.5, min: 0, max: 30, step: 0.5 },
  eliteHp: { value: 3.2, min: 1, max: 10, step: 0.1 },   // × normal
  eliteAtk: { value: 1.35, min: 1, max: 3, step: 0.05 },
  bossHp: { value: 9, min: 2, max: 30, step: 0.5 },
  bossAtk: { value: 1.6, min: 1, max: 4, step: 0.05 },
  // how far into the region each ground's enemies are (layers added to realm*9)
  groundStage1: { value: 0, min: 0, max: 8, step: 1 },
  groundStage2: { value: 3, min: 0, max: 8, step: 1 },
  groundStage3: { value: 6, min: 0, max: 8, step: 1 },
  eliteStage: { value: 6, min: 0, max: 8, step: 1 },
  bossStage: { value: 8, min: 0, max: 10, step: 1 },

  // --- rewards --------------------------------------------------------------------------------
  tuviNeed: { value: 40, min: 10, max: 200, step: 5 },     // tu vi to fill layer 1 (grows by tuviGrowth)
  tuviPerKill: { value: 5.5, min: 1, max: 40, step: 0.5 },  // tu vi per normal kill at stage 0
  stonesPerKill: { value: 3, min: 0, max: 30, step: 1 },    // linh thạch per kill at stage 0 (× growth^es)
  herbChance: { value: 0.75, min: 0, max: 1, step: 0.05 },  // chance per kill to drop a herb
  weaponDrop: { value: 0.12, min: 0, max: 1, step: 0.01 },  // chance per kill to drop a weapon (elite ×3, boss always)
  pageDrop: { value: 0.06, min: 0, max: 1, step: 0.01 },    // chance per kill to drop a manual page

  // --- weapons, manuals, body ---------------------------------------------------------------------
  wpnAtk: { value: 7, min: 1, max: 40, step: 0.5 },          // weapon attack at tier 0, Phàm
  wpnPlus: { value: 0.1, min: 0, max: 0.5, step: 0.01 },     // +attack per upgrade level
  wpnPlusMax: { value: 10, min: 1, max: 20, step: 1 },
  wpnUpCost: { value: 12, min: 1, max: 100, step: 1 },       // stones for +1 at tier 0 (× (plus+1) × growth^(tier*9))
  affinityBonus: { value: 0.3, min: 0, max: 1, step: 0.05 }, // weapon matching the equipped Đạo
  universalBonus: { value: 0.12, min: 0, max: 1, step: 0.01 }, // Vô Cực weapons, any Đạo
  manualUpCost: { value: 30, min: 1, max: 200, step: 1 },    // stones for a manual level (× level × growth^(tier*9))
  bodyUpCost: { value: 25, min: 1, max: 200, step: 1 },      // stones for a body level (× 1.35^level)
  bodyHp: { value: 0.06, min: 0, max: 0.3, step: 0.01 },     // max HP per body level
  bodyDef: { value: 0.05, min: 0, max: 0.3, step: 0.01 },
  daoXpPerBattle: { value: 1, min: 0, max: 5, step: 1 },     // comprehension points per battle with a Đạo equipped
  daoXpNeed: { value: 6, min: 1, max: 40, step: 1 },         // points per comprehension level (× level)

  // --- alchemy and town ------------------------------------------------------------------------
  healPill: { value: 0.35, min: 0.05, max: 1, step: 0.05 },   // heal share of max HP (+0.04 per herb tier)
  herbsPerPill: { value: 3, min: 1, max: 10, step: 1 },
  alchemyBase: { value: 0.7, min: 0.1, max: 1, step: 0.05 },  // success chance at alchemy level 1 (+0.03 per level)
  pillPrice: { value: 18, min: 1, max: 200, step: 1 },        // town heal pill price at region 0 (× growth^(r*9))
  herbPrice: { value: 5, min: 1, max: 100, step: 1 },
  tuviPillShare: { value: 0.25, min: 0, max: 1, step: 0.05 }, // Tụ Khí Đan: share of the layer's need
  breakPillAtk: { value: 0.3, min: 0, max: 1, step: 0.05 },   // Phá Cảnh Đan: attack bonus in the heart-demon fight

  // --- companions and sect --------------------------------------------------------------------
  affTalk: { value: 8, min: 0, max: 50, step: 1 },
  affGiftHerb: { value: 5, min: 0, max: 50, step: 1 },
  affGiftPill: { value: 12, min: 0, max: 50, step: 1 },
  affHelp: { value: 30, min: 0, max: 100, step: 1 },
  dualCultShare: { value: 0.35, min: 0, max: 2, step: 0.05 }, // song tu: share of the layer's tu vi
  dualCultCooldown: { value: 8, min: 1, max: 50, step: 1 },   // battles between song tu
  sectMission: { value: 12, min: 1, max: 100, step: 1 },      // contribution per mission (+ per region)
  sectRankNeed: { value: 40, min: 5, max: 500, step: 5 },     // contribution per rank (× rank)
  sectWarCooldown: { value: 12, min: 1, max: 100, step: 1 },  // battles between sect wars

  // --- world -----------------------------------------------------------------------------------
  encounterRefresh: { value: 4, min: 1, max: 20, step: 1 },   // battles before a used kỳ ngộ node returns
  tribulationWaves: { value: 9, min: 1, max: 9, step: 1 },    // thunder waves of the final Thiên Kiếp
  animSpeed: { value: 1, min: 0.25, max: 4, step: 0.25 },     // battle animation speed (F doubles it)
};
