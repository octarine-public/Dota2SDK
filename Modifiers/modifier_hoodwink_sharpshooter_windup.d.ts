// AUTO-GENERATED - do not edit.
declare class modifier_hoodwink_sharpshooter_windup extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	/**
	 * How charged the arrow is, 0 to 1: the server keeps the power in hundredths in the stack count,
	 * and fires the arrow with the power it has once released - at 1 it is charged in full.
	 */
	public get Power(): number
	/** Damage the arrow deals before resistances if released now: `max_damage` times `Power`. */
	public get RemainingDamage(): number
	public IsBuff(): this is IBuff
	/**
	 * The power an arrow released at the game time `time` has, 0 to 1: it starts at `base_power` and
	 * grows to 1 over `max_charge_time`.
	 */
	public PowerAt(time: number): number
	/**
	 * The arrow at `victim` while he stands in the line Hoodwink aims along: with the power it has
	 * now it lands at the soonest, released this moment, and at the latest as the time to aim runs out.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
