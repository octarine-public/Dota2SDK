// AUTO-GENERATED - do not edit.
/**
 * Objurgation: Outworld Destroyer wraps himself in a barrier of `barrier_flat` and
 * `mana_to_barrier` of his mana for `barrier_duration`, cast at nothing and at once. Its
 * `bonus_mana` is a passive of its own (`modifier_obsidian_destroyer_objurgation_mana`), on him
 * before any cast. The barrier is the Equilibrium's
 * (`modifier_obsidian_destroyer_equilibrium_barrier`).
 */
declare class obsidian_destroyer_objurgation extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_obsidian_destroyer_equilibrium_barrier"
	public IsBuff(): this is IBuff
	/**
	 * The barrier takes the damage of the fight he opens and lasts 10 s, past Astral Imprisonment
	 * and the Eclipse after it: cast as the fight begins.
	 */
	public get IsCombatBuff(): boolean
	/** Its barrier takes `barrier_flat` and `mana_to_barrier` percent of his mana of damage of any type. */
	public BarrierOn(_target: Unit): number
	/** Its barrier stands `barrier_duration`. */
	public GuardDuration(_target: Unit): number
}
