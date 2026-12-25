// AUTO-GENERATED - do not edit.
/**
 * Slugger: a unit Earthshaker kills is flung on, its body harming the enemies it hits: more for a
 * hero's, and for the health the killed had in all.
 */
declare class earthshaker_slugger extends Ability {
	/**
	 * Radius of the flung body at `level`: `projectile_body_width_hero` when `target` is a hero,
	 * `projectile_body_width_creep` for any other unit.
	 */
	public GetBaseAOERadiusByTarget(target: Unit, level?: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * What the body in flight deals, the hardest of those flung (`Fling`). With none seen killed, a
	 * hero's at the highest roll, nothing at another.
	 */
	public GetRawDamage(_target: Unit, context?: IDamageContext): number
}
