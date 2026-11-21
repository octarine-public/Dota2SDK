// AUTO-GENERATED - do not edit.
/**
 * Jidi Pollen Bag's Pollinate: a debuff on every enemy within `debuff_radius` of its caster -
 * health restoration cut by `health_regen_loss` percent, `hp_damage` percent of maximum health
 * burnt over `debuff_duration`.
 */
declare class item_jidi_pollen_bag extends Item implements IDebuff {
	public readonly DebuffModifierName = "modifier_item_jidi_pollen_bag"
	public IsDebuff(): this is IDebuff
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The pollen deals `hp_damage` percent of the unit's maximum health over `debuff_duration`,
	 * magical, in equal ticks each `damage_interval`, the first as it lands, the last as it ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
