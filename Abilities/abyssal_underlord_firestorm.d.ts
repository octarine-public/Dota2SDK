// AUTO-GENERATED - do not edit.
/**
 * Firestorm: waves of fire fall on an area, each burning the units in it on. Its field is known by
 * its thinker's modifier where that is seen, the waves falling on its time a second apart from its
 * creation, and by each wave's particle, shown a server tick after the wave.
 */
declare class abyssal_underlord_firestorm extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The waves fall on the units within `radius`: `wave_count` of them, each `wave_damage`,
	 * `wave_interval` apart, the first as it lands; none after a unit walks out. The Shard adds
	 * `shard_wave_count_bonus` waves and brings them a quarter sooner
	 * (`shard_wave_interval_reduction`). Each lays a burn of its own (`BesideOverTime`,
	 * `modifier_abyssal_underlord_firestorm_burn`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * The burn each wave lays on a unit within `radius`: `burn_damage` percent of its maximum
	 * health a tick, a tick each `burn_interval` from the first wave, the last as it ends,
	 * `burn_duration` after the last wave that reached the unit - both a quarter sooner with the
	 * Shard.
	 */
	public BesideOverTime(out: DamageTicks, level: number): boolean
}
