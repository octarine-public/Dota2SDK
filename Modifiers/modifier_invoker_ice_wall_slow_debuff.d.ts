// AUTO-GENERATED - do not edit.
declare class modifier_invoker_ice_wall_slow_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * The wall's burn: `damage_per_second` over each `tick_interval` from the moment it was laid,
	 * renewed while the unit stands in the wall and kept for `slow_duration` after. The Ice Wall of
	 * Ghost Walk on the unit takes its place.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/** The glacier's root on a unit that stood in it for `root_delay`: `root_damage`, once a stay. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	/** Notes a stay begun anew: the bearer walked off and back in before the slow wore off. */
	public PostDataUpdate(): void
}
