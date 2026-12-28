// AUTO-GENERATED - do not edit.
/**
 * Dig: the Meepo burrows for `duration`, out of the game, invulnerable and healing, and can do
 * nothing meanwhile.
 */
declare class meepo_petrify extends Ability {
	/** Underground the Meepo is out of the game, invulnerable. */
	public get AppliesUnitState(): bigint
	/** The states are the Meepo's own, not a hold of a target. */
	public get StatesOnCaster(): boolean
	/** As the Meepo burrows a basic dispel goes on it. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
