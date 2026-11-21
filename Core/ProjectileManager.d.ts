// AUTO-GENERATED - do not edit.
/**
 * The projectiles in flight as the game reports them: linear ones, which fly to a point, and
 * tracking ones, which follow a target. The SDK moves them on each update and drops them, marked
 * invalid, once the game destroys them or they arrive; `LinearProjectileCreated`,
 * `TrackingProjectileCreated` and their `Destroyed` events tell each change. A game's end drops
 * them all with no event.
 */
interface CProjectileManager {
	/** Every linear projectile in flight, the oldest first. */
	readonly AllLinearProjectiles: LinearProjectile[]
	/** Every tracking projectile in flight, the oldest first. */
	readonly AllTrackingProjectiles: TrackingProjectile[]
	/** The linear projectiles in flight by their `ID`, the handle the game gave them. */
	readonly AllLinearProjectilesMap: Map<number, LinearProjectile>
	/** The tracking projectiles in flight by their `ID`, the handle the game gave them. */
	readonly AllTrackingProjectilesMap: Map<number, TrackingProjectile>
}
/** The projectiles in flight, as the game reports them. */
declare const ProjectileManager: CProjectileManager
