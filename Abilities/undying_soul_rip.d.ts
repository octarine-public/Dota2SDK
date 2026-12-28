// AUTO-GENERATED - do not edit.
declare class undying_soul_rip extends Ability implements IHealthRestore<Unit>, IHealthCost, INuke {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	/**
	 * What every unit Soul Rip counts loses as it goes, `damage_per_unit`; Undying loses it too.
	 */
	public get HealthCost(): number
	public IsNuke(): this is INuke
	public IsHealthCost(): this is IHealthCost
	/** The data calls its targets custom: a unit of either side, read as `CanTarget` reads a custom team. */
	public TargetTeamOf(): DOTA_UNIT_TARGET_TEAM
	/** A hero or a creep, as `CanTarget` reads a custom type. */
	public TargetTypeOf(): DOTA_UNIT_TARGET_TYPE
	public IsHealthRestore(): this is IHealthRestore<Unit>
	public GetRawDamage(target: Unit): number
	/** `damage_per_unit` for every unit it counts, as the damage at an enemy. */
	public GetHealthRestore(_target: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
