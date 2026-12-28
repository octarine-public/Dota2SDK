// AUTO-GENERATED - do not edit.
/** The next ticks of a Stroke of Fate's flight, read off its particle (`ReadStrokeFlight`). */
interface IStrokeFlight {
	/** Where the stroke is now, then where it will be on each of the next three ticks. */
	readonly Points: readonly Vector3[]
	/** Its radius at each of `Points`, from the ability's start radius at the cast to its end radius. */
	readonly Radii: readonly number[]
	/**
	 * Where it ends, when it goes there straight from the last of `Points`; none while a turn of it still
	 * to come carries it out of its start radius off that line.
	 */
	readonly End?: Vector3
	/** Its speed in units a second, by the step it takes next. */
	readonly Speed: number
	/** The game time the flight was read at. */
	readonly Time: number
}
declare class grimstroke_dark_artistry extends Ability implements INuke {
	/**
	 * The next few ticks of a Stroke of Fate, told from its particle's places: a straight way from the second
	 * on, the curve its player drew from the third. None before that, and none once it stands still.
	 */
	public ReadStrokeFlight(particle: NetworkedParticle): Nullable<IStrokeFlight>
	public get EndRadius(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/**
	 * `damage`, and what an enemy's stroke at the highest roll gains by the units it hits before
	 * `target`: those it slowed already and those between Grimstroke and `target` in its width,
	 * `bonus_damage_per_hero` for a hero, `bonus_damage_per_creep` for any other.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
