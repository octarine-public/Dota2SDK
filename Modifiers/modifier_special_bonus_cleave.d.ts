// AUTO-GENERATED - do not edit.
/**
 * A cleave talent: its `value` percent of its melee owner's attack to the enemies in front, 150
 * to each side at the owner widening to 360 at 675 ahead: the talent's data holds only `value`,
 * the game's code holds the shape.
 */
declare class modifier_special_bonus_cleave extends Modifier {
	/**
	 * The cleaves of its owner's swings at another unit that catch `victim` within `horizon`
	 * seconds (`Unit.CleaveBlows`).
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
