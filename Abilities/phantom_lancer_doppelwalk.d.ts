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
	/** He is out of the game with it: what asks for that alone, Glimpse, misses him too. */
	public get GuardUnitState(): bigint
	/** The invulnerability is Phantom Lancer's own, not his target's. */
	public get StatesOnCaster(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its cast lays a basic dispel on Phantom Lancer. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
