// AUTO-GENERATED - do not edit.
/**
 * What Time Lapse remembers of a hero: where he stood and his health at each of the last `Kept`
 * beats he lived through, noted as the game notes them.
 */
declare class modifier_weaver_timelapse extends Modifier {
	public get IsPurgable(): boolean
	/**
	 * Where a Time Lapse going off at the game time `time`, no earlier than now, sets the hero down:
	 * the oldest spot the game still keeps then. None while the scripts have not seen it noted: in the
	 * first seconds after they start.
	 * @example
	 * const back = weaver.GetBuffByClass(modifier_weaver_timelapse)?.SpotAt(landsAt)
	 */
	public SpotAt(time: number, out?: Vector3): Nullable<Vector3>
	/**
	 * The health a Time Lapse going off at the game time `time`, no earlier than now, gives the hero
	 * over what he has now: it sets him back to what he had at the spot it takes him to (`SpotAt`).
	 * 0 when that is no more, or none is known.
	 * @example
	 * const gains = weaver.GetBuffByClass(modifier_weaver_timelapse)?.HealAt(landsAt) ?? 0
	 */
	public HealAt(time: number): number
}
