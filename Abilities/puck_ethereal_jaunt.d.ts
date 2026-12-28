// AUTO-GENERATED - do not edit.
/**
 * Ethereal Jaunt: Puck teleports to his Illusory Orb in flight (`Orb`) at once, with no cast point
 * and no cost. The game shows it whether an orb flies or not; with none there is nowhere to go.
 */
declare class puck_ethereal_jaunt extends Ability {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	public IsBlink(): boolean
	/**
	 * His orb in flight, the latest of them, or none. Nothing the game networks ties the orb to
	 * Puck: it is an `npc_dota_base` of no owner carrying its own `modifier_projectile_vision`. So
	 * this is the latest such unit of his team made since an orb of his could have been thrown,
	 * within its flight of `max_distance` at `orb_speed`.
	 * @example
	 * const orb = jaunt.Orb
	 * if (orb !== undefined && orb.Distance2D(enemy) < hero.Distance2D(enemy)) {
	 * 	jaunt.UseAbility()
	 * }
	 */
	public get Orb(): Nullable<Unit>
	/**
	 * The jaunt took once the orb is gone: Puck is at it at once and the orb goes with it, while
	 * the game keeps showing the jaunt for 0.6 s and more.
	 */
	public TookSince(orderedAt: number): boolean
	/** It takes Puck to his orb in flight (`Orb`). */
	public get NeedsAnchor(): boolean
	/** Where a jaunt at `landsAt` sets Puck down: at his orb, where it flies now; none without one. */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
}
