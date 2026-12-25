// AUTO-GENERATED - do not edit.
declare class item_stormcrafter extends Item {
	/** Its lightning is magical: the data names no type. */
	public get DamageType(): DAMAGE_TYPES
	public GetBaseDamageForLevel(level: number): number
	/** Chance that its lightning takes the unit last asked about, of those in its range (`Strikes`). */
	public TickChance(_target: Unit, _tick: number): number
}
