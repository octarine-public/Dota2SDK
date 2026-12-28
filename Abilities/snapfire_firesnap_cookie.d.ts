// AUTO-GENERATED - do not edit.
declare class snapfire_firesnap_cookie extends Ability {
	public get ProjectileAttachment(): string
	/**
	 * Speed of the cookie flying from Snapfire to the unit she feeds, in units a second:
	 * `projectile_speed`.
	 */
	public get CookieSpeed(): number
	/** How far forward the unit fed hops, in units: `jump_horizontal_distance`. */
	public get JumpRange(): number
	/** How long the unit fed is in the air (`jump_duration`): the stun lands as it comes down. */
	public get JumpDuration(): number
	/** The unit fed hops `JumpRange` forward and the cookie bursts where it lands. */
	public get LandsAhead(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The ally fed takes none, only the enemies round where it lands. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** Fed to Snapfire herself it takes `self_cast_delay` instead. */
	public CastPointAt(target: Unit | Vector3): number
	public GetCastDelay(unit?: Unit | Vector3, movement?: boolean, directionalMovement?: boolean, currentTurnRate?: boolean): number
	public get AppliesUnitState(): bigint
	/** The unit it is cast at hops and lands stunning the enemies round it. */
	public get HitsAroundTarget(): boolean
	/** None where the cookie gets to the unit: the burst comes where its hop ends (`ThreatBurst`). */
	public get SplashRadius(): number
	/** Fed to herself, Snapfire hops the way she faces. */
	public get MovesAlongFacing(): boolean
	/** The unit fed, an ally or Snapfire herself, hops `JumpRange` the way it faces. */
	public get MovesTarget(): boolean
	/** The hop lasts `JumpDuration`. */
	public MovesTargetFor(_target: Unit): number
	/**
	 * The hop of `target` fed by a cast going off at `landsAt`: the cookie first flies to it from
	 * Snapfire at `CookieSpeed`, with no flight when she feeds herself, then the unit hops
	 * `JumpRange` the way it faces over `JumpDuration`.
	 */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
	/** The hop `MotionOn` gives `target` facing the way `way`: along it. */
	public MotionAlong(target: Unit, _from: Vector3, way: Vector3, landsAt: number): Nullable<Motion>
}
