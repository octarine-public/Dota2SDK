// AUTO-GENERATED - do not edit.
declare class crystal_maiden_freezing_field extends Ability {
	/**
	 * With Aghanim's Scepter (`can_move`) the field is no channel, though the data still calls it
	 * channelled: it goes on around Crystal Maiden while she walks, attacks and casts, and no walk,
	 * cast, stop or hold ends it. She walks slowed by `shard_self_movement_speed_slow_pct`
	 * meanwhile.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** Its explosions fall all through the channel (`DamageOverTime`): nothing lands as it ends. */
	public get ChannelLands(): boolean
	/** Radius of each explosion of the field, in units: `explosion_radius` at its level. */
	public ExplosionRadius(): number
	/** An explosion as far off as they fall, `explosion_max_dist`, still strikes as far as it is wide, past `radius`. */
	public get StrayReach(): number
	/**
	 * Seconds between two explosions of the field: its duration over `num_explosions`, Aghanim's
	 * Scepter adding `shard_bonus_explosion` percent of them (100 a field, 120 with it).
	 * @example
	 * const nextIn = field.ExplosionInterval // 0.1 s, 0.083 s with the Scepter
	 */
	public get ExplosionInterval(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The explosions over the channel: `num_explosions` of them, `shard_bonus_explosion` percent
	 * more with the Scepter, evenly apart from its start and none as it ends. Each deals `damage`
	 * at the units inside it strikes by chance (`TickChance`), none surely; the Scepter's Frostbite
	 * comes beside them (`BesideOverTime`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * The Scepter's field Frostbites a unit inside `radius` once it has been there
	 * `frostbite_delay` seconds, on the frame after: Frostbite's own ticks from then
	 * (`crystal_maiden_frostbite.DamageOverTime`); none with no Scepter, `frostbite_delay` below
	 * zero.
	 */
	public BesideOverTime(out: DamageTicks, level: number): boolean
	/**
	 * Chance the explosion `tick`, counted from the first, strikes `target` where it stands, the
	 * caster where she stands. The explosions go round the quarters from the east (0 to 90 degrees,
	 * then 90 to 180), each at a random angle in its quarter and a random distance from
	 * `explosion_min_dist` to `explosion_max_dist`; one strikes the units within `explosion_radius`
	 * of it and their hull.
	 */
	public TickChance(target: Unit, tick: number): number
}
