// AUTO-GENERATED - do not edit.
/**
 * Ether Shock: at once with the unit it is cast at it strikes up to `targets` units in all, those
 * nearest to it in a widening strip out of Shadow Shaman along the cast (`InStrip`).
 */
declare class shadow_shaman_ether_shock extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The other units strike at once with the first: one hop, to any of them (`ReachesAt`). */
	public get JumpCount(): number
	/** From the unit it is cast at to the far end of the strip at the most. */
	public get JumpRadius(): number
	/** An enemy's shock on its way out strikes only the units in its strip. */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
}
