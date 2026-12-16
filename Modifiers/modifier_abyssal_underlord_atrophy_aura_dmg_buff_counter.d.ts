// AUTO-GENERATED - do not edit.
/**
 * Atrophy Aura's tally of the damage it gives, as its stacks: the damage itself comes from
 * `modifier_abyssal_underlord_atrophy_aura_creep_buff`, `_hero_buff` and `_hero_permanent_buff`.
 * With `cleave_damage_pct` it makes Underlord's attacks cleave, farther with each stack.
 */
declare class modifier_abyssal_underlord_atrophy_aura_dmg_buff_counter extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	/**
	 * The cleaves of Underlord's swings at another unit that catch `victim` within `horizon`
	 * seconds (`Unit.CleaveBlows`): `cleave_damage_pct` of his attack, `cleave_distance_base` and
	 * `cleave_distance_per_stack` a stack far, `cleave_starting_width` to each side widening by
	 * 2 × distance × tan(90° − `cleave_angle`); none while he is broken or `cleave_damage_pct` is 0.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
}
