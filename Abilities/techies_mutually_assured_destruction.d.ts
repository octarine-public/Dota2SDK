// AUTO-GENERATED - do not edit.
/**
 * M.A.D.: the barrel Techies leave where they die goes off `explosion_delay` later; with the Shard
 * they plant one too, which goes off that long after they set it off. The same particle shows both
 * set off.
 */
declare class techies_mutually_assured_destruction extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** None for the barrel Techies leave as they die; only the one planted with the Shard is cast. */
	public get CastPoint(): number
	/** Its barrel goes off with no cast, where Techies die. */
	public get StrikesEnemies(): boolean
}
