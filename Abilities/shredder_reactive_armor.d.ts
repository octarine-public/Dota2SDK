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
	/** As it is cast with the Scepter, at nothing with no cast point: the data names the passive alone. */
	public BehaviorOf(_data: AbilityData): DOTA_ABILITY_BEHAVIOR
	/** The cast with the Scepter (`BehaviorOf`); the data's passive without it. */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** Cast with the Scepter only; without it, the passive alone. */
	public get CanBeUsable(): boolean
	/** The shield keeps `initial_shield` damage of any type off Timbersaw as it comes up, and grows after. */
	public BarrierOn(_target: Unit): number
	/** The shield stands its `duration`. */
	public GuardDuration(_target: Unit): number
	/** Radius of the blast: `explosion_radius`. */
	public get StrikeRadius(): number
	/** The shield blows up on the enemy heroes round Timbersaw as it ends. */
	public get StrikesEnemies(): boolean
	/** The shield blows up as it ends: its `duration` after the cast. */
	public ThreatLead(distance: number, hull?: number): number
}
