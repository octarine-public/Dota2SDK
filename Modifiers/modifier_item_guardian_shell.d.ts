// AUTO-GENERATED - do not edit.
/**
 * Defiant Shell on its bearer: once a cooldown a swing begun at him is met by an attack of his at
 * the attacker within his attack range, `counter_damage` percent of his damage - as the swing
 * begins, before it lands.
 */
declare class modifier_item_guardian_shell extends Modifier {
	/**
	 * The attack that meets the next swing of `attacker` begun off the item's cooldown, its procs
	 * with it, landing at once or after its projectile's flight; none from an illusion or a muted
	 * bearer.
	 */
	public AttackAnswer(attacker: Unit, _raw: number, out: IAttackAnswer): boolean
	/** The bearer's attack is physical whatever the attacker's is. */
	public ReturnedType(_damageType: DAMAGE_TYPES): DAMAGE_TYPES
	public get IsPurgable(): boolean
}
