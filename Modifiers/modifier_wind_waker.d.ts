// AUTO-GENERATED - do not edit.
declare class modifier_wind_waker extends Modifier implements IBuff, IShield, IDisable, IDebuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly DebuffModifierName: string
	public readonly ShieldModifierName: string
	/** Held in the air while it lasts. */
	public get States(): Nullable<bigint>
	public IsDebuff(): this is IDebuff
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	public IsDisable(): this is IDisable
	/** The owner steers the cyclone it raised around itself (`tornado_speed`). */
	public get SteerSpeed(): number
	/** An enemy drops out of the cyclone hurt (`Ability.DamageOverTime`). */
	public get IsDamageOverTime(): boolean
	/**
	 * The cyclone on an enemy, the game's as Eul's (`LiftMotion.CycloneSwing`): swung round the
	 * spot the bearer was taken up at and set down there as the modifier ends. On the caster or an
	 * ally the caster may carry the cyclone off: no motion is known then.
	 */
	public CreateMotion(): Nullable<Motion>
}
