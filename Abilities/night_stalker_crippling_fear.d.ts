// AUTO-GENERATED - do not edit.
declare class night_stalker_crippling_fear extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The fear burns the units within `radius` of Night Stalker while it lasts, `duration_night` at
	 * night and `duration_day` by day: `dps` over each `tick_rate`, the first a tick after it
	 * begins or the unit comes in. It goes on half a second after a unit walks out, its debuff's half second, which is
	 * not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** It silences whoever is near him until it ends. */
	public StandsFor(_states: bigint): number
	public get AppliesUnitState(): bigint
}
