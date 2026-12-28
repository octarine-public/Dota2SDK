// AUTO-GENERATED - do not edit.
declare class queenofpain_scream_of_pain extends Ability implements INuke {
	/** The game sends its bolts past any dodge. */
	public get Disjointable(): boolean
	/** Its bolts spread out of the caster at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	/** A bolt of its own goes at each unit. */
	public get SeeksUnits(): boolean
	public get SkillshotRange(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
