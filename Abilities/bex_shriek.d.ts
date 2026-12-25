// AUTO-GENERATED - do not edit.
/**
 * Shriek: a channel in which Bex shrieks `projectile_count` waves the way he faces, each a circle
 * whose radius grows from `projectile_width_start` to `projectile_width_end`, flying at
 * `projectile_speed` as far as the cast range, `damage` to each enemy it passes. Any other cast
 * ends it. In The Howling Mass the waves go round Bex as far as `radial_blast_radius`
 * (`IsRadial`), cast at nothing with no channel (`AbilityBehaviorMask`). Unseen, he is told by the
 * particle of the channel: its waves are the threat (`GetParticleShapeTimeline`).
 */
declare class bex_shriek extends Ability implements INuke {
	/** How far ahead of Bex the waves leave him: his mouth. The ability's data does not say. */
	public static readonly MouthAhead = 60
	public IsNuke(): this is INuke
	/**
	 * In The Howling Mass a cast at nothing, no channel: the game drops an order at a point there
	 * and takes one at nothing, which lays `modifier_bex_shriek_radial` on Bex and starts the
	 * cooldown at once, his channel untouched.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/**
	 * Whether he shrieks now: a channel, or `modifier_bex_shriek` on him. The game shows no channel
	 * of it and shrieks the waves while that modifier lasts. A walk keeps the waves going; another
	 * cast ends them.
	 */
	public get IsChanneling(): boolean
	/**
	 * Degrees a second Bex turns while he shrieks: `turn_rate`. A move order turns him toward its
	 * point that slowly, and the waves follow his facing.
	 */
	public get TurnRate(): number
	/** Seconds of shrieking left: what remains of `modifier_bex_shriek` on Bex, 0 while he is silent. */
	public get ShriekLeft(): number
	/**
	 * The widest angle, in radians, off Bex's facing at which the waves still touch a unit of hull
	 * `hull` standing `distance` from him: the cone their growing circles sweep, or close to him
	 * the first circle round his mouth. The cast range is not counted: `WaveFlight` toward the
	 * unit tells whether the waves get that far.
	 * @example
	 * const off = Math.abs(angleToEnemy - bex.RotationRad)
	 * const struck = Math.min(off, Math.PI * 2 - off) <= shriek.CoverAngle(distance, enemy.HullRadius)
	 */
	public CoverAngle(distance: number, hull: number): number
	/** Whether the waves go round Bex: he is in The Howling Mass. */
	public get IsRadial(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	public get EndRadius(): number
	public GetBaseSpeedForLevel(level: number): number
	/** Seconds between two waves: the shriek's length over one less than `projectile_count`. */
	public get WaveEvery(): number
	/** Each wave strikes on its own: the next `WaveEvery` after the one before it. */
	public get PassStrikesEvery(): number
	/** The madness each wave builds on an enemy it strikes (`bex_madness`): `madness`. */
	public get MadnessPerWave(): number
	/** One wave's damage: `damage`. */
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The waves: `projectile_count` of them, the first as the shriek begins and the last as it
	 * ends, `damage` each to an enemy they pass. In The Howling Mass each strikes every enemy
	 * within `radial_blast_radius` at once, `radial_blast_penalty` percent weaker.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * Seconds a wave Bex shrieks at `from` the way `forward` points takes to reach a unit of hull
	 * `hull` at `at`, leaving `MouthAhead` of him: its radius grows with the way it has flown, so
	 * it touches the unit before its middle gets there. `Infinity` for a unit the waves pass by.
	 * @example
	 * const flies = shriek.WaveFlight(bex.Position, bex.Forward, enemy.Position, enemy.HullRadius)
	 */
	public WaveFlight(from: Vector3, forward: Vector3, at: Vector3, hull: number): number
}
