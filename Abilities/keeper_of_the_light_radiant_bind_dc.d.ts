// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's Solar Bind: the enemies within `radius` of a point lose `magic_resistance`
 * and slow down the more the farther they walk, for `duration`.
 */
declare class keeper_of_the_light_radiant_bind_dc extends Ability implements IDebuff {
	public readonly DebuffModifierName = "modifier_keeper_of_the_light_radiant_bind"
	public IsDebuff(): this is IDebuff
	public GetBaseAOERadiusForLevel(level: number): number
}
