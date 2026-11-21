// AUTO-GENERATED - do not edit.
/**
 * Sling Grenade on an enemy: slowed `movespeed_slow_max` percent as it lands, easing to
 * `movespeed_slow_min` as it ends (the two the game sends), and burning by itself (its item's
 * damage over time).
 */
declare class modifier_item_bloodslinger_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public get IsPurgable(): boolean
	public IsDebuff(): this is IDebuff
}
