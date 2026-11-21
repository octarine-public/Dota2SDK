// AUTO-GENERATED - do not edit.
declare class lich_chain_frost extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/** How fast the orb flies on from one unit to the next: slower than to the first (`Speed`). */
	public get BounceSpeed(): number
	/**
	 * The orb's flight to the unit it is cast at (`initial_projectile_speed`): the bounces after it
	 * fly slower (`BounceSpeed`).
	 */
	public GetBaseSpeedForLevel(level: number): number
}
