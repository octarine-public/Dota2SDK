// AUTO-GENERATED - do not edit.
/** The attacks a unit launches beside each of its own, as `Modifier.AttackRepeatRule` writes them. */
interface IAttackRepeat {
	/** Seconds after the attack is launched that the first is, each next one as long after it. */
	Delay: number
	/** How many come after an attack; 1 unless written. */
	Count: number
	/** The share of the attack's damage each deals, 0 to 1; 1 unless written. */
	Share: number
	/** Raw damage each has on top of the attack's; 0 unless written. */
	Bonus: number
	/** Game time from which an attack launched brings them, a cooldown's end; `-Infinity` unless written. */
	From: number
	/** Seconds after an attack that brought them that another may, the cooldown; 0 for every attack. */
	Every: number
	/**
	 * Whether it is the unit's own next swing, begun `Delay` after the one before, and not an attack
	 * beside it: Echo Sabre's. Once the first has begun the unit's attack rate tells of it. False
	 * unless written.
	 */
	Hastens: boolean
}
/** What a unit sends back at the one whose attack hits it, as `Modifier.AttackAnswer` writes it. */
interface IAttackAnswer {
	/** Its damage before the attacker's resistances. */
	Damage: number
	/**
	 * The kind of that damage, physical unless written; `DAMAGE_TYPE_NONE` for one the attacker takes
	 * as it is, its resistances off it already.
	 */
	Type: DAMAGE_TYPES
	/** Seconds it stuns the attacker for, before its status resistance; 0 unless written. */
	Stuns: number
	/** Its chance on a hit, 0 to 1; 1 unless written. One short of 1 counts at the highest roll alone. */
	Chance: number
	/** Seconds after the hit it lands; 0 unless written. */
	Delay: number
	/** Whether only the first hit brings it; false unless written. */
	Once: boolean
	/** How many of the hits from now on bring it, 1 with `Once`; `Infinity` unless written. */
	Hits: number
	/** Game time from which a hit brings it, a cooldown's end; `-Infinity` unless written. */
	From: number
	/** Seconds after a hit that brought it that another may, the cooldown; 0 for every hit. */
	Every: number
	/**
	 * Whether it is damage reflected, as Blade Mail's: no spell amplification raises it and nothing
	 * reflects it again. False unless written.
	 */
	Reflects: boolean
}
/** What a projectile thrown by no swing deals, as `Modifier.ThrownAttack` writes it. */
interface IThrownAttack {
	/** The share of its thrower's attack it deals, 0 to 1; 1 unless written. */
	Share: number
	/** Raw damage it has on top of that share; 0 unless written. */
	Bonus: number
}
/** What a unit's attacks deal beside the one they are at (`Unit.SplashBlows`). */
interface ISplashRule {
	/** The ability the game names for the blow. */
	Inflictor: Ability
	/** Percent of the attack's damage it deals. */
	Percent: number
	/** Raw damage on top of that share; 0 by default. */
	Bonus?: number
	/** The kind of damage it deals, through the resistances of the one it hits; physical by default. */
	Type?: DAMAGE_TYPES
	/** How many of the attacks from now bring it; all by default. */
	Swings?: number
	/** Game time from which a swing begun brings it, a cooldown's end; any by default. */
	From?: number
	/** Seconds after the attack lands that it does; 0 by default. */
	Delay?: number
	/** Seconds it stuns for, before the status resistance of the one it hits; 0 by default. */
	Stuns?: number
}
