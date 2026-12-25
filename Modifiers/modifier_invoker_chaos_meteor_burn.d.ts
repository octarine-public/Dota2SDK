// AUTO-GENERATED - do not edit.
/**
 * Chaos Meteor's burn: `burn_dps` a second for `burn_duration`, one of its own from every touch of
 * the rolling meteor. A unit lifted out of reach takes nothing, the burn still on it.
 */
declare class modifier_invoker_chaos_meteor_burn extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** The burn's own ticks, not the meteor's contacts (`invoker_chaos_meteor.BurnOverTime`). */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/**
	 * The contacts after the last one, each `damage_interval` on, while a meteor that struck the bearer
	 * already still rolls over where it stands.
	 */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public IsDebuff(): this is IDebuff
}
