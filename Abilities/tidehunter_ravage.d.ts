// AUTO-GENERATED - do not edit.
declare class tidehunter_ravage extends Ability implements INuke {
	/** Its ring of spikes spreads out of Tidehunter at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	/**
	 * The ring takes a unit 250 ahead of where `speed` puts it: 1000 away the unit is thrown up a
	 * second after the cast goes off, 550 away 0.4 s after.
	 */
	public get WaveLead(): number
	public get AppliesUnitState(): bigint
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
