// AUTO-GENERATED - do not edit.
/**
 * Snowball: Tusk rolls up for `snowball_windup`, or until `tusk_launch_snowball` launches it
 * early, then at the target. Every ally rolled in with him (`Friendly`) adds `snowball_speed_bonus`
 * to the roll and `stun_duration_bonus` to the stun.
 */
declare class tusk_snowball extends Ability implements INuke {
	public get AppliesUnitState(): bigint
	/**
	 * The allies rolled into the snowball with Tusk: the units carrying its
	 * `modifier_tusk_snowball_movement_friendly`. Each adds `snowball_speed_bonus` to the roll's
	 * speed, `snowball_damage_bonus` to its damage and `stun_duration_bonus` to its stun.
	 */
	public readonly Friendly: Unit[]
	public IsNuke(): this is INuke
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetRawDamage(target: Unit): number
}
