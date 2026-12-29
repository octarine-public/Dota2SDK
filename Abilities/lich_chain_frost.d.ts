// AUTO-GENERATED - do not edit.
/**
 * Chain Frost: an orb that strikes a unit, rests on it for `JumpDelay` and flies on to any other
 * enemy hero or creep within `jump_range` - the one it came from too, so that it goes to and fro
 * between two units, and by an Ice Spire where there is no second one. With nobody in range it waits
 * on the unit (`modifier_lich_chainfrost_frostbound`) for one to come, `frostbound_duration` at
 * the most.
 */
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
	 * `damage`, and until the orb is gone `bonus_jump_damage` for each jump behind it: one more for
	 * a unit it does not fly at, which only its next jump may take.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** How far the orb jumps from the unit it struck. */
	public get JumpRadius(): number
	public get JumpDelay(): number
	/** Whether `Orb` flies, or rests on the unit it struck and may still jump on. */
	public get OrbGoesOn(): boolean
	/**
	 * The orb's next blow at `victim`, off the unit it flies at or rests on, or back by the unit
	 * nearest to `victim` once it has struck him; and those after it, while the two have nobody
	 * else in range for the orb to go to. Blows of the highest roll alone: which unit in range it
	 * takes is the game's choice.
	 */
	public JumpBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/** Notes that `orb` struck its unit, or ended; an orb noted before does not count. */
	public Landed(orb: Nullable<TrackingProjectile>): void
	/** Notes `orb`, just thrown: from Lich at its first speed, or a jump, which flies slower. */
	public Thrown(orb: TrackingProjectile): void
	/** Notes that the orb waits on the unit it struck, nobody being in its range (`true`), or sets off from it. */
	public Rests(waits: boolean): void
	/** Notes that the wait of the orb ran out: it goes nowhere from there. */
	public Faded(): void
	/** How fast the orb flies on from one unit to the next: slower than to the first (`Speed`). */
	public get BounceSpeed(): number
	/**
	 * The orb's flight to the unit it is cast at (`initial_projectile_speed`): the bounces after it
	 * fly slower (`BounceSpeed`).
	 */
	public GetBaseSpeedForLevel(level: number): number
}
