// AUTO-GENERATED - do not edit.
declare class shadow_shaman_shackles extends Ability {
	public GetBaseChannelTimeForLevel(level: number): number
	/** Its ticks come from the modifier it lays, the end of its channel brings nothing. */
	public get ChannelLands(): boolean
	/**
	 * The shackles deal `total_damage` over the channel, a share every `tick_interval`, the first
	 * as they land, none as the channel ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public get AppliesUnitState(): bigint
}
