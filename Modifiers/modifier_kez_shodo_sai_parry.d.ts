// AUTO-GENERATED - do not edit.
declare class modifier_kez_shodo_sai_parry extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	/** The stun of a hero whose attack Kez parries: `parry_stun_duration`, once each, from the side he faces. */
	public AttackAnswer(attacker: Unit, _raw: number, out: IAttackAnswer): boolean
	public get IsPurgable(): boolean
}
