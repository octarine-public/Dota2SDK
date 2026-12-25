// AUTO-GENERATED - do not edit.
/**
 * Celestial Flare on an enemy whose disable by Starforge's bearer ended: slowed `slow_pct` percent
 * and burning `burn_per_second` each `passive_burn_interval`.
 */
declare class modifier_item_starforge_frostfire_burn extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * The burn: `burn_per_second` each `passive_burn_interval` for `passive_debuff_duration`, the
	 * first a tick after it comes, the last as it ends; one
	 * laid again leaves its ticks where they were.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
