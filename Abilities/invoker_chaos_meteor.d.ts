// AUTO-GENERATED - do not edit.
declare class invoker_chaos_meteor extends invoker_spell_extends {
	/** The meteor falls for a fixed time rather than flying at a speed. */
	public get Speed(): number
	/**
	 * Seconds from the end of the cast point to the meteor landing: `land_time` rounded up to a
	 * tick, the same as `ActivationDelay`.
	 */
	public get LandTime(): number
	/** Units the meteor rolls on from where it lands, along the direction it was cast in. */
	public get TravelDistance(): number
	/** Speed of the roll. */
	public get TravelSpeed(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The contact damage by Exort. */
	public get AbilityDamage(): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The contacts after the one as it lands, at a unit where it lands: `main_damage` by Exort each
	 * `damage_interval` while the rolling meteor (`TravelSpeed`) still covers it
	 * (`area_of_effect`); none after a unit walks out. Its burn beside (`BesideOverTime`).
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/**
	 * The burns the contacts lay on a unit where it lands (`BurnOverTime`), told as one: those of two
	 * contacts tick in turn, `damage_interval` apart.
	 */
	public BesideOverTime(out: DamageTicks, level: number): boolean
	/**
	 * The burn one contact lays: `burn_dps` by Exort each second for `burn_duration`, the last as it
	 * ends. Every contact lays a burn of its own, ticking beside the ones before.
	 */
	public BurnOverTime(out: DamageTicks): boolean
	/**
	 * Whether a meteor of this ability that struck `unit` before the game time `time` covers it then,
	 * where it will have walked by that time (`Unit.PredictPosition`).
	 */
	public CoversAt(unit: Unit, time: number): boolean
	public GetBaseActivationDelayForLevel(level: number): number
	/** The meteor lands whole where it was cast and rolls on along the cast direction, harming whatever is under it. */
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
}
