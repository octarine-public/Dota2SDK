// AUTO-GENERATED - do not edit.
/**
 * Mystic Snake: a snake that jumps on from each unit it strikes, `snake_scale` percent of its first
 * damage more, and as much of its first speed, with every jump.
 */
declare class medusa_mystic_snake extends Ability implements INuke {
	/** The snake of this ability thrown last, or its last jump; it may have landed. */
	public Snake: Nullable<TrackingProjectile>
	/** The game sends its projectile past any dodge. */
	public get Disjointable(): boolean
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** How far it jumps from the unit it struck. */
	public get JumpRadius(): number
	public get JumpDelay(): number
	/** At the speed of the jump `Snake` makes next. */
	public JumpFlight(distance: number): number
	/** The snake's next jump may be at `victim`: a blow of the highest roll alone, while it has one left and does not fly home. */
	public OnwardBlows(threat: Threat, victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/** Notes `snake`, just thrown: from Medusa at its first speed, or a jump, which flies faster. */
	public Thrown(snake: TrackingProjectile): void
	/** `snake_scale` percent more for each jump behind it. */
	public JumpDamageShare(hop: number): number
	/** `snake_damage`, as much more for a snake flying at `target` as its jumps made it (`GrownBy`). */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * How many times its first damage a snake of this ability flying at `target` deals: its speed
	 * against the first, both growing alike; 1 with none flying at it.
	 * @example
	 * const third = snake.GrownBy(hero) >= snake.JumpDamageShare(2)
	 */
	public GrownBy(target: Unit): number
}
