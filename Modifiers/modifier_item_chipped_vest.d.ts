// AUTO-GENERATED - do not edit.
/**
 * Chipped Vest: each attack that lands on its bearer deals the attacker `damage_return_hero`, a
 * creep `damage_return_creep`, whatever the distance.
 */
declare class modifier_item_chipped_vest extends Modifier {
	/** The blow back, of the attack's own type and reflected; none from an illusion or while the attacker is spell immune. */
	public AttackAnswer(attacker: Unit, _raw: number, out: IAttackAnswer): boolean
	public get IsPurgable(): boolean
}
