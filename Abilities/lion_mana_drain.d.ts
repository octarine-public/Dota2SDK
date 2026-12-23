// AUTO-GENERATED - do not edit.
/**
 * Mana Drain: Lion channels it on an enemy, or on an ally he gives mana to. With the Shard he is
 * immune to debuffs meanwhile: a guard of his own cast at the nearest unit with mana, either side's.
 */
declare class lion_mana_drain extends Ability {
	public TargetTeamOf(data: AbilityData): DOTA_UNIT_TARGET_TEAM
	/**
	 * With the Shard Lion is immune to debuffs while he drains; none without it. Read off the class,
	 * with no owner at hand, it answers for one with the Shard.
	 */
	public get GuardUnitState(): bigint
	/** The immunity is Lion's own. */
	public get StatesOnCaster(): boolean
	/** He is immune while he channels it. */
	public GuardDuration(_target: Unit): number
}
