// AUTO-GENERATED - do not edit.
declare class marci_unleash extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_marci_unleash"
	public IsBuff(): this is IBuff
	/** Flurry attacks and the pulses: a buff of the fight she starts. */
	public get IsCombatBuff(): boolean
	/** Seconds Unleash lasts: `duration`. */
	public get Duration(): number
	public get AOERadius(): number
	/**
	 * With the Scepter (`dispel`) the cast lays a basic dispel on Marci; read off the class, before
	 * any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
