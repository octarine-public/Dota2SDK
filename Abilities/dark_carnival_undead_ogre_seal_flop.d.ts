// AUTO-GENERATED - do not edit.
/**
 * The undead seal's Flop: as its cast point ends it hops toward the point it was cast at, and
 * each hop deals `damage_pct` of its attack within `radius` where it comes down. It reaches
 * `PredictionSDK.Threats` as the circle round the seal while it casts, then as each hop's landing
 * (`ThreatHops`).
 */
declare class dark_carnival_undead_ogre_seal_flop extends Ability {
	/** Its first hop comes down next to the seal: the cast threatens the ground round it. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetRawDamage(_target: Unit): number
}
