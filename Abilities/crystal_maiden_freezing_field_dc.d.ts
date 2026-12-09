// AUTO-GENERATED - do not edit.
/** The Dark Carnival's {@link crystal_maiden_freezing_field}, with its own values. */
declare class crystal_maiden_freezing_field_dc extends crystal_maiden_freezing_field {
	/**
	 * With the Arctic Coat relic the field is cast at a point, though the data keeps it a channel
	 * with no target: the game takes no other cast of it, and Crystal Maiden does not channel it
	 * but stays where she stands while it lasts ({@link IsSteering}).
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/**
	 * Whether a field cast with the Arctic Coat goes on now: Crystal Maiden stays where she stands,
	 * and a move order of hers steers the field toward its point at the relic's `center_move_speed`.
	 */
	public get IsSteering(): boolean
	/** The Arctic Coat relic's `cast_range` while Crystal Maiden wears it, else the data's range. */
	public GetBaseCastRangeForLevel(level: number): number
}
