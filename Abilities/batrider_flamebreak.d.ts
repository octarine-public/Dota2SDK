// AUTO-GENERATED - do not edit.
/**
 * Flamebreak: a cocktail thrown at a point bursts there, knocks back every enemy within
 * `explosion_radius` and burns them. The throw is `knockback_distance` whatever the way from the
 * burst, straight away from it or toward Batrider for a unit right under it, evenly over
 * `knockback_duration` (`MotionOn`). It stuns no one: the burst lays only the burn and the
 * knockback, `stun_duration` is read nowhere, and a unit thrown carries no state meanwhile.
 */
declare class batrider_flamebreak extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** How far the burst throws a unit it takes. */
	public get KnockbackDistance(): number
	/** Seconds the throw lasts. */
	public get KnockbackDuration(): number
	/**
	 * The throw a cocktail Batrider at `from` bursts at `toward` at the game time `landsAt` gives
	 * `target`: `KnockbackDistance` over `KnockbackDuration` from where it will be then, straight
	 * away from the burst, or toward Batrider for a unit right under it. None for a unit his
	 * Flaming Lasso tows: the tow holds it in place.
	 * @example
	 * const push = flamebreak.MotionOn(enemy, hero.Position, burst, landsAt)
	 * const pulledTo = push?.EndPosition
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * The cocktail flies the whole way to the point it was cast at and bursts there: a circle, not
	 * a line.
	 */
	public get SkillShotType(): ESkillShotType
	/**
	 * The cocktail leaves from `attach_attack2`, about 34 ahead of Batrider, not from his hit
	 * location 48 behind him.
	 */
	public get ProjectileAttachment(): string
	public GetBaseDamageForLevel(level: number): number
	/** Each tick of the burn takes Sticky Napalm's damage on the target too, as the impact does. */
	public TickBonus(target: Unit): number
	/**
	 * The burn after the impact: `damage_per_second` each second of `damage_duration`, the first a
	 * second after it lands, the last as it ends. The second between ticks is the server's own, not
	 * in the data, which gives the damage a second.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetRawDamage(target: Unit): number
}
