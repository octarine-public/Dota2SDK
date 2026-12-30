// AUTO-GENERATED - do not edit.
/**
 * Withering Mist on an enemy of Abaddon's: its health restoration cut by `min_heal_reduction_pct`
 * percent at full health, growing in a line to `max_heal_reduction_pct` at none - read from its
 * health in whole percents, as the game does.
 */
declare class modifier_abaddon_withering_mist_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * Its parent's regeneration a second with `health` of `maxHealth`, cut as it is at that health:
	 * over the amplification `Unit.HealthRegenAt` puts on it, which has the cut at its health now.
	 */
	public HealthRegenWith(health: number, maxHealth: number): number
}
