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
	public CanTarget(unit: Unit): boolean
}
