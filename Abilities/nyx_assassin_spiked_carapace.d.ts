// AUTO-GENERATED - do not edit.
/**
 * Spiked Carapace: for `reflect_duration` the damage dealt to Nyx Assassin goes back to its source,
 * stunned for `stun_duration` as well.
 */
declare class nyx_assassin_spiked_carapace extends Ability {
	/**
	 * Under the carapace the first blow from each source does not hurt Nyx: it goes back to its
	 * source, stunned. A stun the spell lays may land all the same, and so do the ticks of a damage
	 * over time after the blow: Laguna Blade's blow is kept off while its Slow Burn ticks, Storm
	 * Bolt's damage is kept off while its stun lands.
	 */
	public get GuardsDamage(): boolean
	/** Burrow widens the carapace while Nyx sits underground. */
	public GetBaseAOERadiusForLevel(level: number): number
}
