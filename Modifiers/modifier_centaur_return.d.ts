// AUTO-GENERATED - do not edit.
/**
 * Retaliate: each attack that lands on its bearer deals the attacker `return_damage` and
 * `return_damage_str` percent of the bearer's strength.
 */
declare class modifier_centaur_return extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** The blow at the attacker, physical and reflected by nothing; none from an illusion or under Break. */
	public AttackAnswer(_attacker: Unit, _raw: number, out: IAttackAnswer): boolean
}
