// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's Spotlight: through its channel the ground outside its lights is dark and hurts his
 * enemies, and hooks are thrown at the lights from the edge of the arena. Both reach
 * `PredictionSDK.Threats` - the darkness as a field covering all but the lights, each hook as a
 * line hurting as its own part (`AbilityPart`).
 */
declare class dark_carnival_cogliacci_spotlight extends Ability {
	/**
	 * The centre of his arena, where the darkness particle stands (control point 0); `undefined`
	 * until a spotlight has shown it.
	 */
	public get ArenaCentre(): Nullable<Vector2>
	/**
	 * The darkness hurts the units outside the lights: `darkness_dps` and `darkness_dps_pct`
	 * percent of their maximum health a second, every `damage_interval`, from `spotlight_delay`
	 * after the lights come on to the end of the channel.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
