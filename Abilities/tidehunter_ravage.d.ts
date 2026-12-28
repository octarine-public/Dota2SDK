// AUTO-GENERATED - do not edit.
declare class tidehunter_ravage extends Ability implements INuke {
	/** Seconds a unit it throws up takes to come down; not in the data. */
	public static readonly TossTime = 0.52
	/** Its ring of spikes spreads out of Tidehunter at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	/**
	 * The ring takes a unit 250 ahead of where `speed` puts it: 1000 away the unit is thrown up a
	 * second after the cast goes off, 550 away 0.4 s after.
	 */
	public get WaveLead(): number
	/** Its spikes take what stands within 225 of where they run, before them or behind. No data of the game says. */
	public get WaveDepth(): number
	/** It stuns at once and hurts as the unit comes down from the toss. */
	public get BlowLag(): number
	/** An enemy's not a unit it has thrown up already: what that one is still to take is `modifier_tidehunter_ravage`'s. */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
	public get AppliesUnitState(): bigint
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
