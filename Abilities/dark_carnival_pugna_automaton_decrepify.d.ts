// AUTO-GENERATED - do not edit.
/**
 * The Pugna Automaton's Decrepify: as the cast goes off, `wave_count` waves of projectiles fly
 * out of him `wave_interval` apart, each striking the enemies within `projectile_radius` of its
 * path and decrepifying them. Each projectile reaches `PredictionSDK.Threats` as a line once it
 * flies. Before that the cast reaches it as the disc round him that every wave strikes whole
 * (`AOERadius`), once a wave from the cast point on (`PulseShapeTimeline`): a unit standing by
 * him has to be out of it before the first wave, and stays out until the last has gone.
 */
declare class dark_carnival_pugna_automaton_decrepify extends Ability {
	/** A projectile hits with `projectile_radius`. */
	public get ProjectileRadius(): number
	/** The waves spread out of where he stood as the cast went off. */
	public get SpreadsFromCaster(): boolean
	/**
	 * How far out a wave leaves no gap a unit could stand in: its `projectile_count` paths fan out
	 * evenly, so within `projectile_radius / sin(π / projectile_count)` of him every spot lies
	 * within a projectile's reach of a path, whichever way the wave is turned.
	 */
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The waves after the first, which lands as the blow, `wave_interval` apart. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** One strike of the disc a wave, from the moment the cast goes off. */
	public GetShapeTimeline(input: PredictionInput, _output: PredictionOutput): IShapeTimeline
}
