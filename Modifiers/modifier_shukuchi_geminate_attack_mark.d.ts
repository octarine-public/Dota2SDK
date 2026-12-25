// AUTO-GENERATED - do not edit.
/**
 * Shukuchi's mark with the Shard: a Geminate attack of Weaver comes at its bearer
 * `shukuchi_attack_delay` after Shukuchi ends, from `shukuchi_attack_mark_radius` at most.
 */
declare class modifier_shukuchi_geminate_attack_mark extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** That attack, until it is launched; its projectile tells of it then. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
}
