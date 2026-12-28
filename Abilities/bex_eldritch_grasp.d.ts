// AUTO-GENERATED - do not edit.
/**
 * Eldritch Grasp: cast at a unit of Bex's side, most often Bex himself, with no cast point. As it
 * lands it latches every enemy within `tentacle_range` of that unit, the grasper, slowing and
 * burning them for `duration`; one farther than `latch_range` from the grasper breaks free. As
 * the grasp ends, the enemies still latched are pulled at `pull_speed` toward where the grasper
 * stands then, to `tentacle_pull_to_range` of it, for `max_pull_time` at most.
 */
declare class bex_eldritch_grasp extends Ability {
	/** Enemies this near the grasper as the grasp lands are latched: `tentacle_range`. */
	public GetBaseAOERadiusForLevel(level: number): number
	/** How far from the grasper a latched enemy breaks free: `latch_range`. */
	public get LatchRange(): number
	/** Seconds the latch holds before the pull: `duration`. */
	public get LatchDuration(): number
	/** How near the grasper the pull leaves an enemy: `tentacle_pull_to_range`. */
	public get PullToRange(): number
	/**
	 * The latch burns an enemy `latch_tick_count` times over `duration`, `damage_per_second` in
	 * all, the first `latch_first_tick_delay` after it lands. One more tick as the grasp ends is
	 * the pull's `pull_damage`: an enemy farther than `tentacle_pull_to_range` takes it as it
	 * arrives (`PullTime`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Seconds the pull takes to bring a unit `distance` from where it ends to `tentacle_pull_to_range` of it. */
	public PullTime(distance: number): number
	/** Whether `unit` grasps now - the grasp of this ability's owner on it, till the pull. */
	public Grasps(unit: Unit): boolean
	/** The tentacles burn the enemies round the unit it is cast at. */
	public get StrikesEnemies(): boolean
	/** The grasp ends in a pull of the enemies it latched toward the grasper. */
	public get MovesTarget(): boolean
	public get PullsTarget(): boolean
	/** The pull's travel (`PullTime`), Bex himself the grasper. */
	public MovesTargetFor(target: Unit): number
	/** The pull comes as the grasp ends, `LatchDuration` after the cast. */
	public ThreatLead(_distance: number, _hull?: number): number
}
