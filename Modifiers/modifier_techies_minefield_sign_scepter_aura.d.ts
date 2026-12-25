// AUTO-GENERATED - do not edit.
/**
 * An active Minefield on an enemy of Techies: `scepter_move_damage` each time the way it has gone,
 * pushes and all, adds up to `scepter_move_amt`.
 */
declare class modifier_techies_minefield_sign_scepter_aura extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public get Duration(): number
	public get IsDamageOverTime(): boolean
	public PostDataUpdate(): void
	/**
	 * The blows its bearer takes walking at its `MoveSpeed` from when nothing holds it
	 * (`Unit.ImmobileUntil`), the first as the rest of `scepter_move_amt` is behind it; none for sure, it
	 * may stand (`Ability.TickChance`).
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	public IsDebuff(): this is IDebuff
}
