// AUTO-GENERATED - do not edit.
/**
 * A modifier that gives its parent pip health, as couriers, wards and Nether Ward have: no damage
 * hurts the parent, each attack takes a share of a pip off it instead ({@link GetAttackHitDamage}),
 * and its health bar shows the pips ({@link HealthBarPips}). An attack of a hero, Roshan, a tower
 * or the fountain takes a whole pip, any other (an illusion's, a creep's) `MinorHitShare` of
 * one, and a melee hero's `FragileHitPips` on a fragile unit. Spells do hurt some of the Dark
 * Carnival's units with pips, its zombies among them.
 */
declare class AttackCountModifier extends Modifier {
	/**
	 * HP of one pip on a unit whose data names no count of pips: a courier and a ward have 8 HP for
	 * their 2 pips, Nimbus 32 for its 8, a Proximity Mine 4 for its one.
	 */
	public static readonly PipHealth = 4
	/** Share of a pip an attack takes when it is no hero's, Roshan's, a tower's or the fountain's. */
	public static readonly MinorHitShare = 0.25
	/** Pips a melee hero's attack takes off a fragile unit (`modifier_fragile_pips`). */
	public static readonly FragileHitPips = 2
	/**
	 * Pips of the parent's health bar, 0 without a parent: the count its data names
	 * (`DataPips`), its max HP over `PipHealth` rounded down when it names none.
	 */
	public get HealthBarPips(): number
	/**
	 * HP an attack of `attacker`'s takes off the parent: a share of one pip, the parent's max HP
	 * over its pips.
	 * @example
	 * const hits = Math.ceil(unit.HP / courierBuff.GetAttackHitDamage(hero))
	 */
	public GetAttackHitDamage(attacker: Unit): number
}
