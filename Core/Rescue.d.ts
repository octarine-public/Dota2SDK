// AUTO-GENERATED - do not edit.
/**
 * What may keep a unit alive through what is on it and on its way (`Unit.DiesAt`): an instant heal
 * landing at a moment, an invulnerability, an attack immunity, an invisibility or a least health
 * standing over a stretch, a dispel landing at a moment - and the health its cast costs the unit.
 * @example
 * const up = hero.ResponseTime(greaves)
 * const saved =
 * 	hero.DiesAt(3, {
 * 		Heal: greaves.GetHealthRestore(hero),
 * 		HealAt: up,
 * 		Dispel: greaves.DispelsCaster,
 * 		DispelAt: up
 * 	}) === Infinity
 */
interface IRescue {
	/** The health an instant heal gives the unit at the game time `HealAt`. */
	readonly Heal?: number
	/** Game time `Heal` lands; without it there is no heal. */
	readonly HealAt?: number
	/**
	 * The game times an invulnerability stands from and till: the ticks and the blows meeting it
	 * are missed.
	 */
	readonly GuardFrom?: number
	/** Game time the invulnerability from `GuardFrom` ends; none stands unless it is later. */
	readonly GuardUntil?: number
	/**
	 * The game times an attack immunity stands from and till (Ghost Scepter): the attacks landing
	 * in it miss, the rest lands (`IncomingDamageEntry.IsAttack`).
	 */
	readonly AttacksOffFrom?: number
	/** Game time the attack immunity from `AttacksOffFrom` ends; none stands unless it is later. */
	readonly AttacksOffUntil?: number
	/**
	 * The game times an invisibility the attackers do not see through stands from and till
	 * (Glimmer Cape once faded): the swings letting go of their blow in it are given up, the
	 * projectiles already flying land (`IncomingDamageEntry.ReleasesAt`).
	 */
	readonly UnseenFrom?: number
	/** Game time the invisibility from `UnseenFrom` ends; none stands unless it is later. */
	readonly UnseenUntil?: number
	/**
	 * The game times a least health stands from and till (`Ability.KeepsAlive`: Shallow Grave):
	 * the blows and the ticks land, but the unit's health goes no lower than 1 meanwhile.
	 */
	readonly AliveFrom?: number
	/** Game time the least health from `AliveFrom` ends. */
	readonly AliveUntil?: number
	/**
	 * The strength of a dispel cast on the unit at the game time `DispelAt`: the damage over time of
	 * the modifiers it takes off (`Modifier.DispelledBy`) stops then.
	 */
	readonly Dispel?: SPELL_DISPELLABLE_TYPES
	/** Game time the dispel of `Dispel` lands; without it there is no dispel. */
	readonly DispelAt?: number
	/**
	 * The health its cast takes from the unit at the game time `CostAt` (`Ability.HealthCost`:
	 * Berserker's Blood with the Shard), never its last.
	 */
	readonly Cost?: number
	/** Game time `Cost` is paid; without it nothing is. */
	readonly CostAt?: number
}
