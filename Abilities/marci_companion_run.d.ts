// AUTO-GENERATED - do not edit.
/**
 * Rebound: Marci runs at the unit it is cast at (`move_speed`), bounces off it along the vector's
 * way, `max_jump_distance` at most, and lands with a stun around her (`landing_radius`). The unit
 * is another of her side, never Marci herself, and with the Shard (`can_jump_off_allies`) an
 * enemy too: without it an order at an enemy does not go. Once she is off the unit, where and when
 * she lands is read off her arc.
 */
declare class marci_companion_run extends Ability implements INuke {
	/**
	 * Whether she may bounce off an enemy, as the Shard lets her: the data names it
	 * `can_jump_off_allies`. Without it an order at an enemy does not go.
	 * @example
	 * if (rebound.JumpsOffEnemies) {
	 * 	// bounce off the target itself
	 * }
	 */
	public get JumpsOffEnemies(): boolean
	/** How far past the unit it is cast at she lands at most. */
	public get MaxJumpDistance(): number
	/**
	 * Seconds of her arc from the unit she bounces off to where she lands, the lob up to
	 * `min_height_above_highest` and down at `max_acceleration`: about 0.52 s, whether she lands by
	 * the unit or 300 past it. The stun is judged as she lands.
	 */
	public get HomingTime(): number
	public TargetTeamOf(data: AbilityData): DOTA_UNIT_TARGET_TEAM
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** The projectile it flies at the unit is her run: she strikes only where she lands after it. */
	public get ThrowsForShow(): boolean
	/** She lands past the unit she bounces off, the stun round her. */
	public get StrikesEnemies(): boolean
	/** She strikes as she lands: her arc (`HomingTime`) after she gets to the unit. */
	public ThreatLead(distance: number, hull?: number): number
}
