// AUTO-GENERATED - do not edit.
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
}
