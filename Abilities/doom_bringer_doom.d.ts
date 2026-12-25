// AUTO-GENERATED - do not edit.
declare class doom_bringer_doom extends Ability {
	/** Nothing heals a doomed unit, for as long as Doom lasts. */
	public StopsHealingFor(target: Unit): number
	/**
	 * Doom deals its damage only as it ticks: `damage` each second, the first as it lands, the last
	 * as it ends. The second between ticks is the server's own, not the data's, which gives
	 * `damage` a second. The target's status resistance shortens Doom but keeps every tick, closer
	 * together.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Silence, and with the talent (`does_mute`) no items either. */
	public get AppliesUnitState(): bigint
	/** Its first tick lands before its Break. */
	public get HitBeforeBreak(): boolean
}
