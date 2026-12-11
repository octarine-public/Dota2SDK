// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's Rocket Barrage: cast at nothing, it fires at what is within `radius` of
 * Gyrocopter. While its owner holds Rocket Rig ({@link Rig}) it is cast at the ground within the
 * relic's range instead, where a turret fires it within `radius` of itself.
 */
declare class gyrocopter_rocket_barrage_dc extends Ability {
	/** The Rocket Rig among its owner's relics; `undefined` without one. */
	public get Rig(): Nullable<item_dark_carnival_relic_rocket_rig>
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	public GetBaseAOERadiusForLevel(level: number): number
	/** The Rocket Rig's range while its owner holds one; none without it. */
	public GetBaseCastRangeForLevel(level: number): number
}
