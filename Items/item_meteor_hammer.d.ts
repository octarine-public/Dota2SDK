// AUTO-GENERATED - do not edit.
declare class item_meteor_hammer extends Item implements INuke {
	/** The meteor stuns the units it lands on. */
	public get AppliesUnitState(): bigint
	/**
	 * The meteor lands `land_time` after the channel ends, not after the cast: the channel's
	 * `MaxChannelTime` and then the fall. The fall shows its particle as the channel ends and
	 * lands `land_time` after it, so the meteor of a channel never seen, an invisible Riki's,
	 * still lands on time.
	 */
	public GetBaseActivationDelayForLevel(level: number): number
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(_level: number): number
	/** A building takes `building_damage_pct` percent of the impact. */
	public GetRawDamage(target: Unit): number
	/**
	 * The units the meteor lands on burn `burn_dps_units` a second each `burn_interval` for
	 * `burn_duration`, the first a tick after it lands, the last as it ends - a building
	 * `building_damage_pct` percent of it (`TickBonus`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public TickBonus(target: Unit): number
	/** A strong dispel takes off its stun, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
