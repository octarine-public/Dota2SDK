// AUTO-GENERATED - do not edit.
/**
 * Reactive Tazer: Techies charges an ally, or himself when alone, for `duration`: `bonus_ms` more
 * movement speed, whoever attacks the bearer is disarmed, and as it ends it blows up on the enemies
 * within `explosion_radius`. A buff cast at a unit of his side.
 */
declare class techies_reactive_tazer extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_techies_reactive_tazer"
	/** Whatever ends the charge sets it off. */
	public BurstsOnRemoval(_modifier: Modifier): boolean
	public IsBuff(): this is IBuff
	/**
	 * Cast as the fight begins: its movement speed is what carries Techies into the fight, so it does
	 * not wait for him to walk into attack range.
	 */
	public get IsCombatBuff(): boolean
	/** The disarm of the blast. */
	public get MoreUnitState(): bigint
	public GetBaseDamageForLevel(level: number): number
	/** An enemy landing an attack on the bearer is disarmed for `disarm_duration`. */
	public get DisarmsAttackers(): boolean
	/** Radius of the blast: `explosion_radius`. */
	public get StrikeRadius(): number
	/** The charge blows up on the enemies round its bearer as it ends (`damage`). */
	public get StrikesEnemies(): boolean
	/** The charge blows up as it ends: its `duration` after the cast. */
	public ThreatLead(distance: number, hull?: number): number
	/** Techies may end it at any moment. */
	public get LetGoSooner(): number
}
