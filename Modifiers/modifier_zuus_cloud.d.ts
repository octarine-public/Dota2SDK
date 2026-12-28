// AUTO-GENERATED - do not edit.
/**
 * Nimbus: the cloud strikes the enemy closest to it within `cloud_radius` with Lightning Bolt as
 * soon as `cloud_bolt_interval` has passed since its last strike. Its parent's pips are
 * `tooltip_fragile_pips` of `zuus_cloud`.
 */
declare class modifier_zuus_cloud extends AttackCountModifier {
	public get IsPurgable(): boolean
	/** Notes that the cloud struck at the game time `time`. */
	public Struck(time: number): void
	/** Its next strike, once it has recharged from the last; the tick after it forms for a cloud not seen to strike. */
	public get StrikesAt(): number
	/** Recharged, it strikes whoever comes. */
	public get StrikeWaits(): boolean
	/** It strikes one unit: the closest it may, no other while that is in its reach. */
	public MayStrike(unit: Unit): boolean
}
