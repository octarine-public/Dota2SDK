// AUTO-GENERATED - do not edit.
/**
 * Splinter Blast: a ball flies at a unit and splinters there; a splinter flies on to each other enemy
 * within `split_radius`, for `damage`, and with a talent a stun of `stun_duration`.
 */
declare class winter_wyvern_splinter_blast extends Ability implements INuke {
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/** The ball splinters once, onto the units within `split_radius` of the one it is cast at. */
	public get JumpCount(): number
	public get JumpRadius(): number
	/** None: the units round the one it is cast at take a splinter, each its own flight later. */
	public get SplashRadius(): number
	/**
	 * A splinter's `damage` at a unit a splinter flies at, or that one will (`IDamageContext.Hop`).
	 * None at the unit it is cast at - `GetDamage`'s target: the ball splinters there and the
	 * splinters hit the units around it, not that one (`AbilityDamage` is a splinter's).
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** With the talent a splinter stuns the unit it hits. */
	public get HitUnitState(): bigint
	/** A splinter flies at `secondary_projectile_speed`. */
	public JumpFlight(distance: number): number
	/** The units round the one it is cast at take its splinters. */
	public get Beside(): IThreatAbility
	/** The splinter at `victim` out of a ball still on its way to a unit near it. */
	public OnwardBlows(threat: Threat, victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/** The stun is a splinter's, never the ball's: only on a unit one flies at. */
	public StatesOnAt(target: Unit, time: number): bigint
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
