// AUTO-GENERATED - do not edit.
declare class modifier_faceless_void_time_dilation_slow extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * Its ability's ticks, `damage_per_stack` more for each of its stacks past the first. The server
	 * looks every 0.1 s whether a second has gone since the last, so each may come up to three server
	 * ticks late and moves those after it (`GatedTicks`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
