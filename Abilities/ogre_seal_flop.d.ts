// AUTO-GENERATED - do not edit.
/**
 * Seal Flop, an Ancient Ogre Seal's: `max_bounces` hops along its facing as its cast point ends,
 * each `leap_distance` long at `leap_speed`, striking the enemies within `radius` where it comes
 * down for `flop_damage`, the first step of a hop taken as it sets out. The seal turns on its
 * way, which the landings laid ahead do not count.
 */
interface ogre_seal_flop extends Ability {
	/** `player_cast_point` while a player controls the seal, its data's otherwise. */
	GetBaseCastPointForLevel(level: number): number
	GetBaseAOERadiusForLevel(level: number): number
	GetBaseDamageForLevel(level: number): number
	get SkillShotType(): ESkillShotType
	get ThreatReach(): number
	/**
	 * The hops still to come down, from the seal at `input`'s source along its facing: timed from
	 * the end of its cast point, or from when it went off (`WentOffAt`) once it hops; from the hop
	 * it is in, taken for the first, when the cast itself was not seen.
	 */
	GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
}
