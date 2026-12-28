// AUTO-GENERATED - do not edit.
/**
 * Burrow, Aghanim's Scepter's: Nyx Assassin sits underground until Unburrow - unseen, rooted and
 * disarmed, every spell and item of his reaching `cast_range` farther (`CastRangeBonus`, the
 * buff's `MODIFIER_PROPERTY_CAST_RANGE_BONUS_STACKING`).
 */
declare class nyx_assassin_burrow extends Ability {
	public get IsInvisibility(): boolean
	public get CastRangeBonus(): number
	/**
	 * Underground he takes `damage_reduction` percent less of every blow: a barrier with no end taking
	 * that share (`BarrierShare`).
	 */
	public BarrierOn(_target: Unit): number
	public get BarrierShare(): number
	/** He stays underground till he comes out by himself. */
	public GuardDuration(_target: Unit): number
}
