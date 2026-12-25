// AUTO-GENERATED - do not edit.
/**
 * LVL ? Pain on a hero Doom hit: as it ends it deals `bonus_damage_pct_base` percent of what Doom
 * dealt the hero meanwhile, the hit that laid it counted twice, to the hero and to every enemy of
 * Doom within `spread_radius` of it. On a hero whose level divides by `level_multiplier` both the
 * damage and the radius grow by `bonus_at_level_pct` percent.
 */
declare class modifier_doom_bringer_lvl_pain_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public get IsPurgable(): boolean
	public get GathersDamage(): boolean
	/** It bursts once as it ends (`DamageOverTime`). */
	public get IsDamageOverTime(): boolean
	/** Notes `damage` the unit of index `attacker` dealt, by an attack or not, to that of index `victim`. */
	public static Hurt(victim: number, attacker: number, damage: number, byAttack: boolean): void
	/**
	 * The burst on the hero, as it ends; the share of what Doom deals from now on is a blow of its
	 * own (`BlowsOnBearer`).
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/** The share, as it ends, of what Doom is on the way to deal its parent before that (`Unit.HurtsAhead`). */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
}
