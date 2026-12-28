// AUTO-GENERATED - do not edit.
/**
 * Dream Coil: it hurts the heroes it catches for `coil_initial_damage` as it is laid and tethers
 * them, stunning none; the coil itself hurts none after, only one that breaks away from it
 * (`modifier_puck_coiled`).
 */
declare class puck_dream_coil extends Ability implements INuke {
	/** It tethers the units it catches; one that breaks away is stunned for `coil_stun_duration`. */
	public get AppliesUnitState(): bigint
	public IsNuke(): this is INuke
	/**
	 * The coil catches the heroes within `coil_radius` of its point; `coil_break_radius` is only how
	 * far one caught may go before it breaks: placed by that, a coil laid for several heroes misses them.
	 */
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
