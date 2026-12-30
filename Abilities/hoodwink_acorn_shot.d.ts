// AUTO-GENERATED - do not edit.
/**
 * Acorn Shot flies as `hoodwink_acorn_shot_initial.vpcf` when cast at the ground and as
 * `hoodwink_acorn_shot_tracking.vpcf` at a unit and on every bounce. The tracking acorn comes
 * with neither its source nor its ability (the server launches it from a point, so the
 * game sends it as a projectile from a location), so the particle is what names it:
 * `ThreatSigns.Projectile` gives this class for it.
 */
declare class hoodwink_acorn_shot extends Ability implements INuke {
	/**
	 * Where the last acorn it threw at the ground plants its tree: from the launch until the client
	 * shows that tree, a tick or two after the acorn is gone; none otherwise. Thrown from near
	 * enough, the acorn is never among the projectiles: it lands the tick it is launched.
	 * @example
	 * const tree = acorn.PlantsAt
	 * const catches = tree !== undefined && tree.Distance2D(point) <= bushwhack.AOERadius
	 */
	public get PlantsAt(): Nullable<Vector3>
	/**
	 * With its other use on (`AltCastState`) it goes at the ground alone: the server takes the unit
	 * target off it and refuses every cast at a unit.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** The acorn strikes as an attack of Hoodwink's. */
	public get StrikesAsAttack(): boolean
	/** Dodged, the acorn plants a tree where it comes down and bounces off it at the nearest enemy. */
	public get LandsDodged(): boolean
	/** It bounces off that tree as far as off a unit: `bounce_range`. */
	public get DodgedReach(): number
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * `acorn_shot_damage` and `base_damage_pct` percent of her attack at the roll `context` asks for,
	 * the lowest with none named.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}
