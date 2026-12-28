// AUTO-GENERATED - do not edit.
/**
 * The bleed Kez's katana leaves: its stacks are the raw damage still to bleed out, each hit of the
 * katana adding to them and renewing it.
 */
declare class modifier_kez_katana_bleed extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * Each second while it lasts, the first a second after it is laid, the last as it ends: the stacks it was last
	 * renewed with over `katana_bleed_duration`, rounded up, and no more than the stacks left;
	 * physical. A hit renews its time and the tick's damage, not the ticks' times. The second is the
	 * server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
}
