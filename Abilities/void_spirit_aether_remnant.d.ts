// AUTO-GENERATED - do not edit.
/**
 * Aether Remnant: a remnant runs to the point and stands there, and pulls in the first hero its gaze
 * falls on, `remnant_watch_distance` the way its vector points. With the Shard a second gaze turns
 * round it, `rotation_speed` degrees a server tick, read off its particle.
 */
declare class void_spirit_aether_remnant extends Ability implements INuke {
	public get SkillShotType(): ESkillShotType
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** It looks out each `think_interval` alone: it may take a unit in its gaze that much after it is up. */
	public get WindsUpFor(): number
	/** It watches for the first to come into its gaze until it goes - nothing more once it took one its pull does not hold. */
	public StandsFor(states: bigint): number
	/** None: the running remnant harms nothing on its way, the one it becomes does. */
	public get ProjectileRadius(): number
	/**
	 * For a remnant standing where the effect starts, the gaze it pulls the first hero in, the way it
	 * faces, `activation_delay` after it stood up.
	 */
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	public get AppliesUnitState(): bigint
	public get Range(): number
	/**
	 * How far ahead of the remnant, the way its vector points, its gaze reaches: a hero in it once
	 * it is up is pulled - one behind it, or under it, is not: cast at the target's point, the way
	 * on from the caster, it pulls nothing; short of it, pointing at it, it pulls it (`VectorStart`).
	 */
	public get WatchDistance(): number
	/** `WatchDistance` short of `at`, or at the caster nearer him: the remnant runs the shortest way that has the unit in its gaze. */
	public VectorStart(from: Vector3, at: Vector3): Nullable<Vector3>
}
