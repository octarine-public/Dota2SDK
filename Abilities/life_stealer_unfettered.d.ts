// AUTO-GENERATED - do not edit.
/**
 * Unfettered: Lifestealer resists statuses and magic for `duration` - a buff on himself, cast at
 * nothing and at once, under a stun too (`IGNORE_PSEUDO_QUEUE`).
 */
declare class life_stealer_unfettered extends Ability {
	/** Its buff gives Lifestealer `status_resist` percent: a hold landing under it is that much shorter. */
	public StatusResistanceOn(_target: Unit): number
	/** The buff stands `duration`. */
	public GuardDuration(_target: Unit): number
}
