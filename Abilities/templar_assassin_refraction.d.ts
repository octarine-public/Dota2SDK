// AUTO-GENERATED - do not edit.
declare class templar_assassin_refraction extends Ability implements IBuff, IShield {
	public readonly BuffModifierName = "modifier_templar_assassin_refraction_absorb"
	public readonly ShieldModifierName = "modifier_templar_assassin_refraction_absorb"
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	/**
	 * Cast as the fight begins, not once the target is within her attack range: its instances block
	 * the damage of the walk in and its bonus damage serves every swing.
	 */
	public get IsCombatBuff(): boolean
	/**
	 * Each instance takes a blow's damage whole, a stun of it landing all the same; how many of its
	 * `instances` are left is not counted.
	 */
	public get GuardsDamage(): boolean
	/**
	 * With its talent (`dispels`) the cast lays a basic dispel on her; read off the class, before
	 * any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
