// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's Spotlight: through its channel the ground outside its lights is dark and hurts his
 * enemies, and hooks are thrown at the lights from the edge of the arena. Both reach
 * `PredictionSDK.Threats` - the darkness as a field covering all but the lights, each hook as a
 * line hurting as its own part (`AbilityPart`). Where the light comes on is told from the
 * first tick of the cast (`LightSpot`), well before the darkness hurts (`DarkFrom`).
 */
declare class dark_carnival_cogliacci_spotlight extends Ability {
	/**
	 * The centre of his arena, where the darkness particle stands (control point 0); `undefined`
	 * until a spotlight has shown it.
	 */
	public get ArenaCentre(): Nullable<Vector2>
	/** The unit its light moves with, from when the light comes on; `undefined` until then. */
	public get Light(): Nullable<Unit>
	/**
	 * Where its light stands now, or, through the cast point, where it comes on: the spot the four
	 * glimmers of the cast glide to. `undefined` with no cast under way.
	 * @example
	 * const spot = spotlight.LightSpot
	 * if (spot !== undefined) {
	 * 	hero.MoveTo(spot.toVector3().SetZ(hero.Position.z))
	 * }
	 */
	public get LightSpot(): Nullable<Vector2>
	/**
	 * How fast and which way its light goes, in units a second, by its last step; zero while it stands
	 * and before it comes on. The light outruns the move speed of the unit it moves with, so the
	 * `Velocity` of `Light` does not tell it.
	 */
	public get LightPace(): Vector2
	/**
	 * Game time the darkness of the cast under way starts to hurt: `spotlight_delay` after its light
	 * comes on. `Infinity` with no cast under way.
	 */
	public get DarkFrom(): number
	/**
	 * The darkness hurts the units outside the lights: `darkness_dps` and `darkness_dps_pct`
	 * percent of their maximum health a second, every `damage_interval`, from `spotlight_delay`
	 * after the lights come on to the end of the channel.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
