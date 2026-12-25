// AUTO-GENERATED - do not edit.
/** Fire Shield: its stacks are the attacks it still answers. */
declare class modifier_ogre_magi_smash_buff extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	/** The fireball that flies back at an enemy hero as its attack lands. */
	public AttackAnswer(attacker: Unit, _raw: number, out: IAttackAnswer): boolean
}
