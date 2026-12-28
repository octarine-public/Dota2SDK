// AUTO-GENERATED - do not edit.
declare class arc_warden_flux extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	/**
	 * Flux deals its damage only as it ticks: `damage_per_second` over each `think_interval`, the
	 * first as it lands, the last as it ends - the unit alone within `search_radius` (with company
	 * it deals none, which is not weighed here).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** With the Scepter it silences a unit alone (`StatesOnAt`). */
	public get MoreUnitState(): bigint
	/**
	 * With the Scepter (`applies_silence`) it silences a unit alone within `search_radius`: the
	 * silence is off while another hero or creep of that unit's side stands there.
	 */
	public StatesOnAt(target: Unit, time: number): bigint
	/** Whether no other hero or creep of `target`'s side stands within `search_radius` of it: Flux harms it then. */
	public IsAlone(target: Unit): boolean
}
