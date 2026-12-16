// AUTO-GENERATED - do not edit.
/** Battle Fury's bonus damage and cleave; the game's cleave leaves `upgraded_cleave_bonus` out. */
declare class modifier_item_battlefury extends Modifier {
	/**
	 * The cleaves of its melee owner's swings at another unit that catch `victim` within `horizon`
	 * seconds (`Unit.CleaveBlows`): `cleave_damage_percent` of its attack from a swing at a hero,
	 * `cleave_damage_percent_creep` from one at anything else.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
