// AUTO-GENERATED - do not edit.
/** Reactive Tazer's charge: speed for its bearer, `damage` and a disarm for whoever attacks it. */
declare class modifier_techies_reactive_tazer extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** `damage` at an enemy as its attack lands, which disarms it: the next comes after `disarm_duration`. */
	public AttackAnswer(attacker: Unit, _raw: number, out: IAttackAnswer): boolean
}
