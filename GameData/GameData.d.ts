// AUTO-GENERATED - do not edit.
/** The numbers the SDK reckons with: attribute values, speed bounds, rune intervals and more. */
declare namespace GameData {
	/**
	 * Seconds a tick lasts, 1/30: `GameState.TickInterval` until the server's info gives the match's
	 * own, and whenever it gives none. Read `GameState.TickInterval` for the live value.
	 */
	const DefaultTickInterval: number
	/**
	 * https://dota2.gamepedia.com/Attributes
	 */
	const MaxManaPerIntellect = 12
	/**
	 * Mana regeneration each point of intelligence gives: a fixed 0.05 no game value replaces. The
	 * SDK's own calculations do not read it.
	 */
	const MaxManaRegenerationPerIntellect = 0.05
	/**
	 * Damage amplification each point of intelligence gives, in percent: a fixed 0.07 no game value
	 * replaces. The SDK's own calculations do not read it.
	 */
	const DamageAmplifyPerIntellectPrecent = 0.07
	/**
	 * Magic resistance, in percent, that `modifier_magic_immune` and three ability modifiers like it
	 * add unless the blow ignores magic resistance: a fixed 50.
	 */
	const BaseMagicImmunityResist = 50
	/**
	 * The share of physical damage `armor` takes off: `0.06 × armor / (1 + 0.06 × |armor|)`, below 0
	 * for negative armor. The 0.06 is fixed in the code.
	 */
	function GetArmorResistInternal(armor: number): number
	/**
	 * Armor each point of agility gives: 1/6, or the `AgilityArmor` of a `DOTABaseGameMode` from
	 * when one is created, if one is. `Unit.BonusArmorPerAgility` reads it.
	 */
	let ArmorPerAgility: number
	/**
	 * Replaces {@link ArmorPerAgility} for every calculation that reads it. The SDK calls it with the
	 * `AgilityArmor` of a `DOTABaseGameMode` when one is created.
	 */
	function SetArmorPerAgilityInternal(value: number): void
	/**
	 * Max health each point of strength gives: 20, or the `StrengthHP` of a `DOTABaseGameMode` from
	 * when one is created, if one is. `item_armlet`, `ringmaster_strongman_tonic` and
	 * `morphling_morph_str` read it.
	 */
	let HealthGainPerStrength: number
	/**
	 * Replaces {@link HealthGainPerStrength} for every calculation that reads it. The SDK calls it
	 * with the `StrengthHP` of a `DOTABaseGameMode` when one is created.
	 */
	function SetHealthGainPerStrengthInternal(value: number): void
	/** Health regeneration a second each point of strength gives a hero (`m_flStrengthHPRegen`). */
	let HealthRegenPerStrength: number
	/**
	 * Replaces {@link HealthRegenPerStrength} for every calculation that reads it. The SDK calls it
	 * with the `StrengthHPRegen` of a `DOTABaseGameMode` when one is created.
	 */
	function SetHealthRegenPerStrengthInternal(value: number): void
	/**
	 * Magic resistance each point of intelligence gives, in percent: 0.125, or the `IntelligenceMres`
	 * of a `DOTABaseGameMode` from when one is created, if one is.
	 * `UnitModifierManager.MagicResistPerIntellect` reads it.
	 */
	let MagicResistPerIntellect: number
	/**
	 * Replaces {@link MagicResistPerIntellect} for every calculation that reads it. The SDK calls it
	 * with the `IntelligenceMres` of a `DOTABaseGameMode` when one is created.
	 */
	function SetMagicResistPerIntellectInternal(value: number): void
	/**
	 * Damage a melee hero's innate block takes off a physical attack before what levels add: 16, or
	 * the `InnateMeleeDamageBlockAmount` of a `DOTABaseGameMode` from when one is created, if one is.
	 * Read by `UnitModifierManager.GetPassiveDamageBlock`.
	 */
	let MeleeDamageBlockAmount: number
	/**
	 * Replaces {@link MeleeDamageBlockAmount} for every calculation that reads it. The SDK calls it
	 * with the `InnateMeleeDamageBlockAmount` of a `DOTABaseGameMode` when one is created.
	 */
	function SetMeleeDamageBlockAmountInternal(value: number): void
	/**
	 * Damage a melee hero's innate block gains each level: 0, or the
	 * `InnateMeleeDamageBlockPerLevelAmount` of a `DOTABaseGameMode` from when one is created, if
	 * one is. Read by `UnitModifierManager.GetPassiveDamageBlock`.
	 */
	let MeleeDamageBlockPerLevel: number
	/**
	 * Replaces {@link MeleeDamageBlockPerLevel} for every calculation that reads it. The SDK calls it
	 * with the `InnateMeleeDamageBlockPerLevelAmount` of a `DOTABaseGameMode` when one is created.
	 */
	function SetMeleeDamageBlockPerLevelInternal(value: number): void
	/**
	 * Chance, a share, that a melee hero's innate block stops its damage: 0.5, or the
	 * `InnateMeleeDamageBlockPct` of a `DOTABaseGameMode` over 100 from when one is created, if one
	 * is. `UnitModifierManager.GetPassiveDamageBlock` weighs the block by it for an average roll.
	 */
	let MeleeDamageBlockChance: number
	/**
	 * Replaces {@link MeleeDamageBlockChance} for every calculation that reads it. The SDK calls it
	 * with the `InnateMeleeDamageBlockPct` of a `DOTABaseGameMode` over 100 when one is created.
	 */
	function SetMeleeDamageBlockChanceInternal(value: number): void
	/** The bounds of a unit's move speed, fixed in the code: no game value replaces them. */
	class CMoveSpeedData {
		/**
		 * The move speed limit, 550: `UnitModifierManager.GetMoveSpeed` caps a unit's speed there
		 * unless a modifier moves or lifts the limit or sets the speed outright.
		 */
		public readonly Max = 550
		/**
		 * The move speed floor, 100: `UnitModifierManager.GetMoveSpeed` raises a unit's speed to it
		 * times 1 plus the unit's slow resistance, unless a modifier sets its own floor; a speed or a
		 * limit a modifier sets outright still applies after it.
		 */
		public readonly Min = 100
	}
	/**
	 * Attack speed bounds and a delay added to every attack point. Each starts at a default in the
	 * code and is replaced through {@link SetMinMaxFactorInternal}: from the game's convars when the
	 * map's world entity is created, and from a `DOTABaseGameMode` if one is created.
	 */
	class CAttackSpeedData {
		/**
		 * Seconds added to every unit's base attack point
		 * (`UnitModifierManager.GetAttackAnimationPoint`): 0 by default, the convar
		 * `dota_special_attack_delay` once the map's world entity is created, and 0 again if a
		 * `DOTABaseGameMode` is created after it.
		 * @readonly
		 */
		public SpecialAttackDelay: number
		/**
		 * The lowest attack speed as a factor, {@link Min} over 100: 0.1 (as a 32-bit float) by
		 * default, then the convar `dota_min_haste`, and a `DOTABaseGameMode`'s `AttackSpeedMin` if
		 * one is created; never below 0.1. The SDK's own calculations read `Min`.
		 * @readonly
		 */
		public MinHaste: number
		/**
		 * The highest attack speed as a factor, {@link Max} over 100: 7 by default, then the convar
		 * `dota_max_haste`, and a `DOTABaseGameMode`'s `AttackSpeedMax` if one is created; never below
		 * 7. The SDK's own calculations read `Max`.
		 * @readonly
		 */
		public MaxHaste: number
		/**
		 * The floor `UnitModifierManager.GetAttackSpeed` holds attack speed to unless a modifier lifts
		 * the limit or overrides the base speed: {@link MinHaste} times 100, 10 by default.
		 * @readonly
		 */
		public Min: number
		/**
		 * The cap `UnitModifierManager.GetAttackSpeed` holds attack speed to unless a modifier lifts
		 * the limit or overrides the base speed: {@link MaxHaste} times 100, 700 by default and never
		 * less.
		 * @readonly
		 */
		public Max: number
		/**
		 * The least the bonus attack speed, agility's with it, comes to before the percentages: the
		 * game's own bound, in its code (-0.8 of the speed), in no game data.
		 */
		public readonly LowestBonus = -80
		/**
		 * Sets {@link MinHaste} and {@link MaxHaste} to `min` and `max`, each no lower than its default
		 * (0.1 and 7), {@link Min} and {@link Max} to 100 times them, and {@link SpecialAttackDelay} to
		 * `special`. The SDK calls it with the game's convars when the map's world entity is created,
		 * and with a `DOTABaseGameMode`'s `AttackSpeedMin` and `AttackSpeedMax`, no `special`, when
		 * one is created.
		 */
		public SetMinMaxFactorInternal(min: number, max: number, special?: number): void
	}
	/** The game's cap on status resistance, fixed in the code. */
	class CStatusResistanceData {
		/**
		 * The most status resistance a unit has, a share - a debuff lasts no less than the rest of its
		 * duration: the game's own bound, in its code (its status resistance and a debuff's duration),
		 * in no game data.
		 */
		public readonly Max = 0.99
	}
	/** How the game ranks the modifiers giving a property it takes one value of (`GetPriority`). */
	class CModifierPriorityData {
		/** A modifier's rank unless its class gives its own. */
		public readonly Default = 1
		/**
		 * The rank a modifier has to be above for its value to count: the game's own bound, in its
		 * code, in no game data.
		 */
		public readonly Floor = -999
	}
	/**
	 * How much of its attack animation a unit skips under an ability that gives it in its code, in no
	 * game data (`MODIFIER_PROPERTY_ATTACK_ANIM_TIME_PERCENTAGE`), percent.
	 */
	class CAttackAnimationData {
		/** Riki's attack after Blink Strike. */
		public readonly BlinkStrike = 50
		/** Tusk's attack while Walrus Punch is ready to strike with it. */
		public readonly WalrusPunch = 40
	}
	/**
	 * How much shorter a unit's base attack time is under an item that gives it in its code, not from its
	 * data (`MODIFIER_PROPERTY_BASE_ATTACK_TIME_PERCENTAGE`), percent: the data's value is the tooltip's.
	 */
	class CBaseAttackTimeData {
		/** Mechanical Arm (its data's `bat` 0.1). */
		public readonly MechanicalArm = 10
	}
	/**
	 * The game's own numbers of an illusion's damage, in no game data: those `modifier_illusion` is
	 * created with and those of the Illusion and Fusion Runes.
	 */
	class CIllusionDamageData {
		/** The outgoing damage of a rune's illusion, percent added. */
		public readonly RuneOutgoing = -65
		/** The incoming damage of a ranged hero's rune illusion, percent added. */
		public readonly RuneIncomingRanged = 200
		/** The incoming damage of a melee hero's rune illusion, percent added. */
		public readonly RuneIncomingMelee = 100
		/** How long the Illusion Rune's illusions last, seconds. */
		public readonly RuneDuration = 75
		/** How long the Fusion Rune's illusions last, seconds. */
		public readonly FusionRuneDuration = 45
		/**
		 * Item Potency of an illusion's attacks, in percent, when its creator gives none of its own
		 * (`illusion_effectiveness`).
		 */
		public readonly DefaultPotency = 20
		/** Item Potency of a rune's illusion's attacks, in percent. */
		public readonly RunePotency = 40
		/**
		 * The share of its whole outgoing damage an illusion deals a building: its outgoing damage
		 * there is `trunc((outgoing + 100) * share - 100)`.
		 */
		public readonly StructureShare = 0.4
		/** The share of its whole outgoing damage an illusion deals Roshan, as `StructureShare`. */
		public readonly RoshanShare = 0.2
	}
	/**
	 * Rune spawn intervals and a bounty rune's gold. The intervals start at defaults in the code and
	 * follow the rune spots' spawn times as the server sends them; the gold numbers are fixed.
	 */
	class CDataRune {
		/**
		 * Minutes between XP rune spawns: 7 by default, then {@link XPSpawnEverySeconds} over 60 each
		 * time that changes. Nothing in the SDK reads it.
		 * @readonly
		 */
		public XPSpawnEveryMinutes: number
		/**
		 * Minutes between bounty rune spawns: 4 by default, then {@link BountySpawnEverySeconds} over
		 * 60 each time that changes. Nothing in the SDK reads it.
		 * @readonly
		 */
		public BountySpawnEveryMinutes: number
		/**
		 * Minutes between power-up rune spawns: 2 by default, then {@link PowerUpSpawnEverySeconds}
		 * over 60 each time that changes. Nothing in the SDK reads it.
		 * @readonly
		 */
		public PowerUpSpawnEveryMinutes: number
		/**
		 * Seconds between XP rune spawns: 420 by default, the convar
		 * `dota_xp_fountain_activation_interval` once the map's world entity is created, then an XP
		 * rune spot's `MaxDuration("seconds")` each time its spawn times change. `RuneSpawnerXP` reads
		 * it for a spot's next spawn until the server sends the spot's last one.
		 * @readonly
		 */
		public XPSpawnEverySeconds: number
		/**
		 * Seconds between bounty rune spawns: 240 by default, then a bounty rune spot's
		 * `MaxDuration("seconds")` when it is created and each time its spawn times change.
		 * `RuneSpawnerBounty` reads it for a spot's next spawn until the server sends the spot's last
		 * one.
		 * @readonly
		 */
		public BountySpawnEverySeconds: number
		/**
		 * Seconds between power-up rune spawns: 120 by default, then a power-up rune spot's
		 * `MaxDuration("seconds")` when it is created and each time its spawn times change.
		 * `RuneSpawnerPowerup` reads it for a spot's next spawn until the server sends the spot's last
		 * one.
		 * @readonly
		 */
		public PowerUpSpawnEverySeconds: number
		/** Gold {@link CalculateGoldBountyByTime} gives before minute 5: 40, fixed in the code. */
		public readonly InitialGold: number
		/**
		 * Gold {@link CalculateGoldBountyByTime} adds for each whole five minutes of game time from
		 * minute 5 on: 9, fixed in the code.
		 */
		public readonly GoldPerMinute: number
		/**
		 * The base {@link CalculateGoldBountyByTime} adds to from minute 5 on, before what each five
		 * minutes give: 36, fixed in the code.
		 */
		public readonly GoldAfterFiveMinute: number
		/**
		 * A bounty rune's gold at `gameTime` seconds by a formula fixed in the code: `initialGold`
		 * before minute 5, else `goldAfterFiveMinute` plus `goldPerMinute` for each whole five
		 * minutes. The SDK itself does not call it.
		 * @example
		 * GameData.Runes.CalculateGoldBountyByTime(12 * 60) // 36 + 2 × 9 = 54
		 */
		public CalculateGoldBountyByTime(gameTime: number, goldAfterFiveMinute?: number, goldPerMinute?: number, initialGold?: number): number
	}
	/** The move speed bounds the SDK holds a unit's speed within while no modifier lifts them. */
	const MoveSpeedData: CMoveSpeedData
	/** The attack speed bounds and attack point delay the SDK reckons every unit's attacks with. */
	const AttackSpeedData: CAttackSpeedData
	/** The cap `Unit.StatusResistance` and `Unit.GetDebuffDurationFactor` hold to. */
	const StatusResistanceData: CStatusResistanceData
	/** The rank `Modifier.Priority` gives by default, and the floor of the SDK's ranked lookups. */
	const ModifierPriorityData: CModifierPriorityData
	/** The attack animation cuts `modifier_riki_blinkstrike` and `modifier_tusk_walrus_punch` give. */
	const AttackAnimationData: CAttackAnimationData
	/** The base attack time cut `modifier_item_mechanical_arm` gives. */
	const BaseAttackTimeData: CBaseAttackTimeData
	/** The illusion damage numbers `modifier_illusion` reckons with. */
	const IllusionDamageData: CIllusionDamageData
	/** The rune spawn intervals the SDK keeps up to date, and a bounty rune's gold. */
	const Runes: CDataRune
}
