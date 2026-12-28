// AUTO-GENERATED - do not edit.
declare class enigma_black_hole extends Ability {
	/** The hole draws in whoever is near it until it ends. */
	public StandsFor(_states: bigint): number
	public get AppliesUnitState(): bigint
	/**
	 * The hole stands from the channel's start and is a threat of its own; the end of the channel
	 * brings nothing.
	 */
	public get ChannelLands(): boolean
	/**
	 * Units a second Black Hole draws a unit toward its middle once the unit is within `radius`:
	 * `pull_speed` (`SpiralOf`).
	 */
	public get PullSpeed(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The hole deals its damage only as it ticks, while Enigma channels: `damage` and, with the
	 * Scepter, `scepter_pct_damage` percent of the unit's maximum health every 0.97 s of
	 * `duration`, the first 0.97 s after it lands, each on the first frame due - 1, 1.97, 2.93,
	 * 3.9 s. The 0.97 s is the server's own, not the data's, whose `tick_rate` is its pull's.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * How the hole draws `unit` from the game time `since`, round and in toward its middle
	 * (`SpiralMotion`): `pull_speed` a second closer and `pull_rotate_speed` radians a second
	 * round, until `duration` past the hole's coming. With `scepter` the outer pull goes at
	 * `scepter_drag_speed` and `scepter_pull_rotate_speed` until the unit's hull meets `radius`,
	 * then at the inner pace.
	 * @param hole The hole's thinker, at its middle.
	 */
	public SpiralOf(unit: Unit, hole: Unit, since: number, scepter: boolean): Nullable<Motion>
	/** The game applies the full duration whatever the target's status resistance. */
	public get IsAffectedByStatusResistance(): boolean
}
