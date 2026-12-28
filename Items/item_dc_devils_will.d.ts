// AUTO-GENERATED - do not edit.
/**
 * Devil's Will: its Energy Burst and the cast range it gives grow with each of its levels, which its
 * bearer wins by captains that die to the burst.
 */
declare class item_dc_devils_will extends Item implements INuke {
	/** Its level, 1 at first: the charges it shows. */
	public get PowerLevel(): number
	/** Cast range it gives its bearer at its level. */
	public get CastRangeBonus(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
}
