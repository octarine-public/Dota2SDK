// AUTO-GENERATED - do not edit.
declare class snapfire_gobble_up extends Ability {
	/** The data calls its targets custom: a unit of her side; the game turns an enemy hero down. */
	public TargetTeamOf(): DOTA_UNIT_TARGET_TEAM
	/** A hero or a creep. */
	public TargetTypeOf(): DOTA_UNIT_TARGET_TYPE
	/** In her belly the unit is invulnerable and out of the game, and can do nothing. */
	public get AppliesUnitState(): bigint
	/** Another unit of her side, never Snapfire herself. */
	public get MayAimAtCaster(): boolean
	/** The states are the swallowed unit's, one of her side: an enemy takes none. */
	public get HitUnitState(): bigint
}
