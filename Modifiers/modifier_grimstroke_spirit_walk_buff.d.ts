// AUTO-GENERATED - do not edit.
/**
 * Ink Swell on its bearer: ticks at the enemies round it, and as it ends a swell as strong as the
 * share of `max_threshold_duration` an enemy hero was within the radius.
 */
declare class modifier_grimstroke_spirit_walk_buff extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * The most of its full strength the swell may still come to, 0 to 1: the time an enemy buff was
	 * seen with no enemy hero by its bearer is lost to it.
	 */
	public get SwellShare(): number
}
