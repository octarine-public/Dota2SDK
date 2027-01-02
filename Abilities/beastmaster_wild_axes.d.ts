// AUTO-GENERATED - do not edit.
/**
 * Wild Axes: two axes fly apart to the point cast at, where they cross, and back to Beastmaster on
 * each other's way (`AxeFlight`), each striking a unit once. Each axe in flight reaches
 * `PredictionSDK.Threats` as a threat of its own.
 */
declare class beastmaster_wild_axes extends Ability implements INuke {
	public get Speed(): number
	/**
	 * Whether its cooldown is over, and no throw of its own is out: with the talent that takes its
	 * whole cooldown off, the server turns a cast down as on cooldown till both axes are back
	 * (`IsInIndefiniteCooldown`), `Cooldown` at 0 all the while.
	 */
	public get IsCooldownReady(): boolean
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * Both axes cross the point cast at: a unit there takes `axe_damage` from each, each axe laying
	 * a stack of `damage_amp` percent before it strikes - on top of the stacks the target has,
	 * which the damage pipeline weighs (`modifier_beastmaster_axe_stack_counter`).
	 */
	public GetRawDamage(target: Unit): number
	/**
	 * What the `nth` axe from now to strike `target` deals it before reductions, over the stacks of
	 * `damage_amp` it has already (`GetRawDamage`).
	 */
	public AxeDamage(target: Unit, nth?: number): number
	/**
	 * The way of one axe of a throw from `from` to `to` and back to where Beastmaster stands now:
	 * out along a curve bent `spread` to `side`, 1 for left and -1 for right, `spread` ahead of him,
	 * and home along the other axe's; `undefined` with no way to go.
	 */
	public AxeFlight(from: Vector3, to: Vector3, side: number): Nullable<IShapeTimeline>
	/** Seconds an axe thrown `distance` far flies out, and as many back. */
	public ThrowTime(distance: number): number
}
