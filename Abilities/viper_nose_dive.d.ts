// AUTO-GENERATED - do not edit.
declare class viper_nose_dive extends Ability {
	/** Nose Dive's `start_height` at its level. */
	public get StartHeight(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * Its blow where she lands: the one tick of Corrosive Skin it lays on the units around - its
	 * `damage` at the skin's own level, at once with the dive's Aghanim's Scepter; the skin is gone a
	 * moment after, its next ticks never come. The dive has no damage of its own in the data.
	 */
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The pool it lays where she lands: Nethertoxin's, at its own level, hurting the units in it while
	 * they stand there (`viper_nethertoxin.DamageOverTime`).
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/**
	 * False: the pool, once it lies, is Nethertoxin's own field, seen and answered as
	 * Nethertoxin's, so the dive lays none of its own.
	 */
	public get LaysField(): boolean
	/**
	 * A circle, not a line: Viper dives to the point it was cast at and corrodes around it where
	 * she lands. Read as a line, the dive would end a radius and the target's hull short of the
	 * point, and the landing would be expected well before it comes.
	 */
	public get SkillShotType(): ESkillShotType
	/** She dives to the point. */
	public get MovesCaster(): boolean
	/** The dive toward `toward` at `dive_speed`, starting at `landsAt`. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
