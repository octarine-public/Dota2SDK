// AUTO-GENERATED - do not edit.
declare class zuus_cloud extends Ability implements INuke {
	/** The Lightning Bolt it strikes with. */
	public get Bolt(): Nullable<Ability>
	public IsNuke(): this is INuke
	public GetBaseCastRangeForLevel(_level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The cloud lands nothing at once: its strikes are its ticks (`DamageOverTime`). */
	public GetBaseDamageForLevel(_level: number): number
	/**
	 * The cloud strikes with Lightning Bolt at its level as it forms and every
	 * `cloud_bolt_interval` while it lasts (`cloud_duration`), at the enemy closest to it within
	 * `cloud_radius`: the bolt's damage and Static Field's share of the unit's health then
	 * (`modifier_zuus_static_field.HealthShare`), each with the bolt's ministun; none after a unit walks out. Its strikes at units
	 * closer to it and attacks breaking it are not counted.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Its bolts go on for as long as it stands, each where the unit is then. */
	public get StrikesOnFor(): number
	public get AppliesUnitState(): bigint
	public get CastRange(): number
	/**
	 * Seconds between the cloud's bolts: the first strikes as it is cast, the next only on a unit
	 * still within its radius by then.
	 * @example
	 * const stays = enemy.MoveSpeed * nimbus.StrikeInterval < nimbus.AOERadius
	 */
	public get StrikeInterval(): number
	/** A strong dispel takes off its bolts' ministun, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
