// AUTO-GENERATED - do not edit.
/**
 * Engorge: The Howling Mass's own spell. Bex swallows the enemies within `radius` for
 * `engorge_duration`, stunned, invulnerable and out of the game inside him under
 * `modifier_bex_engorge_victim`, then spits them out with `engorge_damage` and a knockback.
 */
declare class bex_engorge extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
