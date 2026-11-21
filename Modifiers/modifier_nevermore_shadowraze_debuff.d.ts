// AUTO-GENERATED - do not edit.
declare class modifier_nevermore_shadowraze_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** Damage the stacks on its parent add to a Shadowraze hit: `stack_bonus_damage` for each. */
	public get StackDamage(): number
	/**
	 * `StackDamage`, the damage of all the stacks.
	 * @deprecated use StackDamage
	 */
	public get BonusDamagePerStack(): number
	public IsDebuff(): this is IDebuff
}
