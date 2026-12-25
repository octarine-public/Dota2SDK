// AUTO-GENERATED - do not edit.
/** The burn and the slow of Snapfire's pools of firespit, one for all the pools of an ability. */
declare class modifier_snapfire_magma_burn_slow extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public get IsDamageOverTime(): boolean
	/**
	 * The burn: `burn_damage` a second in ticks a `burn_interval` apart, the first as it is laid; a pool
	 * renewing it leaves the ticks' times as they were.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public IsDebuff(): this is IDebuff
}
