// AUTO-GENERATED - do not edit.
declare class ringmaster_tame_the_beasts extends Ability implements INuke {
	/** The point the server sends as the whip's start location; invalid until it sends one. */
	public readonly StartLocation: Vector3
	/**
	 * Share of its channel, 0 to 1, the one under way, else the last one let go, has gone through;
	 * 1 before any.
	 */
	public get Charged(): number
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
	public GetBaseMinAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
