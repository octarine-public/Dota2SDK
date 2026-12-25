// AUTO-GENERATED - do not edit.
/**
 * Greater Bash on Spirit Breaker: a bash of `duration` on a `chance_pct` chance of an attack, once a
 * cooldown of the ability.
 */
declare class modifier_spirit_breaker_greater_bash extends Modifier {
	/**
	 * Damage of a Greater Bash before resistances: `damage` percent of its parent's `MoveSpeed`,
	 * the same for any target; 0 without a parent.
	 */
	public GetRawDamage(_target: Unit): number
	/** Damage before resistances of a Greater Bash dealt while its parent runs `speed` units a second. */
	public DamageAtSpeed(speed: number): number
	/** The bash comes once a cooldown, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/** A chance bash counts as it may: `duration`, none while Spirit Breaker is broken, none of an illusion. */
	public SwingStun(target: Unit): number
	/** The bash's damage on its `chance_pct` chance: `damage` percent of his speed, of the ability's type. */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
}
