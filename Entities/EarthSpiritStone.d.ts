// AUTO-GENERATED - do not edit.
/**
 * Earth Spirit's Stone Remnant (`CDOTA_Unit_Earth_Spirit_Stone`). Adds every remnant on the map
 * ({@link Remnants}), the nearest to a point ({@link NearestTo}) and whether one is kicked or
 * pulled ({@link IsFlying}).
 */
declare class EarthSpiritStone extends Unit {
	/** Every Stone Remnant on the map, whoever called it: what Boulder Smash kicks and Geomagnetic Grip pulls. */
	public static get Remnants(): readonly EarthSpiritStone[]
	/**
	 * Whether Geomagnetic Grip pulls the remnant now, the grip's modifier on it while it moves: it
	 * comes the way to where Earth Spirit stood as the grip went.
	 */
	public get IsPulled(): boolean
	/**
	 * Whether the remnant flies now, kicked by Boulder Smash or pulled by Geomagnetic Grip,
	 * either's modifier on it while it moves: where it stands is not where a spell cast at it now
	 * finds it.
	 */
	public get IsFlying(): boolean
	/**
	 * The living remnant nearest `position` within `radius` of it, or none.
	 * @example
	 * const kicked = EarthSpiritStone.NearestTo(hero.Position, smash.RemnantSearchRadius)
	 */
	public static NearestTo(position: Vector3, radius: number): Nullable<EarthSpiritStone>
}
