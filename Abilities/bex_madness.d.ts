// AUTO-GENERATED - do not edit.
/**
 * Madness: Bex's innate. His hits and spells build madness on an enemy
 * (`modifier_bex_madness_tracker`), and at `max_madness` it goes mad for `debuff_duration`
 * (`modifier_bex_madness_debuff`): muted and silenced, it attacks an ally by it or, with none,
 * itself, `attack_speed` faster. Each such attack lands `attack_damage_pct` percent of its attack
 * damage and `bonus_magic_damage` on what it hits.
 */
declare class bex_madness extends Ability {
	/**
	 * Seconds past `fake_self_attack_lifetime` an attack a mad unit launched at itself lands at
	 * the latest: it flies back to the unit from ahead of it, sooner as the unit walks to meet it.
	 */
	public static readonly SelfHitLate: number
	/** The madness that drives a unit mad: `max_madness`. */
	public get MaxMadness(): number
	/** Seconds a unit stays mad: `debuff_duration`. */
	public get MadFor(): number
	/**
	 * Seconds between the attacks `unit` launches while mad, `attack_speed` faster than now;
	 * `Infinity` for a unit with no base attack time.
	 */
	public AttackEvery(unit: Unit): number
	/** Seconds from the start of an attack `unit` makes while mad to its launch. */
	public AttackPointOf(unit: Unit): number
	/**
	 * What an attack `unit` launches at itself while mad lands on it: `bonus_magic_damage` and
	 * `attack_damage_pct` percent of its own attack through its own armor.
	 */
	public SelfHitOn(unit: Unit): number
	/**
	 * Adds to `out` the blow of an attack `unit` launches at itself at game time `launched` while
	 * mad: `SelfHitOn`, landing `fake_self_attack_lifetime` after at the soonest and
	 * `SelfHitLate` past that at the latest.
	 */
	public SelfHit(out: IncomingDamageEntry[], unit: Unit, launched: number): void
}
