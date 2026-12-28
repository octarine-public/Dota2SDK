// AUTO-GENERATED - do not edit.
declare class visage_silent_as_the_grave extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_visage_silent_as_the_grave"
	public IsBuff(): this is IBuff
	/**
	 * With the Scepter Visage flies invisible (`invis`). With no owner (the class looked at before
	 * any unit carries it) it answers at its best.
	 */
	public get IsInvisibility(): boolean
	/** Flying, Visage moves `movespeed_bonus` percent faster. */
	public SpeedsUp(caster: Unit): number
}
