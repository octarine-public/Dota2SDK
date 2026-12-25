// AUTO-GENERATED - do not edit.
/**
 * Fade Bolt: it strikes the unit it is cast at, then every `jump_delay` the nearest enemy within
 * `radius` of the last one that it has not struck yet, for `jump_damage_reduction_pct` percent less
 * each time, till none is left.
 */
declare class rubick_fade_bolt extends Ability implements INuke {
	public IsNuke(): this is INuke
	public get JumpDelay(): number
	public get JumpRadius(): number
	/** As many jumps as Rubick's other enemies stand within a jump of his cast range. */
	public get JumpCount(): number
	public JumpDamageShare(hop: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
