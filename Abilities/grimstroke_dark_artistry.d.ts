// AUTO-GENERATED - do not edit.
/** The next ticks of a Stroke of Fate's flight, read off its particle (`ReadStrokeFlight`). */
interface IStrokeFlight {
	/** Where the stroke is now, then where it will be on each of the next three ticks. */
	readonly Points: readonly Vector3[]
	/**
	 * Its radius at each of `Points`, growing from the ability's start radius at the cast to its end
	 * radius at the end of its range.
	 */
	readonly Radii: readonly number[]
	/** Its speed in units a second, from the last two positions seen. */
	readonly Speed: number
	/** The game time the flight was read at. */
	readonly Time: number
}
declare class grimstroke_dark_artistry extends Ability implements INuke {
	/**
	 * The next few ticks of a Stroke of Fate estimated from its observed motion. No flight is
	 * returned until two distinct positions have arrived.
	 */
	public ReadStrokeFlight(particle: NetworkedParticle): Nullable<IStrokeFlight>
	public get EndRadius(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
