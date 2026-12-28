// AUTO-GENERATED - do not edit.
/**
 * Cosmic Horrors: a glob lobbed at a point that lands `projectile_travel_time` after the cast
 * point, however far: it deals `impact_damage` and roots the enemies within `impact_radius` for
 * `root_duration`, and a horror crawls out of each hero it hits. A point nearer Bex than
 * `min_range` is moved out that far the same way, so a target by him is still under the glob.
 */
declare class bex_cosmic_horrors extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** How near Bex the glob lands at least (`min_range`). */
	public get MinRange(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The glob's flight in whole ticks: `projectile_travel_time`, the same from any distance. */
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
