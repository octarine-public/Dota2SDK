// AUTO-GENERATED - do not edit.
/**
 * The Sven Automaton's Cleaving Strike: he swings at the point, striking the enemies
 * within `radius` of him and `angle` degrees about the way to it. The swing reaches
 * `PredictionSDK.Threats` as that sector while he winds it up.
 */
declare class dark_carnival_sven_automaton_cleaving_strike extends Ability {
	/** The units it strikes are knocked back, stunned while they fly. */
	public get AppliesUnitState(): bigint
	/** It knocks the units it strikes back `knockback_distance`. */
	public get MovesTarget(): boolean
	/** The knockback lasts `knockback_duration`. */
	public MovesTargetFor(): number
	public get SectorAngle(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
