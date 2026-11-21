// AUTO-GENERATED - do not edit.
declare class item_ogre_seal_totem extends Item {
	public get CastRange(): number
	/**
	 * The totem's `max_bounces`: its `CastRange` and `Range` are that many leaps of
	 * `leap_distance`, with its owner's cast range bonus.
	 */
	public get MaxBounces(): number
	public get Range(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetHitTime(unit: Unit | Vector3, movement?: boolean, directionalMovement?: boolean, currentTurnRate?: boolean): number
}
