// AUTO-GENERATED - do not edit.
/** Primal Split: Brewmaster splits into his brewlings and fights as them a while - a buff on himself. */
declare class brewmaster_primal_split extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_brewmaster_primal_split"
	public IsBuff(): this is IBuff
	/** Split, Brewmaster is invulnerable and out of the game, his brewlings fighting for him. */
	public get AppliesUnitState(): bigint
	/** The states are Brewmaster's own. */
	public get StatesOnCaster(): boolean
}
