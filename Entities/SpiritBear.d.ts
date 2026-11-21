// AUTO-GENERATED - do not edit.
/**
 * Lone Druid's Spirit Bear (`CDOTA_Unit_SpiritBear`). Sets `IsSpiritBear`, carries the attributes
 * the server sends for the bear, and holds `CanMove` and `CanAttack` false while
 * {@link ShouldRespawn} is false.
 */
declare class SpiritBear extends Unit {
	public readonly Index: number
	/**
	 * Whether the server flags the bear to respawn. While it is false, `CanMove` and `CanAttack`
	 * are false and `lone_druid_spirit_bear.Bear` passes the bear over; `UnitPropertyChanged`
	 * fires as it changes.
	 */
	public ShouldRespawn: boolean
	public readonly Agility: number
	public readonly Intellect: number
	public readonly Strength: number
	public readonly TotalAgility: number
	public readonly BaseTotalIntellect: number
	public readonly TotalStrength: number
	public CanMove(checkChanneling?: boolean, checkAbilityPhase?: boolean): boolean
	public CanAttack(target?: Unit, checkChanneling?: boolean, checkAbilityPhase?: boolean, additionalRange?: number, checkAttackRange?: boolean): boolean
}
