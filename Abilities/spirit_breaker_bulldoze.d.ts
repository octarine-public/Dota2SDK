// AUTO-GENERATED - do not edit.
declare class spirit_breaker_bulldoze extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_spirit_breaker_bulldoze"
	public IsBuff(): this is IBuff
	/**
	 * Its speed serves the run in, the Charge of Darkness the fight opens with, and its status
	 * resistance the fight after: cast as the fight begins, not once the target is within his
	 * attack range.
	 */
	public get IsCombatBuff(): boolean
	/**
	 * Its barrier, a talent's, takes `damage_barrier` of any damage (INCOMING_DAMAGE_CONSTANT);
	 * none without the talent.
	 */
	public BarrierOn(_target: Unit): number
	/** Its buff gives Spirit Breaker `status_resistance` percent: a hold landing under it is that much shorter. */
	public StatusResistanceOn(_target: Unit): number
	/** Its buff and its barrier stand `duration`. */
	public GuardDuration(_target: Unit): number
	/** He runs `movement_speed` percent faster while it lasts. */
	public SpeedsUp(caster: Unit): number
}
