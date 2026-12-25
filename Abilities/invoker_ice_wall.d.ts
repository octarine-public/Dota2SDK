// AUTO-GENERATED - do not edit.
declare class invoker_ice_wall extends invoker_spell_extends {
	/**
	 * The wall is aimed by Invoker's facing and the glacier as a vector: see `IceWallStrategy` and
	 * `GlacierStrategy`.
	 */
	public get PredictionStrategy(): IPredictionStrategy
	/** How far ahead of Invoker, across his facing, the middle of the wall rises. */
	public get PlaceDistance(): number
	/** The wall's length from end to end, a talent or Aghanim's counted. */
	public get WallLength(): number
	/** How far from the wall's line, to each side, it takes a unit, a talent or Aghanim's counted. */
	public get WallWidth(): number
	/**
	 * How far from Invoker the glacier may be cast, as a vector: none without the Quas variant
	 * of Aghanim's Scepter, the only one that makes the wall a glacier (`IsGlacier`).
	 */
	public get GlacierRange(): number
	/** Whether the wall is a glacier cast as a vector: the Quas variant of Aghanim's. */
	public get IsGlacier(): boolean
	/** Seconds after the cast the glacier starts to rise at its point. */
	public get GlacierDelay(): number
	/** How fast the glacier grows from its point along its line, in units a second. */
	public get GlacierSpeed(): number
	public GetBaseCastRangeForLevel(level: number): number
	/**
	 * The wall burns the enemies along it while it stands (`duration` by Quas): `damage_per_second`
	 * by Exort over each `tick_interval`, the first as it rises; none after a unit walks off.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/**
	 * The burn of a unit the wall has touched (`modifier_invoker_ice_wall_slow_debuff`): the same
	 * ticks, the first at the touch, for `slow_duration` after the last one, which does not move
	 * them; times `share`.
	 */
	public TouchOverTime(out: DamageTicks, share?: number): boolean
}
