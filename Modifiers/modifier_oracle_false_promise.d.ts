// AUTO-GENERATED - do not edit.
/**
 * False Promise: the damage its bearer takes, after its resistances, and the heals, grown by
 * `heal_amp_pct` percent and its regeneration among them, are held back; what one is more than the
 * other comes on the bearer at once as the promise ends, whoever it was cast by. The game tells
 * the size of no blow, heal or health cost held, so each is reckoned as it comes and set right by
 * the indicator over the bearer, which tells every 0.1 s how much more the heals are, or that the
 * damage is, or that it kills.
 */
declare class modifier_oracle_false_promise extends Modifier implements IBuff {
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
	/** Game time the promise ends: as the buff beside it runs out, now once that is gone. */
	public get EndsAt(): number
	/**
	 * Damage held back so far beyond the heals held; below 0 while the heals are more. Exact while
	 * they are more by less than half the bearer's maximum health, else reckoned.
	 */
	public get NetHeld(): number
	/** Whether `NetHeld` is what the game shows rather than reckoned. */
	public get IsExact(): boolean
	/** Damage held back so far beyond the heals held, none while the heals are more. */
	public get DamageHeld(): number
	/**
	 * Whether the game itself shows that the damage held is more than the bearer's health outlives.
	 * It weighs the health the promise began with: on a bearer with more since, by Sunder that sets
	 * it at once, the sign alone does not tell a kill, and `NetHeld` has to reach that health too.
	 */
	public get ShowsKill(): boolean
	/**
	 * Health the bearer is left with as the promise ends, if nothing new is done to it: with what is
	 * held, and what its regeneration, the heals over time and the damage over time on it add by
	 * then. 0 or below, by as much as it lacks, for one that dies.
	 * @example
	 * const dies = promise.HealthAfter <= 0
	 */
	public get HealthAfter(): number
	/** Counted to `EndsAt`: the promise itself has no duration. */
	public RemainingAt(time: number): number
	public PostDataUpdate(): void
	/** Reckons a blow on the bearer the game told of without its size. */
	public Struck(source: number, inflictor: number): void
	/** Holds the health the bearer paid for the attack it has just let go of. */
	public Attacked(): void
	/** Holds the health the bearer paid for `ability`, once as its cooldown shows it went off. */
	public Cast(ability: Ability): void
	/**
	 * Holds what `ability`, that has just gone off, heals the bearer at once: for one cast at no
	 * unit, by its reach. One cast at a unit or sent out as projectiles tells whom it heals by those
	 * (`HealedBy`).
	 */
	public Went(ability: Ability): void
	/** Holds what `ability` heals the bearer at once, that a cast of it has reached: once a cast. */
	public HealedBy(ability: Ability): void
	/** Holds what `item`, gone just now, heals the bearer when it was the bearer's to eat. */
	public Eats(item: Ability): void
	/** Holds the health the bearer gets for `damage` its ally of index `dealer`, or itself, dealt the unit of index `victim`. */
	public Dealt(dealer: number, victim: number, inflictor: number, damage: number): void
	/**
	 * Takes what the indicator shows: `sign`, the size of its first point, over `SignHurt` with more
	 * damage held than heals; `ring`, that of its second, with more heals.
	 */
	public Shows(sign: number, ring: number): void
	/** What is held back, all at once as the promise ends, past every resistance and shield. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public PreventsDeath(_damageType: DAMAGE_TYPES): boolean
	/** Whether a promise stands on the unit of index `victim`, which `Struck` tells of. */
	public static On(victim: number): Nullable<modifier_oracle_false_promise>
	/** Runs `call` with every promise standing. */
	public static Each(call: (promise: modifier_oracle_false_promise) => void): void
}
