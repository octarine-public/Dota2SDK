// AUTO-GENERATED - do not edit.
/**
 * Tame the Beasts: a whip channelled at a point cracks as the channel ends, hurting and frightening
 * the enemies there. With its talent Ringmaster is immune to debuffs while he channels it: a guard
 * of his own as long as the channel.
 */
declare class ringmaster_tame_the_beasts extends ChargedChannel implements INuke {
	/** The point the server sends as the whip's start location; invalid until it sends one. */
	public readonly StartLocation: Vector3
	/** The crack's radius, the whip channelled for `share` of its channel. */
	public RadiusAt(share: number): number
	/** The crack's damage, the whip channelled for `share` of its channel: up to `max_multiplier` times `damage_min`, growing as a power of it. */
	public DamageAt(share: number): number
	/** Seconds the crack frightens, the whip channelled for `share` of its channel. */
	public FearAt(share: number): number
	public get AOERadius(): number
	public IsNuke(): this is INuke
	/**
	 * The multiplier on `damage_min` the whip has charged to: 1 while it is not channelling, else 1
	 * plus (`max_multiplier` at `level` - 1) times the seconds channelled, the coming tick counted.
	 */
	public GetMultiplier(level?: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The crack's, the whip fully charged: `damage_min` times `max_multiplier`. */
	public GetBaseDamageForLevel(level: number): number
	/** The whip cracks `crack_duration` after the channel ends. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** The whip may be let go at any moment of the channel. */
	public get LetGoSooner(): number
	public GetBaseMinAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** The fear is its enemies', though the immunity is Ringmaster's own (`StatesOnCaster`). */
	public get HitUnitState(): bigint
	/** Whether his channel guards him, a talent's; read off the class, before any unit carries it, at its best. */
	public get StatesOnCaster(): boolean
	/** While he channels it he is immune to debuffs. */
	public get GuardUnitState(): bigint
	/** The immunity comes as the channel begins, ahead of the crack. */
	public get StateDelay(): number
	/** It lasts the channel. */
	public GuardDuration(_target: Unit): number
}
