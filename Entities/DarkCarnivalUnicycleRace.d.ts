// AUTO-GENERATED - do not edit.
/**
 * The unicycle race sideshow of a Dark Carnival match. A mounted hero's unicycle runs on by
 * itself, speeding up by {@link Acceleration} to {@link MaxSpeed}; a move order only steers it
 * toward the point, at up to {@link TurnRate} degrees a second. A wall stops it dead. The laps run
 * along {@link Track}.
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
	/** The fastest a unicycle turns toward its move order, in degrees per second. */
	public get TurnRate(): number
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
