// AUTO-GENERATED - do not edit.
/**
 * The cold of Ice Shards on an enemy near a shard, with Tusk's talent for it: the slow, and
 * `aghs_shard_damage` each second.
 */
declare class modifier_tusk_frozen_sigil extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** The first tick a second after the unit comes near, then each second it stays, while the shards stand. */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
}
