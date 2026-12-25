// AUTO-GENERATED - do not edit.
declare class ringmaster_wheel extends Ability {
	/** The wheel standing now, by its `modifier_ringmaster_wheel_mesmerize`; `undefined` with none. */
	public Standing: Nullable<Modifier>
	/** Game time the wheel standing now blows up, once it holds a unit; `Infinity` till then. */
	public BlowsUpAt: number
	/** The wheel's `min_range` at its level. */
	public get MinRange(): number
	/**
	 * Dot-product threshold of the mesmerize cone: a unit is caught while it faces the
	 * wheel closer than this, 0.08715 being cos 85°.
	 */
	public get VisionCone(): number
	/**
	 * Seconds a unit in the wheel's radius has to face it (`VisionCone`) to be mesmerized: then it
	 * is pulled to the wheel and stunned for `wheel_stun`
	 * (`modifier_ringmaster_wheel_mesmerize_pull`). A unit that never faces it, standing turned
	 * away or walking past, is only slowed and burnt: the stun is not the cast's own, so the class
	 * names no state it applies.
	 */
	public get FaceDuration(): number
	/** Whether `unit` looks at the wheel standing now, in its radius, closer than its `VisionCone`. */
	public Holds(unit: Unit): boolean
	/**
	 * Game time the pull of a unit caught at game time `from` ends, with the wheel: `wheel_stun`
	 * after it caught the first.
	 */
	public PullsUntil(from: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * A circle, not a line: the wheel rolls to the point it was cast at and stands there,
	 * mesmerizing around it.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The wheel's aura where it stops, while it stands (`trap_duration`): `aura_damage` a second
	 * over each `aura_tick_interval`, the first a tick after it arrives, the last as it ends, and
	 * `explosion_damage` as it ends - mesmerized or not; none after a unit walks out. The wheel
	 * that holds a unit ends with it instead, sooner or later (`BlowsUpAt`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
