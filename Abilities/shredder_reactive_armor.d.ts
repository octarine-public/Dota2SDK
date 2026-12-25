// AUTO-GENERATED - do not edit.
/**
 * Reactive Armor: a passive of stacks of armor and regeneration - with the Scepter, cast at nothing
 * as well: a shield on Timbersaw for `duration`, growing the more enemies stand within its
 * radius, that blows up around him as it ends (`modifier_shredder_reactive_armor_bomb`).
 */
declare class shredder_reactive_armor extends Ability implements IShield {
	public readonly ShieldModifierName = "modifier_shredder_reactive_armor_bomb"
	/** A shield only cast with the Scepter: without it, a passive. */
	public IsShield(): this is IShield
	public GetBaseAOERadiusForLevel(level: number): number
	/** The shield blows up whenever it ends, taken off before its time too. */
	public BurstsOnRemoval(_modifier: Modifier): boolean
	public GetRawDamage(_target: Unit): number
	/**
	 * With the Scepter it is cast at nothing and no passive: the data keeps `PASSIVE` on it, which
	 * this takes off for `NO_TARGET`.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
}
