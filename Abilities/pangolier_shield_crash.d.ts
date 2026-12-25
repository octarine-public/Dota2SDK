// AUTO-GENERATED - do not edit.
/**
 * Shield Crash hops `jump_horizontal_distance` along Pangolier's facing in `jump_duration`.
 * Rolling, in Rolling Thunder or Rollup, he hops for `jump_duration_gyroshell` and takes no step
 * of his own, but the roll keeps carrying him through the hop, his turning frozen: he lands that
 * long at the roll's speed ahead.
 */
declare class pangolier_shield_crash extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The hop, a server tick short of its duration: it takes its first step in the tick it begins. */
	public GetBaseActivationDelayForLevel(level: number): number
	/**
	 * The hop lands its `Range` ahead, along his facing, and the crash goes off there - rolling,
	 * about 412 ahead (0.75 s at 550): a target behind him is out of it.
	 */
	public get LandsAhead(): number
	public GetBaseRangeForLevel(level: number): number
}
