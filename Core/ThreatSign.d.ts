// AUTO-GENERATED - do not edit.
/**
 * A sign of a cast that keeps following the game after its threat is in the store: the caster
 * turning before the effect goes off, a unit flying as the projectile, a particle getting its
 * control points. The store updates every sign each tick and lets go of one that has nothing
 * left to follow; a sign that learns its effect is off the table invalidates its threat.
 */
interface ThreatSign {
	/** The threat the sign keeps up to date, and invalidates once its effect is off. */
	readonly Threat: Threat
	/** Whether the cast streams its effect: the effects it shows on the way add to it, not replace it. */
	get Streams(): boolean
	/** Follows the game at the game time `now`; false once there is nothing left to follow. */
	Update(_now: number): boolean
	/** The cast phase, channel or particle behind the sign ended; `cancel` when that alone means the effect is off. */
	Ended(_cancel: boolean): void
	/** The particle behind the sign changed. */
	Changed(_particle: NetworkedParticle): void
	/** The game let the particle behind the sign go: it plays out on its own, nothing more comes of it. */
	Released(): void
}
