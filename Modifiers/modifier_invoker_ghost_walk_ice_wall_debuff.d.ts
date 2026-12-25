// AUTO-GENERATED - do not edit.
/**
 * Ice Wall's burn round Invoker in Ghost Walk, with Aghanim's Shard: his Ice Wall's times
 * `ice_wall_damage_multiplier`.
 */
declare class modifier_invoker_ghost_walk_ice_wall_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** Ice Wall's burn of a unit touched (`invoker_ice_wall.TouchOverTime`), harder by the multiplier. */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
}
