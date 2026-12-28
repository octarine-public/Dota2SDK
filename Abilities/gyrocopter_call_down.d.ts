// AUTO-GENERATED - do not edit.
/**
 * Call Down: `total_strikes` missiles, one each `strike_delay`, the first at the point cast at and
 * each next `strike_separation` farther on from Gyrocopter - each lands `missile_delay_tooltip`
 * after it shows, a threat of its own.
 */
declare class gyrocopter_call_down extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
}
