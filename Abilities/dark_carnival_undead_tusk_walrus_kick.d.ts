// AUTO-GENERATED - do not edit.
/**
 * The Undead Tusk's Walrus Kick: a kick landing on the units within `radius` of a spot `offset`
 * before him, which fly `push_length` away stunned and frozen for `air_time`. As his cast point
 * begins the game marks that circle; it reaches `PredictionSDK.Threats` as the circle the marker
 * shows, landing as the marker's delay runs out, and before the marker as the circle guessed from
 * his facing.
 */
declare class dark_carnival_undead_tusk_walrus_kick extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** `damage_pct` percent of its attack damage. */
	public GetRawDamage(): number
	/** The units it kicks fly stunned and frozen. */
	public get AppliesUnitState(): bigint
	/** The kick sends the units it lands on flying. */
	public get MovesTarget(): boolean
	/** The flight lasts `air_time`. */
	public MovesTargetFor(): number
}
