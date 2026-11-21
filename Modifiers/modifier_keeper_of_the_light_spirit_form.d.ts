// AUTO-GENERATED - do not edit.
/**
 * Spirit Form: `cast_range` more cast range, and Bright Speed `movement_speed` percent faster
 * (`modifier_keeper_of_the_light_bright_speed` reads it).
 */
declare class modifier_keeper_of_the_light_spirit_form extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get IsPurgable(): boolean
	/** Percent more move speed Bright Speed gives while the form is on: `movement_speed`. */
	public get BrightSpeedPct(): number
	public IsBuff(): this is IBuff
}
