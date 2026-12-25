// AUTO-GENERATED - do not edit.
declare class modifier_shadow_demon_shadow_poison extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/**
	 * The stacks up to which each one doubles the damage Poison Release deals (`max_multiply_stacks`);
	 * each one past them adds only `bonus_stack_damage`.
	 */
	public get DoublingStacks(): number
	/**
	 * Damage Poison Release deals by the stacks on its parent, before resistances: `stack_damage`
	 * doubled for each stack after the first up to `DoublingStacks`, plus `bonus_stack_damage` for
	 * each stack past them; 0 without stacks.
	 */
	public get RawBonusDamage(): number
	public IsDebuff(): this is IDebuff
	/** The poison deals its stacks' deferred damage as it ends (`DamageOverTime`). */
	public get IsDamageOverTime(): boolean
	/**
	 * The deferred damage of its stacks (`RawBonusDamage`) as it ends: its ability's rule, less the
	 * share a further hit would add, which its ability's `TickBonus` puts on each tick; none while a
	 * release brings it sooner (`BlowsOnBearer`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The stacks' damage as the cast point of a Shadow Poison Release begun ends, wherever its bearer is. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
