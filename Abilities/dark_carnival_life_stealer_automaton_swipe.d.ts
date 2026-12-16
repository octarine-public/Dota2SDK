// AUTO-GENERATED - do not edit.
/**
 * The Life Stealer Automaton's Swipe: he swings at the point, striking the enemies
 * within `radius` of him and `angle` degrees about the way to it. The swing reaches
 * `PredictionSDK.Threats` as that sector while he winds it up. He winds it up at
 * `playback_rate`, at `rage_playback_rate` while he rages: over 298 swings in the
 * Dark Carnival's matches it landed 0.6 s and 0.2 s after he began, against a cast
 * point of 0.36 in his data.
 */
declare class dark_carnival_life_stealer_automaton_swipe extends Ability {
	/** The units it strikes are knocked back, stunned while they fly. */
	public get AppliesUnitState(): bigint
	/** It knocks the units it strikes back `knockback_distance`. */
	public get MovesTarget(): boolean
	/** The knockback lasts `knockback_duration`. */
	public MovesTargetFor(): number
	public get SectorAngle(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseCastPointForLevel(level: number): number
}
