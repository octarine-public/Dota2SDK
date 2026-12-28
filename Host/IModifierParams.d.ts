// AUTO-GENERATED - do not edit.
/**
 * What a modifier's handler of one property is told about the reading it answers: the other
 * unit, the blow, the attack. A field the reading has nothing for is left out.
 */
declare interface IModifierParams {
	/** Damage of the blow a block is asked about (`Unit.GetDamageBlock` without `isRaw`). */
	readonly Damage?: number
	/** For a magic resistance reading: leave out what spell immunities add (Blade Fury's). */
	readonly IgnoreMagicResist?: boolean
	/**
	 * Entity index of the other unit in what is asked: the one the unit hits, or the one hitting
	 * it.
	 */
	readonly SourceIndex?: number
	/**
	 * Entity index of the ability a cast range, mana cost or cast time reading is about
	 * (`Ability.CastRange`, `Ability.ManaCost`): items and talents widen no ability cast as an
	 * attack or at nothing, and some relics serve one ability alone.
	 */
	readonly AbilityIndex?: number
	/**
	 * Damage of the blow a raw block (`Unit.GetDamageBlock` with `isRaw`) or the share of damage
	 * the unit takes (`Unit.GetEffectiveIncomingDamage`) is asked about.
	 */
	readonly RawDamage?: number
	/**
	 * The attack damage a bonus or proc in proportion to it is taken of: the base damage for
	 * `Unit.GetAttackDamageBonus`, the `rawDamageBase` a proc reading is given.
	 */
	readonly RawDamageBase?: number
	/**
	 * Whether the hit breaks the unit before it lands - an attack ending Silver Edge's Shadow
	 * Walk: a passive the Break turns off does not take it.
	 */
	readonly Breaks?: boolean
	/** Whether the damage is an attack's: the attacker faces its target as the attack lands. */
	readonly IsAttack?: boolean
	/**
	 * Whether the spell damage asked about is an item's: a spell amplification that counts for
	 * abilities alone leaves it out (Feral Impulse's).
	 */
	readonly FromItem?: boolean
	/**
	 * The attacker's hits on the target that land before the attack asked about - none for the
	 * next to land: a proc that counts hits reads its count that many hits on (Fury Swipes,
	 * Bash of the Deep).
	 */
	readonly HitsAhead?: number
	/**
	 * Whether the attack asked about has not begun: a crit its animation would show is not shown
	 * yet, its chance is the swing's (`Modifier.SwingProc`).
	 */
	readonly Ahead?: boolean
	/**
	 * The roll the attack a block takes from is read at, for one that comes on a chance
	 * (`Modifier.BlockShare`); left out, the block counts whole.
	 */
	readonly Strength?: ATTACK_DAMAGE_STRENGTH
	/**
	 * What the game leaves out of the values a debuff-immune unit's debuffs give the property asked
	 * - debuffs (`Modifier.IsDebuff`, or buffs as well with `BuffsToo`) whose ability does not pierce
	 * the immunity (`Modifier.PiercesDebuffImmunity`). Each formula asks a property with its own
	 * filter, as the game does; without one, every value counts, on a debuff-immune unit too.
	 */
	readonly ImmuneFilter?: IModifierImmuneFilter
}

/** The values a debuff-immune unit's debuffs give that the game leaves out (`IModifierParams.ImmuneFilter`). */
declare interface IModifierImmuneFilter {
	/** Their negative values: a slow on a unit under BKB, while the speed the same debuff gives counts. */
	readonly NoNegative?: boolean
	/** Their positive values. */
	readonly NoPositive?: boolean
	/** Every value of theirs. */
	readonly None?: boolean
	/** Buffs' values as well as debuffs'. */
	readonly BuffsToo?: boolean
	/** Their values below it: an absolute speed slower than the unit's own. */
	readonly AtLeast?: number
	/** Their values above it: a base attack time longer than the unit's own. */
	readonly AtMost?: number
}
