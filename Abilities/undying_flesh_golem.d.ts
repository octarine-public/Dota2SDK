// AUTO-GENERATED - do not edit.
/**
 * Flesh Golem: Undying turns into a golem for `duration` - a buff on himself, cast at nothing and
 * at once: more strength, faster steps, and his attacks slow the target and make it take more
 * damage.
 */
declare class undying_flesh_golem extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_undying_flesh_golem"
	public IsBuff(): this is IBuff
	/**
	 * Its speed takes him in and its strength and slow serve the whole fight: cast as it begins,
	 * not once the target is within his attack range.
	 */
	public get IsCombatBuff(): boolean
}
