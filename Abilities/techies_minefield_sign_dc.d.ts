// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's Minefield Sign, planted at Techies' feet: `activation_delay` later the
 * ground within `aura_radius` deals `move_damage` to an enemy for every `move_distance` units it
 * moves there, for `minefield_duration`.
 */
declare class techies_minefield_sign_dc extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
