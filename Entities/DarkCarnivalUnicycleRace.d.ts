// AUTO-GENERATED - do not edit.
/**
 * The unicycle race sideshow of a Dark Carnival match. A mounted hero's unicycle runs on by
 * itself up to {@link MaxSpeed}; a move order only steers it, at {@link TurnRateAt}: by the game's
 * code half way from `turn_rate_min` to `turn_rate_max` standing, `turn_rate_max` at full speed and
 * half that under the speed boost (a lobby race measured 110, 120 and 130 degrees a second at 0,
 * 250 and 400 up). The boost lifts the speed to {@link BoostedSpeed}, the brake takes
 * {@link BrakeDeceleration} off. A wall stops it dead. The laps run along {@link Track}.
 */
declare class DarkCarnivalUnicycleRace extends DarkCarnivalEventRound {
	/** Each player's race score, by player ID. */
	public readonly RaceScores: number[]
	/** The gold each player earned, by player ID. */
	public readonly GoldEarned: number[]
	/**
	 * The race line, one lap in driving order: the `path_corner` loop of the track's map, read from
	 * its entities where the game placed that map this match. Empty until the client has loaded the
	 * track's map.
	 * @example
	 * const next = race.Track.find(corner => corner.Distance2D(hero) < 500)
	 */
	public get Track(): readonly Vector3[]
	/** The speed a unicycle runs up to. */
	public get MaxSpeed(): number
	/**
	 * The speed a unicycle runs at while its rider's speed boost (`unicycle_race_speed_boost`)
	 * lasts.
	 */
	public get BoostedSpeed(): number
	/** How fast a unicycle speeds up, per second. */
	public get Acceleration(): number
	/** How fast a unicycle speeds up, per second, while its rider's speed boost lasts. */
	public get BoostedAcceleration(): number
	/** How fast the brake (`unicycle_race_slow_down`) slows a unicycle, per second. */
	public get BrakeDeceleration(): number
	/** The fastest a unicycle turns toward its move order, in degrees per second. */
	public get TurnRate(): number
	/**
	 * How fast a unicycle going `speed` turns toward its move order, in degrees per second, with
	 * its rider's speed boost on or off.
	 * @example
	 * const radius = speed / Math.degreesToRadian(race.TurnRateAt(speed, false))
	 */
	public TurnRateAt(speed: number, boosted: boolean): number
	/** How near a drop a rider picks it up. */
	public get PickupRadius(): number
	/**
	 * How near a banana lying on the track (`DarkCarnivalSDK.UnicycleRaceBananas`) a rider slips
	 * on it.
	 */
	public get BananaRadius(): number
	/**
	 * How near a tossed banana (`DarkCarnivalSDK.UnicycleRaceTossedBananas`) a rider slips on it.
	 */
	public get TossedBananaRadius(): number
}
