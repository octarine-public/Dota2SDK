// AUTO-GENERATED - do not edit.
/**
 * Cold Feet on a unit: it slows and ticks while it is on, and one that has not left the ability's
 * `break_distance` by its end is frozen. Out of that distance the game takes it off.
 */
declare class modifier_cold_feet extends StatModifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public get Duration(): number
	public IsDebuff(): this is IDebuff
	/**
	 * The freeze as it ends, `stun_duration` cut by the unit's status resistance; none on a unit
	 * immune to debuffs then.
	 */
	public HoldsAhead(horizon: number, out: IHoldAhead[]): void
	public get IsPurgable(): boolean
}
