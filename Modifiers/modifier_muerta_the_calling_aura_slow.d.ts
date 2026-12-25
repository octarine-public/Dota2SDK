// AUTO-GENERATED - do not edit.
/** The Calling's aura on an enemy in or near its ring: it says where the ring stands. */
declare class modifier_muerta_the_calling_aura_slow extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * The revenants that pass through the bearer within `horizon` seconds where it stands, for as
	 * long as it stays within `hit_radius` of there: they circle the point evenly spread,
	 * `dead_zone_distance` and `hit_radius` from it, the first setting out `rotation_initial`
	 * radians from north, speeding up from `speed_initial` to `speed_max` radians a second, and
	 * hurt a unit as they come within `hit_radius` of it.
	 */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
