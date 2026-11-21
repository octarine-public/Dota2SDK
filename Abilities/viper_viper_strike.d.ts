// AUTO-GENERATED - do not edit.
declare class viper_viper_strike extends Ability {
	public get ProjectileAttachment(): string
	/**
	 * Viper Strike deals its damage only as it ticks: `damage` every 1.01 s, the first as it lands,
	 * the last before it ends. The 1.01 s is the server's own, not the data's, which gives `damage`
	 * a second. The target's status resistance shortens it.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseSpeedForLevel(level: number): number
	/** Its first tick lands before its Break (`does_break`). */
	public get HitBeforeBreak(): boolean
}
