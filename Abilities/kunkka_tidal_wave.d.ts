// AUTO-GENERATED - do not edit.
declare class kunkka_tidal_wave extends Ability {
	public get SkillShotType(): ESkillShotType
	/** The wave hits when its front passes, along its whole width. */
	public get FlatFront(): boolean
	/**
	 * The wave takes a unit whose middle is 100 ahead of the point the game reports: this far ahead
	 * runs its front, the unit's hull and half a tick of its way make up the rest.
	 */
	public get FrontLead(): number
	/** How far the wave travels: it starts one radius behind the caster and runs past the cast range. */
	public get Range(): number
	/** How far behind the caster the wave starts: the radius the key values give it. */
	public get StartBehind(): number
	/** It comes from behind him (`StartBehind`): even a unit beside him it takes a second later. */
	public get TimesFlight(): boolean
	/** From where it starts till its front takes the unit, the first step taken as it sets out. */
	public FlightTo(distance: number, hull: number): number
	/**
	 * How far to the side of its axis the wave hits, which is not the radius the key values give
	 * it.
	 */
	public GetBaseAOERadiusForLevel(_level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/**
	 * The wave runs from behind the caster toward the point cast at for its travel distance, its
	 * hitting front in the lead. The way is the caster's to the point: the prediction names a cast
	 * direction for a vector cast only.
	 */
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
}
