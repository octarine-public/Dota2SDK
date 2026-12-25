// AUTO-GENERATED - do not edit.
/** Hoodwink's Decoy: it takes every spell cast at it, which never lands on it. */
declare class modifier_hoodwink_decoy_illusion extends Modifier {
	/**
	 * The net a decoy throws at the hero whose attack hits it, gone with that: it flies at
	 * `projectile_speed`, deals no damage and stuns for `decoy_stun_duration`.
	 */
	public AttackAnswer(attacker: Unit, _raw: number, out: IAttackAnswer): boolean
	public get IsPurgable(): boolean
}
