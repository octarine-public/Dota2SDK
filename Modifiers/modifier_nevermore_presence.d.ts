// AUTO-GENERATED - do not edit.
/**
 * Presence of the Dark Lord on an enemy near Shadow Fiend: `presence_armor_reduction` armor, less
 * `bonus_armor_per_stack` for each stack of his aura, and `presence_magic_resistance_reduction`
 * magic resistance; off while Shadow Fiend is broken.
 */
declare class modifier_nevermore_presence extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public PostDataUpdate(): void
	public get ForceVisible(): boolean
	public IsDebuff(): this is IDebuff
}
