// AUTO-GENERATED - do not edit.
/**
 * Dream Coil on a unit it caught: going farther than `coil_break_radius` from the coil's middle
 * breaks it, for `coil_break_damage` and a stun of `coil_stun_duration`. With the Scepter Puck
 * attacks the unit out of the coil's middle at `attack_rate_pct` percent of her attack rate.
 */
declare class modifier_puck_coiled extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	/**
	 * The coil's break as its bearer walks out of it, with the stun it brings, and Puck's attacks
	 * out of the coil still to be launched.
	 */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
	/** The middle of the coil of `puck` that holds or held `bearer`: the nearest; none out of sight. */
	public static CentreOf(bearer: Unit, puck: Unit): Nullable<Vector3>
	/**
	 * Adds to `out` Puck's attacks at `bearer` out of the coil's `centre` that `modifier` sends at
	 * `share` of her attack rate, in step from when it came, landing by `until`.
	 */
	public static Attacks(modifier: Modifier, bearer: Unit, centre: Vector3, share: number, until: number, out: IncomingDamageEntry[]): void
}
