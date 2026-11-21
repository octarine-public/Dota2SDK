// AUTO-GENERATED - do not edit.
declare class leshrac_split_earth extends Ability implements INuke {
	/** Aghanim's Shard's `shard_max_count` for Split Earth; 0 without the Shard. */
	public get ShardMaxCount(): number
	/** Aghanim's Shard's `shard_radius_increase` for Split Earth; 0 without the Shard. */
	public get ShardRadiusIncrease(): number
	/** Aghanim's Shard's `shard_secondary_delay` for Split Earth; 0 without the Shard. */
	public get ShardSecondaryDelay(): number
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
