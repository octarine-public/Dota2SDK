// AUTO-GENERATED - do not edit.
/**
 * A stack of Curse of the Oldgrowth one attacker laid: it slows its parent by `slow` percent and
 * burns it for its own duration; one laid by anyone but Nature's Prophet himself (a treant, an
 * illusion) by `treant_slow` and `treant_damage_per_second`.
 */
declare class modifier_furion_curse_of_the_forest_instance extends Modifier implements IDebuff {
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** Its ability's ticks; the weaker stack deals `treant_damage_per_second` instead. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
