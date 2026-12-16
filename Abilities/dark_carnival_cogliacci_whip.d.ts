// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's Whip: as its channel begins he marks the spots it cracks, the first
 * `crack_initial_time` after and each next one `crack_interval` later, in the order he marked
 * them, fearing the enemies within the radius its mark shows. Each crack reaches
 * `PredictionSDK.Threats` as that circle. The ring closing on a mark and the mark the game draws
 * again before its crack are that crack, not another.
 */
declare class dark_carnival_cogliacci_whip extends Ability {
	/** A crack fears the enemies it lands on for `fear_duration`, as the game's fear does. */
	public get AppliesUnitState(): bigint
	public GetBaseDamageForLevel(level: number): number
}
