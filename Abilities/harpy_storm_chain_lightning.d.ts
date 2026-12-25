// AUTO-GENERATED - do not edit.
/**
 * Chain Lightning, a Harpy Stormcrafter's: `initial_damage` at its target, then on to a unit it has
 * not struck yet, up to `max_targets` in all, each jump `damage_percent_loss` percent weaker.
 */
declare class harpy_storm_chain_lightning extends Ability {
	public GetBaseDamageForLevel(level: number): number
	public get JumpDelay(): number
	public get JumpRadius(): number
	public get JumpCount(): number
	public JumpDamageShare(hop: number): number
}
