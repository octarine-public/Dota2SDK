// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's Spotlight: through its channel the ground outside its lights is dark and hurts his
 * enemies, and as it ends hooks fly out of the lights. Both reach `PredictionSDK.Threats` - the
 * darkness as a field covering all but the lights, each hook as a line hurting as its own part
 * (`AbilityPart`).
 */
declare class dark_carnival_cogliacci_spotlight extends Ability {
	/**
	 * The darkness hurts the units outside the lights: `darkness_dps` and `darkness_dps_pct`
	 * percent of their maximum health a second, every `damage_interval`, from `spotlight_delay`
	 * after the lights come on to the end of the channel.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
