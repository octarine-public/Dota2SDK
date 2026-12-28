// AUTO-GENERATED - do not edit.
/**
 * Ink Swell: a buff on an ally or on Grimstroke for `buff_duration`. Enemies within `radius` of
 * the bearer take ticks of damage meanwhile; as the buff ends, those within it take a burst and a
 * stun, at their full only after `max_threshold_duration` of ticks with an enemy in the radius
 * (`FullSwellTime`): a buff with no enemy by it stuns no one.
 */
declare class grimstroke_spirit_walk extends Ability {
	/** The buff now on a unit. */
	public Swelling: Nullable<modifier_grimstroke_spirit_walk_buff>
	/**
	 * Seconds of the buff with an enemy within its radius that bring the end's damage and stun in
	 * full (`max_threshold_duration`): the rest of the buff may pass with none by its bearer.
	 */
	public get FullSwellTime(): number
	/**
	 * The share of its bearer's move speed the buff adds (`movespeed_bonus_pct`, 0.2 - 0.35 with the
	 * talent): Grimstroke under it closes on a target a fifth faster.
	 */
	public get SpeedBonus(): number
	/** The stun of the swell. */
	public get MoreUnitState(): bigint
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The tendrils at the enemies within `radius` of the unit it is cast on while it lasts
	 * (`buff_duration`): `damage_per_tick` each `tick_rate`, the first a tick after it lands, none
	 * as it ends; then the swell as it ends, `max_damage` after a hero was near it for
	 * `max_threshold_duration` - less for less, as the buff weighs. The Shard's `shard_bonus_damage_pct` adds to both.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * With the Shard the cast lays a basic dispel on the unit it is cast at; read off the class,
	 * before any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** The ink swells over the enemies round its bearer as it ends. */
	public get StrikesEnemies(): boolean
	/** Its tendrils hurt from their first tick, the ink swells as it ends. */
	public get HurtsBefore(): number
	/** The ink swells as it ends: its `buff_duration` after the cast. */
	public ThreatLead(distance: number, hull?: number): number
}
