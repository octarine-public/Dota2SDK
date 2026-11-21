// AUTO-GENERATED - do not edit.
declare class phantom_lancer_phantom_edge extends Ability {
	public GetBaseAOERadiusForLevel(_level: number): number
	/** How far off the attacked unit the rush starts from: `max_distance`, the Scepter's in it. */
	public get Range(): number
	/** How near the attacked unit stands for no rush to start: `min_distance`. */
	public get MinDistance(): number
	/**
	 * Whether an attack at a unit `distance` off starts the rush, by the distance alone: within
	 * `min_distance`..`max_distance`. Ordered to attack from farther, Phantom Lancer walks in and
	 * rushes at about 800 a second once he is about `max_distance` off.
	 * @example
	 * const rushes = edge.RushesFrom(hero.Distance2D(target))
	 */
	public RushesFrom(distance: number): boolean
}
