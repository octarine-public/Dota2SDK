// AUTO-GENERATED - do not edit.
declare class phantom_lancer_doppelwalk extends Ability {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/**
	 * Seconds Phantom Lancer is invulnerable after the cast before he comes out: `delay`, the same
	 * as `AppliedDuration`.
	 */
	public get AppearanceDelay(): number
	public get AppliesUnitState(): bigint
	/** The invulnerability is Phantom Lancer's own, not his target's. */
	public get StatesOnCaster(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
}
