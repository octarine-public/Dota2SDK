// AUTO-GENERATED - do not edit.
/**
 * Toxic Tincture's count on an enemy: its stacks count the Vile Phial hits on it, each renewing it
 * for `counter_duration`, and the one reaching `required_hits` turns it into the poison
 * (`modifier_item_vile_phial_poison`). No dispel takes it off.
 */
declare class modifier_item_vile_phial_counter extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public get IsPurgable(): boolean
	public IsDebuff(): this is IDebuff
}
