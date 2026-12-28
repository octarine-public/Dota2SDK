// AUTO-GENERATED - do not edit.
/**
 * Last Word on a unit: its damage comes as `debuff_duration` runs out, or as the unit casts a spell
 * - a channeled one as its channel ends; an item sets off nothing.
 */
declare class modifier_silencer_last_word extends Modifier {
	/** It pops, gone with it, as `debuff_duration` is over: the time the game gives it runs on a moment longer. */
	public get DieTime(): number
	/** The damage by its bearer's Intelligence, at the end of the cast point it is in when that is sooner. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
