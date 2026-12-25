// AUTO-GENERATED - do not edit.
/** Orb of Venom's poison on the unit its bearer hit: it ticks its item's damage (`Ability.DamageOverTime`). */
declare class modifier_item_orb_of_venom_slow extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** Its item's ticks; none beside the poison of Orb of Corrosion or Mage Slayer, which take its place. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
