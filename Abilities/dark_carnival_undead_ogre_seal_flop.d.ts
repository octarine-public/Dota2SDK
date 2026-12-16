// AUTO-GENERATED - do not edit.
/**
 * The undead seal's Flop: three hops along its facing as its cast point ends, each after the
 * first striking `damage_pct` of its attack within `radius`; `PredictionSDK.Threats` lays those
 * two. By the game's code the first lands 25 ahead, each after it `hop_distance` farther, less
 * `hop_shorten_step` off walkable ground, rising 33 per hop under a pull of 1250 per hop: 0.46 s
 * on flat ground. 41 casts in the Dark Carnival came down 0.43 to 0.47 s apart, 425 and 825 ahead.
 */
declare class dark_carnival_undead_ogre_seal_flop extends Ability {
	/** Each hop that strikes stuns the units it lands on for `stun_duration`. */
	public get AppliesUnitState(): bigint
	/** Its hops run from the seal along its facing, wherever the point it was cast at lies. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetRawDamage(): number
	/**
	 * The hops still to strike, from the seal at `input`'s source along its facing: timed from the
	 * end of its cast point, or from the start of its hops once they began.
	 */
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
}
