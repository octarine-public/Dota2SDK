// AUTO-GENERATED - do not edit.
declare class modifier_dark_seer_surge_trail extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * The trail strikes a unit on it each `trail_damage_interval` from the moment it steps on,
	 * `trail_damage` a second, magical though the data names no type, while the trail lasts
	 * (`trail_duration`) and for its debuff's time, a second, after it goes or the unit walks off;
	 * the last as that ends. The trail renews the debuff as the unit goes over it, and its ticks
	 * keep the times of the first.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
