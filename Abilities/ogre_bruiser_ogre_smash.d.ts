// AUTO-GENERATED - do not edit.
/**
 * Ogre Smash, an Ogre Bruiser's: as its cast point ends the club comes down `radius` ahead of the
 * ogre, the way it faces, striking and stunning the enemies within `radius` of that spot.
 */
declare class ogre_bruiser_ogre_smash extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** `player_cast_point` while a player controls the ogre, its data's otherwise. */
	public GetBaseCastPointForLevel(level: number): number
	/** `damage` and `damage_pct` percent of the health the target has as it lands. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** It comes down ahead of the ogre along its facing, wherever the point it was cast at lies. */
	public get SkillShotType(): ESkillShotType
	public get ThreatReach(): number
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	public get AppliesUnitState(): bigint
}
