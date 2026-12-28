// AUTO-GENERATED - do not edit.
declare class abyssal_underlord_pit_of_malice extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The pit strikes a unit inside it as it lands and every `pit_interval` while it stands
	 * (`pit_duration`): `pit_damage` each, none after a unit walks out.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The pit's strikes at `target` count from its own next one (`StrikesFrom`), not from the pit's start. */
	public FieldDamageUntil(target: Unit, since: number, until: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, type?: DAMAGE_TYPES, hits?: DamageHits, from?: number): number
	public NextFieldTickAt(target: Unit, since: number, from?: number): number
	/** The pit roots whoever is in it, as long as it stands. */
	public StandsFor(_states: bigint): number
	public get AppliesUnitState(): bigint
}
