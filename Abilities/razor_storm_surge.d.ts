// AUTO-GENERATED - do not edit.
/**
 * Storm Surge: an attack that lands on Razor, on its chance, and any enemy spell aimed at him set
 * off a lightning at its source and those round it, no sooner than `strike_internal_cd` after the
 * last one.
 */
declare class razor_storm_surge extends Ability {
	/** Game time its lightning last struck a unit seen; `-Infinity` for none. */
	public StruckAt: number
	/** Whether Razor is under Eye of the Storm, which the Shard quickens it by. */
	public get InStorm(): boolean
	/** Seconds from one lightning to the next. */
	public get Every(): number
	/** Chance, 0 to 1, that an attack landing on Razor sets it off. */
	public get StrikeChance(): number
}
