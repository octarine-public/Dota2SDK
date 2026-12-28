// AUTO-GENERATED - do not edit.
/**
 * Earthshock: Ursa hops `hop_distance` forward over `hop_duration` and slams around where he
 * lands, damaging and slowing enemies (`modifier_ursa_earthshock`) within `shock_radius` - a
 * debuff as well as a nuke. Rooted or tethered, he slams in place with no hop.
 */
declare class ursa_earthshock extends Ability implements INuke, IDebuff {
	public readonly DebuffModifierName = "modifier_ursa_earthshock"
	public IsNuke(): this is INuke
	public IsDebuff(): this is IDebuff
	/** When Ursa can hop, the slam lands ahead of his facing: see `EarthshockStrategy`. */
	public get PredictionStrategy(): Nullable<IPredictionStrategy>
	public get UsesRotation(): boolean
	/** The hop lands `hop_distance` ahead along his facing; in place while rooted or tethered. */
	public get LandsAhead(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	/**
	 * When Ursa hops, the slam strikes once as a circle `LandsAhead` ahead of his facing
	 * (`CastDirection`) and `AOERadius` wide as he lands; in place when rooted or tethered.
	 */
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	/** He hops the way he faces: `LandsAhead` of him. */
	public get MovesAlongFacing(): boolean
	/** The hop a slam landing at `landsAt` gives `target`, Ursa, the way he faces (`MotionAlong`). */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
	/** The hop facing the way `way`: over `hop_duration`, the slam as it ends; none in place. */
	public MotionAlong(target: Unit, _from: Vector3, way: Vector3, landsAt: number): Nullable<Motion>
}
