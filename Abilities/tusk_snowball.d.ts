// AUTO-GENERATED - do not edit.
/**
 * Snowball: Tusk rolls up for `snowball_windup`, or until `tusk_launch_snowball` launches it
 * early, then at the target. Every ally rolled in with him (`Friendly`) adds `snowball_speed_bonus`
 * to the roll and `stun_duration_bonus` to the stun. From the roll-up till the roll ends Tusk is
 * invulnerable, immune to spells and out of the game: a guard of his own cast at an enemy.
 */
declare class tusk_snowball extends Ability implements INuke {
	public get AppliesUnitState(): bigint
	/** The stun is the target's, though the snowball's guard is Tusk's own (`StatesOnCaster`). */
	public get HitUnitState(): bigint
	/** In the snowball Tusk is invulnerable, immune to spells and out of the game. */
	public get GuardUnitState(): bigint
	/** The guard (`GuardUnitState`) is Tusk's own, cast at an enemy (`StatesTargetOf`). */
	public get StatesOnCaster(): boolean
	/**
	 * Tusk stays in the snowball for its windup at the least, the roll after it on top:
	 * `snowball_windup` less the tenth of a second the roll-up takes off it.
	 */
	public GuardDuration(_target: Unit): number
	/** The launch ends the windup: the guard is over as the roll reaches its target. */
	public GuardBrokenBy(order: ExecuteOrder): boolean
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
