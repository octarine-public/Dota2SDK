// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's {@link axe_counter_helix}, with its own values: passive, but cast at nothing
 * while its owner holds Raging Rotor ({@link Rotor}).
 */
declare class axe_counter_helix_dc extends axe_counter_helix implements INuke {
	/** The Raging Rotor among its owner's relics; `undefined` without one. */
	public get Rotor(): Nullable<item_dark_carnival_relic_raging_rotor>
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** Cast with Raging Rotor only; without it, the passive alone. */
	public get CanBeUsable(): boolean
	/** With Raging Rotor, a cast spins the helix's damage around its caster. */
	public IsNuke(): this is INuke
	public GetBaseManaCostForLevel(level: number): number
}
