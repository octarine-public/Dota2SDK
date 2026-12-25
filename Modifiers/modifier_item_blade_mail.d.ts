// AUTO-GENERATED - do not edit.
/**
 * Blade Mail's passive: its armor and damage, and each attack that lands on its bearer sent back at
 * the attacker: `passive_reflection_constant` and `passive_reflection_pct` percent of its damage.
 * What Damage Return adds is `modifier_item_blade_mail_reflect`'s.
 */
declare class modifier_item_blade_mail extends Modifier {
	/** The attack's share back at the attacker, of the attack's own type; none from an illusion or while the attacker is spell immune. */
	public AttackAnswer(attacker: Unit, raw: number, out: IAttackAnswer): boolean
	public get IsPurgable(): boolean
}
