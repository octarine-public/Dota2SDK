// AUTO-GENERATED - do not edit.
declare class modifier_bristleback_quill_spray extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/**
	 * Damage the stacks on its parent add to a Quill Spray hit: `quill_stack_damage` for each,
	 * before the hit's `max_damage` cap.
	 */
	public get StackDamage(): number
	/**
	 * `StackDamage`, the damage of all the stacks; `_target` is not read.
	 * @deprecated use StackDamage
	 */
	public GetBonusDamagePerStack(_target: Unit): number
	public IsDebuff(): this is IDebuff
	public get IsPurgable(): boolean
}
