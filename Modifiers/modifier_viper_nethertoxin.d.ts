// AUTO-GENERATED - do not edit.
declare class modifier_viper_nethertoxin extends Modifier implements IDebuff, IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly DebuffModifierName: string
	/**
	 * How far the toxin has grown, 0 to 1: the modifier's `ElapsedTime` over its ability's
	 * `MaxDuration` (`max_duration` when the scripts do not have the ability), held within 0 and 1;
	 * 0 when that duration is 0.
	 */
	public get EffMultiplier(): number
	public IsDebuff(): this is IDebuff
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
}
