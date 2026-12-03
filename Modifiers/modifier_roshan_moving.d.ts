// AUTO-GENERATED - do not edit.
declare class modifier_roshan_moving extends Modifier {
	/**
	 * How many times Roshan has grabbed a hero standing in his way on this walk between the pits.
	 * The server keeps the count to itself, so the SDK counts the grabs it sees and raises the
	 * count when he is seen walking faster than it gives; grabs out of sight are missing until
	 * then.
	 */
	public Interrupts: number
	public get IsPurgable(): boolean
	/**
	 * Move speed the walk has gained from {@link Interrupts}:
	 * `move_pits_bonus_speed_per_interrupt` for each, `move_pits_max_bonus_speed` at most.
	 */
	public get SpeedBonus(): number
}
