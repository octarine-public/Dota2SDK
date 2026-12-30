// AUTO-GENERATED - do not edit.
/** Cyclone on a unit: it is set down, and hurt, as this ends. */
declare class modifier_brewmaster_storm_cyclone extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** Held in the air while it lasts. */
	public get States(): Nullable<bigint>
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	/** The blow of its landing, as it ends (`Ability.DamageOverTime`). */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
