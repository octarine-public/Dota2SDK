// AUTO-GENERATED - do not edit.
declare class modifier_phoenix_sun_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * Its ability's ticks while the sun of its caster lasts and the debuff lingers after it: the
	 * aura keeps it on, so the sun's end, not its own, ends them - the game shows no later end of
	 * the debuff, so the sun's is kept once seen; their time is not known.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
