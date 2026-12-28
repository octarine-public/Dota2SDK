// AUTO-GENERATED - do not edit.
/**
 * Ghost Shroud: a shield on Necrophos himself. He turns ethereal: no attack lands on him, his heals
 * grow and enemies about him slow. Its disarm and attack immunity are his own, not a hold of the
 * enemy.
 */
declare class necrolyte_ghost_shroud extends Ability implements IShield {
	public readonly ShieldModifierName = "modifier_necrolyte_ghost_shroud_active"
	public IsShield(): this is IShield
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its ethereal form takes no physical damage. */
	public GuardsDamageOf(type: DAMAGE_TYPES): boolean
	public get AppliesUnitState(): bigint
	public get StatesOnCaster(): boolean
}
