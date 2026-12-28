// AUTO-GENERATED - do not edit.
declare class lone_druid_savage_roar extends Ability {
	/** Radius of the fear; the Shard's ally buff reaches {@link ShardAllyRadius}. */
	public GetBaseAOERadiusForLevel(level: number): number
	/** Radius around the caster in which allies get the Shard's movement and attack speed; 0 without the Shard. */
	public get ShardAllyRadius(): number
	public get AppliesUnitState(): bigint
	/**
	 * With the Shard (`shard_radius`) the roar lays a basic dispel on Lone Druid and the allies
	 * round him; read off the class, before any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
