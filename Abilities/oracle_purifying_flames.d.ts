// AUTO-GENERATED - do not edit.
declare class oracle_purifying_flames extends Ability implements IHealthRestore<Unit>, INuke {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public IsNuke(): this is INuke
	public IsHealthRestore(): this is IHealthRestore<Unit>
	public GetHealthRestore(_target: Unit): number
	/** `damage` times `damage_modifier`, which his talent raises. */
	public GetBaseDamageForLevel(level: number): number
}
