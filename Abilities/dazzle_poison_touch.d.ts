// AUTO-GENERATED - do not edit.
/**
 * Poison Touch: a cone of poison from Dazzle toward the unit cast at, `end_distance` long, slows
 * and burns what it strikes. Cast by his soul of Nothl Projection (`IsCastBySoul`) it hexes them
 * too, for the projection's `poison_touch_hex`: the hex comes with the poison when its caster
 * carries `modifier_dazzle_nothl_projection_soul_clone`, so a cast by his body never hexes.
 */
declare class dazzle_poison_touch extends Ability {
	public get ProjectileAttachment(): string
	public get EndRadius(): number
	/**
	 * How far the cone reaches: `end_distance`. A unit is cast at from the data's cast range, 800
	 * at the fourth level.
	 */
	public get Range(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * Poison Touch deals its damage only as it ticks: `damage` each second, the first as it lands,
	 * the last as it ends. The second between ticks is the server's own, not in the data, which
	 * gives `damage` a second. Dazzle's attacks lengthen the poison and leave its ticks' times as
	 * they were.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseSpeedForLevel(level: number): number
	/** Whether its caster is Dazzle's soul of Nothl Projection: then it hexes what it strikes. */
	public get IsCastBySoul(): boolean
	/** A hex, cast by the soul (`IsCastBySoul`); nothing else holds what it strikes. */
	public get AppliesUnitState(): bigint
}
