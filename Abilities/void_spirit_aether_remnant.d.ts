// AUTO-GENERATED - do not edit.
declare class void_spirit_aether_remnant extends Ability implements INuke {
	public get SkillShotType(): ESkillShotType
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** None: the running remnant harms nothing on its way, the one it becomes does. */
	public get ProjectileRadius(): number
	/**
	 * For a remnant standing where the effect starts, the gaze it pulls the first hero in: a line of
	 * `remnant_watch_radius` ahead the way it faces, `activation_delay` after it stands up.
	 */
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	public get AppliesUnitState(): bigint
	public get Range(): number
	/**
	 * How far ahead of the remnant, the way its vector points, its gaze reaches: a hero in it once
	 * it is up is pulled - one behind it, or under it, is not: cast at the target's point, the way
	 * on from the caster, it pulls nothing; short of it, pointing at it, it pulls it.
	 * @example
	 * const start = enemy.Position.Extend2D(hero.Position, remnant.WatchDistance / 2)
	 * hero.CastVectorTargetPosition(remnant, start, enemy.Position)
	 */
	public get WatchDistance(): number
}
