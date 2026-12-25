// AUTO-GENERATED - do not edit.
/**
 * Berserker's Blood: a passive that Aghanim's Shard makes a cast at nothing as well: a basic
 * dispel of Huskar at once for `activation_healthcost_pct` of his current health, given back with
 * more for each debuff taken off `activation_delay` later (`modifier_huskar_cauterize_delay`). The
 * data keeps it a passive with the Shard too; the game takes the cast all the same. Without the
 * Shard it is no cast.
 */
declare class huskar_berserkers_blood extends Ability implements IHealthCost {
	/** As it is cast with the Shard, at nothing and on the move: the data names the passive alone. */
	public BehaviorOf(_data: AbilityData): DOTA_ABILITY_BEHAVIOR
	/** The cast with the Shard (`BehaviorOf`); the data's passive without it. */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** Cast with the Shard only; without it, the passive alone. */
	public get CanBeUsable(): boolean
	/** Its cast lays a basic dispel on Huskar at once; only the heal waits for the delay. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	public IsHealthCost(): this is IHealthCost
	/** The share of his current health it takes, cut by his magic resistance as his spears' is. */
	public get HealthCost(): number
	public GetMaxCooldownForLevel(level: number): number
}
