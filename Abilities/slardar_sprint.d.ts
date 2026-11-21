// AUTO-GENERATED - do not edit.
/**
 * Guardian Sprint: Slardar runs faster for `duration` - a buff on himself, cast at nothing and at
 * once (no cast point), slows do not hold him back.
 */
declare class slardar_sprint extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_slardar_sprint"
	public IsBuff(): this is IBuff
	/**
	 * Its speed takes him in to the target, and Slithereen Crush lands only around him: cast as the
	 * fight begins, not once the target is within his attack range.
	 */
	public get IsCombatBuff(): boolean
	/** He runs `bonus_speed` percent faster. */
	public SpeedsUp(caster: Unit): number
}
