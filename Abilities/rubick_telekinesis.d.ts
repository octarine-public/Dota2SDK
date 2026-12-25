// AUTO-GENERATED - do not edit.
declare class rubick_telekinesis extends Ability {
	/** The point the server sends as Telekinesis's start location; invalid until it sends one. */
	public readonly StartLocation: Vector3
	/**
	 * Game time Rubick last marked where the lifted target lands - Telekinesis Land's marker
	 * (`modifier_rubick_telekinesis.LandAt`); -Infinity before.
	 */
	public LandMarkedAt: number
	/**
	 * How far from where it was taken up Telekinesis Land may set the lifted target down -
	 * `max_land_distance`, the Shard's +225 in it.
	 */
	public get MaxLandDistance(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The unit comes down whenever the lift ends, cut short too. */
	public BurstsOnRemoval(_modifier: Modifier): boolean
	public get AppliesUnitState(): bigint
}
