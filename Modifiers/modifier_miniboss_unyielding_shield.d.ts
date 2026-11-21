// AUTO-GENERATED - do not edit.
/**
 * The Tormentor's Unyielding Shield: an all damage barrier that takes every hit before its
 * health, regenerating, and that grows with game time as the server sends it.
 */
declare class modifier_miniboss_unyielding_shield extends Modifier implements IShield {
	public readonly ShieldModifierName: string
	/**
	 * The full barrier: `damage_absorb` plus `absorb_bonus_per_interval` for each
	 * `dota_tormentor_upgrade_rate` seconds of game time, as the server sends it.
	 */
	public get MaxShield(): number
	/**
	 * Barrier regenerated a second: `regen_per_second` plus `regen_bonus_per_interval` for each
	 * whole `dota_tormentor_upgrade_rate` seconds of game time, as the server sends it.
	 */
	public get ShieldRegen(): number
	/**
	 * Damage the barrier still takes: {@link MaxShield} less the damage it has taken and not
	 * regenerated yet, as the server last sent it.
	 */
	public get CurrentShield(): number
	public IsShield(): this is IShield
}
