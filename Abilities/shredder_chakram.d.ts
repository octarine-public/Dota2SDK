// AUTO-GENERATED - do not edit.
declare class shredder_chakram extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The blade's spin where it stops: `damage_per_second` a second over each `damage_interval`,
	 * the first 0.73 s after it cuts a unit it flies at (not in the data), while Timbersaw's mana pays
	 * `mana_per_second` for it (`ChakramOverTime`); none after a unit walks out of `radius`, nor for
	 * one the saw in flight only passes. Its pass back is not counted: when it is called back is not
	 * known; once it is, `SawReturn` tells of it.
	 */
	public DamageOverTime(out: DamageTicks, level: number, target?: Unit): boolean
	/** The saw cuts whom it passes, the units where it stops as its edge gets to them. */
	public CarriesLanding(_speed: number): boolean
	/** Till the saw's edge gets to the unit: it harms before it is where it stops. */
	public FlightTo(distance: number, hull: number): number
	/** The spin as `DamageOverTime` has it, for as long as `mana` pays for it. */
	public ChakramOverTime(out: DamageTicks, level: number, mana: number): boolean
	/**
	 * The saw spins until Timbersaw calls it back (Return Chakram) or his mana runs out: how long
	 * is his to choose, the spin's `Duration` only the longest his mana pays for, none of it the
	 * cast's own.
	 */
	public get KeepsField(): boolean
	/** Mana a second its spin takes: the data's `mana_per_second`. */
	public get FieldUpkeep(): number
	/**
	 * The saw flies to the point it was cast at and spins there, harming around it: a circle, not
	 * a line.
	 */
	public get SkillShotType(): ESkillShotType
	/**
	 * The thinker of the saw of this cast spinning where it came down, or none while it flies out
	 * or back, or lies nowhere. Return Chakram shows from the cast on, the thinker only once the
	 * saw is there.
	 * @example
	 * const saw = chakram.Spinning
	 * const away = saw === undefined || saw.Distance2D(enemy) > chakram.AOERadius
	 */
	public get Spinning(): Nullable<Unit>
	/**
	 * Game time the saw of this cast began to spin where it came down: it ticks each
	 * `damage_interval` from then, whenever a unit walks into it. `undefined` while none is seen.
	 */
	public get SpinsSince(): Nullable<number>
	public GetBaseCastPointForLevel(level: number): number
}
