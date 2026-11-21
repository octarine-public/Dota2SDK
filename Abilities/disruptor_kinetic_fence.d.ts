// AUTO-GENERATED - do not edit.
/**
 * Kinetic Fence, of Aghanim's Shard: a wall cast along a vector, centred on its first point, its
 * length along the way to the second. It rises `ActivationDelay` after the cast, and enemies do not
 * cross it while it stands.
 */
declare class disruptor_kinetic_fence extends Ability {
	/** How long the wall is, end to end. */
	public get Length(): number
	/**
	 * Whether an enemy touching the wall is struck by Electromagnetic Repulsion, its knockback cut
	 * by `shard_touch_knockback_pct` (`strike_on_touch`, Aghanim's Shard) - a unit once in
	 * `shard_touch_interval` (`modifier_disruptor_electromagnetic_repulsion_touch_lockout`).
	 */
	public get StrikesOnTouch(): boolean
	public GetBaseActivationDelayForLevel(level: number): number
}
