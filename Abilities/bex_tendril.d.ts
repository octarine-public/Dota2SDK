// AUTO-GENERATED - do not edit.
/**
 * Tendril: with Aghanim's Scepter, a tentacle set down at a point for `AbilityDuration` that
 * strikes an enemy within `attack_range` of it every `attack_rate_tooltip` for `damage`, slowing
 * it fully for a moment.
 */
declare class bex_tendril extends Ability {
	/** How far from the tentacle it strikes: `attack_range`. */
	public get WardReach(): number
	/** Its blows go on for as long as it stands, each where the unit is then. */
	public get StrikesOnFor(): number
	public GetBaseDamageForLevel(level: number): number
}
