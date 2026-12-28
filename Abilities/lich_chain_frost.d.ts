// AUTO-GENERATED - do not edit.
declare class lich_chain_frost extends Ability implements INuke {
	/** The orb of this ability thrown last, or its last jump; it may have landed. */
	public Orb: Nullable<TrackingProjectile>
	/** Jumps behind `Orb`: 0 for one still on its way from Lich. */
	public OrbJumps: number
	/** The game sends its projectile past any dodge. */
	public get Disjointable(): boolean
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/**
	 * `damage`, and while an orb is on its way `bonus_jump_damage` for each jump behind it: one more
	 * for a unit it does not fly at, which only its next jump may take.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** How far the orb jumps from the unit it struck. */
	public get JumpRadius(): number
	public JumpFlight(distance: number): number
	/** The orb's next jump may be at `victim`: a blow of the highest roll alone, while it has one left. */
	public OnwardBlows(threat: Threat, victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/** Notes that `orb` landed; an orb noted before does not count. */
	public Landed(orb: TrackingProjectile): void
	/** Notes `orb`, just thrown: from Lich at its first speed, or a jump, which flies slower. */
	public Thrown(orb: TrackingProjectile): void
	/** How fast the orb flies on from one unit to the next: slower than to the first (`Speed`). */
	public get BounceSpeed(): number
	/**
	 * The orb's flight to the unit it is cast at (`initial_projectile_speed`): the bounces after it
	 * fly slower (`BounceSpeed`).
	 */
	public GetBaseSpeedForLevel(level: number): number
}
