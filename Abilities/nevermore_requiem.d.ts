// AUTO-GENERATED - do not edit.
/**
 * Requiem of Souls: a line for each soul out of Shadow Fiend, cast or as he dies, and with Aghanim's
 * Scepter back to him from where each ended. Each line of a cast fears the units it strikes, those
 * of his death none.
 */
declare class nevermore_requiem extends Ability {
	/** Its lines spreads out of the caster at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	/**
	 * Its lines begin `WidthStart` out from him, that wide each, and take the first step of their way
	 * as they set out.
	 */
	public get WaveLead(): number
	/** Its lines widen from `WidthStart` to `WidthEnd` over `requiem_radius`, the edge that much faster than they are. */
	public get WaveSpeed(): number
	/** Its lines take what stands within their radius of where they run, before them or behind: `WidthEnd` at the widest. */
	public get WaveDepth(): number
	/** Longer by `requiem_duration_per_soul` for each line that strikes `target` after the first. */
	public GetAppliedDuration(target: Unit): number
	public get AppliesUnitState(): bigint
	/** None from the lines his death lets out, nor with no soul on him to make a line of. */
	public StatesOnAt(target: Unit, time: number): bigint
	/**
	 * Radius of each Requiem line where it ends, `requiem_radius` on from where it begins:
	 * `requiem_line_width_end`. `AOERadius` is `requiem_radius` with this added.
	 */
	public get WidthEnd(): number
	/**
	 * Radius of each Requiem line where it begins, this far out from Shadow Fiend:
	 * `requiem_line_width_start` (`LinesAt`).
	 */
	public get WidthStart(): number
	public get AOERadius(): number
	/** The souls a release takes: Necromastery's on Shadow Fiend, up to `max_soul_release`. */
	public get Souls(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** `AbilityDamage` for each line that strikes `target` (`LinesAt`). */
	public GetRawDamage(target: Unit): number
	/**
	 * Every line that strikes `target` lands as a hit of its own - reduced, blocked and rounded up
	 * by itself, through the shields `context` carries one after another: their sum.
	 */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Adds to `out` the lines on their way back to Shadow Fiend that strike `target` within `horizon`
	 * seconds: `requiem_damage_pct_scepter` percent of a line's damage each, and its fear.
	 */
	public LinesBack(target: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/**
	 * How many lines of a release from `from` strike `target` where it stands: one for each
	 * `requiem_soul_conversion` souls (`Souls`), at even angles round from the world's east, each
	 * leaving `WidthStart` out from `from` that wide and growing to `WidthEnd` over
	 * `requiem_radius`; a line strikes a unit within that and its hull.
	 * @param released How many lines there are, by his souls now by default.
	 */
	public LinesAt(target: Unit, from?: Vector3 | undefined, released?: number): number
}
