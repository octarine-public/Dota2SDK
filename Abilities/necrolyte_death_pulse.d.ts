// AUTO-GENERATED - do not edit.
declare class necrolyte_death_pulse extends Ability implements IHealthRestore<Unit>, INuke {
	/** The game sends its bolts past any dodge. */
	public get Disjointable(): boolean
	/** Its pulse spreads out of the caster at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	/** A bolt of its own goes at each unit. */
	public get SeeksUnits(): boolean
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public IsNuke(): this is INuke
	/** An ally takes none: its pulse heals it. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetHealthRestore(_target: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public IsHealthRestore(): this is IHealthRestore<Unit>
}
