// AUTO-GENERATED - do not edit.
/**
 * Dissimilate: Void Spirit fades into a ring of portals and comes out of the one he stands in, hurting
 * what is round it `phase_duration` later. Which portal he takes the game does not tell: the area is
 * that of them all. The invulnerability of the phase is his own: it puts no state on what it hits
 * (`AppliesUnitState`) - named so, a combo would take it for a cast that takes its target away and
 * hold a Hex for it.
 */
declare class void_spirit_dissimilate extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/** He comes out, and strikes, as the phase ends. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** With the talent the units he strikes are rooted for `root_duration`. */
	public get HitUnitState(): bigint
	/** His own guard lasts the phase, whatever the root does. */
	public GuardDuration(_target: Unit): number
	/** His guard is up as the cast ends, the phase begun: it does not wait for the blow at its end. */
	public get StateDelay(): number
	/** While Void Spirit is dissimilated he is invulnerable and attacks miss him. */
	public get AppliesUnitState(): bigint
	/** He is out of the game with it: what asks for that alone, Glimpse, misses him too. */
	public get GuardUnitState(): bigint
	/** The states are Void Spirit's own. */
	public get StatesOnCaster(): boolean
}
