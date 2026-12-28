// AUTO-GENERATED - do not edit.
declare class kez_talon_toss extends Ability implements INuke {
	/** The sai strikes as an attack of Kez's. */
	public get StrikesAsAttack(): boolean
	/** The talon silences the units it hits. */
	public get AppliesUnitState(): bigint
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetRawDamage(target: Unit): number
	/** Any dispel takes off its silence, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
