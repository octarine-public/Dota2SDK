// AUTO-GENERATED - do not edit.
/**
 * Scorched Earth: Doom sets the ground around him on fire for `duration` - a buff on himself, cast
 * at nothing: it burns the enemies within `radius` of him and quickens him
 * (`bonus_movement_speed_pct`). With its last talent (`is_permanent`) the fire is on for good from
 * the moment the talent is learned.
 */
declare class doom_bringer_scorched_earth extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_doom_bringer_scorched_earth_effect"
	public IsBuff(): this is IBuff
	/**
	 * Its haste takes Doom into the fight, and the fire burns around him wherever he stands: cast
	 * as the fight begins.
	 */
	public get IsCombatBuff(): boolean
	/**
	 * Not while the fire is on for good (`is_permanent`, its talent): the game takes the cast and
	 * trades the lasting fire for one of `duration`.
	 */
	public get CanBeUsable(): boolean
	/** Doom runs `bonus_movement_speed_pct` percent faster in the fire. */
	public SpeedsUp(caster: Unit): number
	/** Whether the fire is on for good: its talent is learned. */
	public get IsPermanent(): boolean
	/**
	 * Whether the fire burning now lasts for good: its talent learned (`IsPermanent`) and the effect
	 * on Doom with no end - a cast under the talent trades it for one of `duration`.
	 */
	public get BurnsForGood(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The flames burn the enemies within `radius` of Doom while they last (`duration`, or for good:
	 * `BurnsForGood`): `damage_per_second` each second, the first a second after they come on, the
	 * last as they end, none after a unit walks out. The second between ticks is the server's own,
	 * not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
