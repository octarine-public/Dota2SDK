// AUTO-GENERATED - do not edit.
/** The Dark Carnival's {@link slark_dark_pact}: its pulses heal Slark instead of hurting him. */
declare class darkcarnival_slark_dark_pact extends slark_dark_pact {
	/** Its pulses do not hurt Slark. */
	public get SelfDamage(): number
	/** `heal_pct` percent of a pulse for each enemy it strikes, whatever the enemy resists of it. */
	public HealFromBlow(healed: Unit, _target: Unit, _damage: number): number
}
