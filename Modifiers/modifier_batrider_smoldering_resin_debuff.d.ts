// AUTO-GENERATED - do not edit.
/**
 * Smoldering Resin on a unit, one of each Batrider's: his attack lays it with `total_ticks` ticks
 * queued, one each `tick_rate` after it is laid. Every attack of his landing on it adds to the next
 * `total_ticks` ticks `tick_attack_damage_pct` percent of its damage, physical, after the unit's
 * cut of an attack but before armor; it ends at the first empty tick. The laying attack counts
 * once, the least it deals, until the first tick shows it twice. Its queue holds the attacks seen
 * landing or on their way (`IncomingDamage`) at the lowest roll, not Sticky Napalm's damage.
 */
declare class modifier_batrider_smoldering_resin_debuff extends Modifier {
	/** It deals its queue by itself once an attack fed it (`DamageOverTime`). */
	public get IsDamageOverTime(): boolean
	/**
	 * Its ticks to come: each the share of every attack fed to it, landed or on its way, queued for
	 * it (`DamageTicks.Shares`), physical.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	public get IsPurgable(): boolean
	/**
	 * Notes the attack of `caster` the game reports landing on `victim`, `damage` of it taken off:
	 * the debuff of his on it takes it; one it lays, coming after it, finds it left for a tick.
	 */
	public static Hurt(victim: Unit, caster: Unit, damage: number): void
	/**
	 * Notes a tick of `caster`'s Smoldering Resin the game reports `victim` taking, `damage` of it:
	 * his debuff on it learns from its first whether the attack laying it counted twice.
	 */
	public static Ticked(victim: Unit, caster: Unit, damage: number): void
}
