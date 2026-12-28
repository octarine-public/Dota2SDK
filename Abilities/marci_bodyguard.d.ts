// AUTO-GENERATED - do not edit.
/**
 * Bodyguard: a barrier on an allied hero (`modifier_marci_bodyguarded`) and Marci's damage and
 * lifesteal beside it. Never on Marci herself: the game drops an order to cast it at her.
 */
declare class marci_bodyguard extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_marci_bodyguarded"
	public IsBuff(): this is IBuff
	/** Seconds Bodyguard lasts on the ally: `bodyguard_duration`. */
	public get Duration(): number
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
	/**
	 * With its talent (`strong_dispel`) the cast lays a strong dispel on the ally and on Marci; read
	 * off the class, before any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/**
	 * The barrier she shares with the ally takes `shared_barrier` damage of any type
	 * (INCOMING_DAMAGE_CONSTANT); what her attacks give it back is not weighed.
	 */
	public BarrierOn(_target: Unit): number
	/** The barrier stands `bodyguard_duration`. */
	public GuardDuration(_target: Unit): number
}
