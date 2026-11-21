// AUTO-GENERATED - do not edit.
declare class ursa_enrage extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_ursa_enrage"
	public IsBuff(): this is IBuff
	/** Its cast lays a strong dispel on Ursa: stuns and hexes go too. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/**
	 * Its buff gives Ursa `status_resistance` percent: a hold landing under it is that much
	 * shorter - Berserker's Call, which no dispel takes off, lasts half.
	 */
	public StatusResistanceOn(_target: Unit): number
	/**
	 * Its buff takes `damage_reduction` percent off every blow of any type while it stands
	 * (INCOMING_DAMAGE_PERCENTAGE): a barrier with no end taking that share (`BarrierShare`).
	 */
	public BarrierOn(_target: Unit): number
	public get BarrierShare(): number
	/** The buff stands `duration`. */
	public GuardDuration(_target: Unit): number
}
