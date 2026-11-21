// AUTO-GENERATED - do not edit.
/**
 * Slow Burn on a unit, one for each magical hit of a spell of Lina's but Slow Burn and those that
 * proc no other (`DOTA_ABILITY_BEHAVIOR_DONT_PROC_OTHER_ABILITIES`), not reflected. It deals
 * `burn_damage_pct` percent of what the hit took off divided by `impact_damage_pct` percent, over
 * `burn_duration`: a tick every `lina_slow_burn.TickInterval`, the first that long after the hit,
 * the last as it ends, each as it is (no resistance or amplification again) and rounded up
 * (`DamageTicks.Removal`). Its tick is read off the hit the game reports as it is laid.
 */
declare class modifier_lina_slow_burn extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** It burns by itself once the hit laying it is known (`DamageOverTime`). */
	public get IsDamageOverTime(): boolean
	/** Its ticks: the share of the hit laying it, as it is (`DamageTicks.Removal`). */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	public GetTexturePath(): string
	public IsDebuff(): this is IDebuff
	public get IsPurgable(): boolean
	/**
	 * Notes the hit of `damage` the game reports `inflictor` of the unit of index `caster` dealing
	 * the unit of index `victim`: the burn it lays, laid already, takes it; one coming after it is
	 * left for it, for a tick.
	 */
	public static Hurt(victim: number, caster: number, inflictor: Ability, damage: number): void
}
