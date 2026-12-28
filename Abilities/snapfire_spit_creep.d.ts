// AUTO-GENERATED - do not edit.
declare class snapfire_spit_creep extends Ability {
	/** The unit Gobble Up put in her belly. */
	public get NeedsAnchor(): boolean
	public GetBaseSpeedForLevel(level: number): number
	/** The unit spat out strikes as a glob of Mortimer Kisses does: its `damage_per_impact`; none without it. */
	public GetBaseDamageForLevel(_level: number): number
	/** Its data times the lob (`GetTravelTime`). */
	public get TimesFlight(): boolean
	public GetTravelTime(from: Vector3, to: Vector3): number
	/** Over level ground, whoever stands there. */
	public FlightTo(distance: number, _hull: number): number
	/**
	 * A circle, not a line: the unit is lobbed to the point it was spat at and strikes and stuns
	 * around it there.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
