// AUTO-GENERATED - do not edit.
/** The hero cannonball sideshow of a Dark Carnival match: heroes fired from cannons at targets. */
declare class DarkCarnivalHeroCannonball extends DarkCarnivalEventRound {
	/** Where each player is in the game, by player ID, as the game numbers it. */
	public readonly PlayerStates: number[]
	/** Each player's points, by player ID. */
	public readonly Points: number[]
	/** The plain targets each player hit, by player ID. */
	public readonly NormalTargetsHit: number[]
	/** The golden targets each player hit, by player ID. */
	public readonly GoldenTargetsHit: number[]
	/** The red targets each player hit, by player ID. */
	public readonly RedTargetsHit: number[]
	/** How fast a hero leaves its cannon. */
	public get LaunchSpeed(): number
	/** How far above its cannon a hero starts the flight. */
	public get LaunchHeight(): number
	/** How fast a flying hero falls, in units per second squared. */
	public get Gravity(): number
	/**
	 * The flattest pitch a cannon fires at, in degrees. A cannon fired at a point takes the
	 * steepest pitch between this and `MaxAimPitch` that lands the hero there; nearer or farther
	 * than any of them reaches, the hero lands as near or as far as one does on that line.
	 */
	public get MinAimPitch(): number
	/** The steepest pitch a cannon fires at, in degrees (`MinAimPitch`). */
	public get MaxAimPitch(): number
	/**
	 * The world height a fired hero lands at: its flight ends there, under the arena floor the
	 * targets ride over, and `ExplosionRadius` reaches up to them from it.
	 */
	public get LandingHeight(): number
	/** The radius around a landing hero in which every target is hit and gone. */
	public get ExplosionRadius(): number
	/** Seconds after landing until the hero can fire again from a cannon. */
	public get ReloadTime(): number
	/** The points a plain target gives. */
	public get NormalPoints(): number
	/** The points a golden target gives. */
	public get GoldenPoints(): number
	/** The points a red target gives, below zero. */
	public get RedPoints(): number
}
