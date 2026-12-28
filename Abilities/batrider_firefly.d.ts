// AUTO-GENERATED - do not edit.
/**
 * Firefly: Batrider flies for `duration`, faster as it lasts, and leaves a burning trail behind
 * him - a buff on himself, whatever it burns.
 */
declare class batrider_firefly extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_batrider_firefly"
	public IsBuff(): this is IBuff
	/**
	 * Its speed and its flight take Batrider into the fight, and a target his Flaming Lasso drags
	 * is dragged along the trail it burns: cast as the fight begins.
	 */
	public get IsCombatBuff(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** He flies `movement_speed_pct_total` percent faster. */
	public SpeedsUp(caster: Unit): number
}
