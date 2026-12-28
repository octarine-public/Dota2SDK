// AUTO-GENERATED - do not edit.
/**
 * A shape as a function of time, in seconds from now: what an ability covers at each moment
 * between the effect starting and ending. Coverage and collisions integrate `ShapeAt` over the
 * window instead of special-casing hooks, waves and arcs.
 */
interface IShapeTimeline {
	/** Seconds from now the effect starts to cover anything. */
	readonly Start: number
	/** Seconds from now the effect stops; `Infinity` for one that lingers. */
	readonly End: number
	/** Whether the effect harms each unit once as it sweeps past, so a unit it has hurt is out of its way. */
	readonly Passes: boolean
	/**
	 * Everything the effect covers over its whole life: the full path of a projectile, the ground
	 * of every strike of one that comes down again and again.
	 */
	readonly Whole: Nullable<IShape2D>
	/** The area covered at `time` seconds from now; `undefined` outside the window. */
	ShapeAt(time: number): Nullable<IShape2D>
	/**
	 * The area that harms at `time` seconds from now: a projectile's head rather than the
	 * stretch it left behind; `undefined` outside the window.
	 */
	ActiveAt(time: number): Nullable<IShape2D>
	/**
	 * Seconds from now the effect first reaches a unit of hull `hull` standing at `position`:
	 * when a projectile's head gets there, or when a shape that appears whole appears;
	 * `Infinity` when it never does. Of a shape that strikes again and again
	 * (`PulseShapeTimeline`), its first strike no sooner than `since`.
	 */
	ReachTime(position: Vector3, hull: number, since?: number): number
}
/** A shape that appears whole at `Start` and stays until `End`: a circle, an area around the caster, a cone that lands at once. */
declare class StaticShapeTimeline implements IShapeTimeline {
	/** The area covered, the same from `Start` to `End`. */
	public readonly Shape: IShape2D
	public readonly Start: number
	public readonly End: number
	public readonly Passes = false
	/** `Shape` covered from `Start` to `End`; `End` is `Infinity` unless given. */
	constructor(
	/** The area covered, the same from `Start` to `End`. */
	Shape: IShape2D, Start: number, End?: number)
	public get Whole(): Nullable<IShape2D>
	public ShapeAt(time: number): Nullable<IShape2D>
	public ActiveAt(time: number): Nullable<IShape2D>
	public ReachTime(position: Vector3, hull: number): number
}
/**
 * A capsule whose front runs along `Path` at `Speed`, setting out at `Start`: a hook, an arrow, a
 * wave. `ShapeAt` returns the stretch already travelled, so a target is covered once the front
 * has passed it, and `ActiveAt` the head alone: the front, or the stretch `HeadLength` long
 * behind it. Without a `Speed` the whole path lands at `Start`: a fissure, an earth splitter.
 * `Passes` is false for a head that keeps harming whatever is under it as it rolls, a meteor.
 */
declare class TravellingShapeTimeline implements IShapeTimeline {
	/** The capsule the front runs along from its `Start` to its `End`, `Radius` either side. */
	public readonly Path: Capsule2D
	public readonly Start: number
	/** Units per second the front runs at; zero or less for a path landing whole at `Start`. */
	public readonly Speed: number
	public readonly Passes: boolean
	/**
	 * Whether the front is as wide as the path and hits as it passes, a wave: the head is then
	 * the line across the path at the front, one tick of travel thick, and the swept stretch
	 * has no round ends, so nothing behind where the wave started counts as covered.
	 */
	public readonly Flat: boolean
	/**
	 * How far behind the front the head still harms, as a hook whose whole head strikes; zero
	 * for a head that is the front alone. The head runs on past the end of the path until
	 * its back gets there.
	 */
	public readonly HeadLength: number
	/** A front along `Path` from `Start` at `Speed`; `Passes` is on, `Flat` off by default. */
	constructor(
	/** The capsule the front runs along from its `Start` to its `End`, `Radius` either side. */
	Path: Capsule2D, Start: number, 
	/** Units per second the front runs at; zero or less for a path landing whole at `Start`. */
	Speed: number, Passes?: boolean, 
	/**
	 * Whether the front is as wide as the path and hits as it passes, a wave: the head is then
	 * the line across the path at the front, one tick of travel thick, and the swept stretch
	 * has no round ends, so nothing behind where the wave started counts as covered.
	 */
	Flat?: boolean, 
	/**
	 * How far behind the front the head still harms, as a hook whose whole head strikes; zero
	 * for a head that is the front alone. The head runs on past the end of the path until
	 * its back gets there.
	 */
	HeadLength?: number)
	public get End(): number
	public get Whole(): Nullable<IShape2D>
	public ShapeAt(time: number): Nullable<IShape2D>
	public ActiveAt(time: number): Nullable<IShape2D>
	public ReachTime(position: Vector3, hull: number): number
}
/**
 * A path given as points in time: the shape sweeps from point to point, covering what it has
 * passed and harming at its head. A flight whose curve no formula describes is predicted into
 * such a path and answered from it.
 */
declare class SampledShapeTimeline implements IShapeTimeline {
	/** Where the shape's centre is at each of `Times`, in order of flight. */
	public readonly Points: readonly Vector2[]
	/** When the centre is at each of `Points`, ascending: the first `Start`, the last `End`. */
	public readonly Times: readonly number[]
	/** How far the shape reaches round its centre, in units. */
	public readonly Radius: number
	/** How far it reaches at each of `Points`, for one that widens on its way: `Radius` all along unless given. */
	public readonly Radii?: readonly number[] | undefined
	public readonly Passes = true
	public readonly Start: number
	public readonly End: number
	/** A shape of `Radius` round a centre at `Points[i]` at the time `Times[i]`. */
	constructor(
	/** Where the shape's centre is at each of `Times`, in order of flight. */
	Points: readonly Vector2[], 
	/** When the centre is at each of `Points`, ascending: the first `Start`, the last `End`. */
	Times: readonly number[], 
	/** How far the shape reaches round its centre, in units. */
	Radius: number, 
	/** How far it reaches at each of `Points`, for one that widens on its way: `Radius` all along unless given. */
	Radii?: readonly number[] | undefined)
	public get Whole(): Nullable<IShape2D>
	public ShapeAt(time: number): Nullable<IShape2D>
	public ActiveAt(time: number): Nullable<IShape2D>
	public ReachTime(position: Vector3, hull: number): number
}
/**
 * A trapezoid whose far edge runs from `Start` along its axis at `Speed`: a breath or a wave
 * that widens as it goes. `ShapeAt` returns the stretch it has covered, so a target counts as
 * hit once the front has passed it; `ActiveAt` returns the front alone, one tick of travel
 * thick. `Passes` is false for fronts that keep coming, a fan of projectiles streamed through a
 * channel (`Ability.ChannelStreams`).
 */
declare class SpreadingShapeTimeline implements IShapeTimeline {
	/**
	 * The whole area the front sweeps: `StartRadius` to either side at its `Start`, `EndRadius`
	 * at its `End`.
	 */
	public readonly Path: Trapezoid2D
	public readonly Start: number
	/** Units per second the far edge runs at along the trapezoid's axis. */
	public readonly Speed: number
	public readonly Passes: boolean
	/**
	 * Units along the axis the far edge is ahead at `Start`: the radius each projectile of a
	 * spread strikes ahead of itself with; zero for a front that is the edge itself.
	 */
	public readonly Lead: number
	/** A far edge running along `Path` from `Start` at `Speed`, widening as the trapezoid does; `Passes` is on by default. */
	constructor(
	/**
	 * The whole area the front sweeps: `StartRadius` to either side at its `Start`, `EndRadius`
	 * at its `End`.
	 */
	Path: Trapezoid2D, Start: number, 
	/** Units per second the far edge runs at along the trapezoid's axis. */
	Speed: number, Passes?: boolean, 
	/**
	 * Units along the axis the far edge is ahead at `Start`: the radius each projectile of a
	 * spread strikes ahead of itself with; zero for a front that is the edge itself.
	 */
	Lead?: number)
	public get End(): number
	public get Whole(): Nullable<IShape2D>
	public ShapeAt(time: number): Nullable<IShape2D>
	public ActiveAt(time: number): Nullable<IShape2D>
	public ReachTime(position: Vector3, hull: number): number
}
/**
 * A circle that spreads out of `Center` from `Start` at `Speed` to `Radius`: a wave round its
 * caster - Ravage's spikes, Poison Nova, Shiva's blast. Its edge sets out `Lead` units out and
 * takes a unit as it gets to the unit's hull, once (`Passes`). `ShapeAt` returns the disc it has
 * covered, `ActiveAt` the whole initial disc `[0, Lead]` at `Start` and after that its edge alone,
 * one tick of travel thick, so a unit it has passed is out of its way; `TakesAt` where it takes one
 * its edge went by and could not take.
 */
interface WaveShapeTimeline extends IShapeTimeline {
	/** Where the wave spreads out of: its caster's spot as it went off. */
	readonly Center: Vector2
	/** How far out the edge stops. */
	readonly Radius: number
	readonly Start: number
	/** Units per second the edge runs at. */
	readonly Speed: number
	/** How far out the edge is as the wave sets out. */
	readonly Lead: number
	/** How far behind its edge it still takes a unit it has not taken (`TakesAt`). */
	readonly Depth: number
	readonly Passes: true
	get End(): number
	get Whole(): Nullable<IShape2D>
	ShapeAt(time: number): Nullable<IShape2D>
	ActiveAt(time: number): Nullable<IShape2D>
	/**
	 * The area that takes, at `time`, a unit the wave has not taken yet: one invulnerable as its edge
	 * went by. `Depth` behind the edge and up to it; `undefined` outside the window.
	 */
	TakesAt(time: number): Nullable<IShape2D>
	ReachTime(position: Vector3, hull: number): number
}
/** The discs of every strike of a pulse together (`PulseShapeTimeline`). */
interface Strikes2D extends IShape2D {
	Contains(point: Vector2): boolean
	SignedDistance(point: Vector2): number
}
/**
 * A disc that strikes `Count` times, every `Interval` from `Start`: round `Center` and `Radius`
 * wide at its first strike, `Shift` farther along and `Step` wider at each after. The Gaoler's
 * Shock widens where it stands; the undead seal's Flop comes down farther along its way at each
 * hop. A unit a strike reaches is struck again by each after it that reaches it (`Passes` is off).
 * `ShapeAt` gives the disc of the strike due next, `ActiveAt` a strike's disc within half a tick
 * of it.
 */
interface PulseShapeTimeline extends IShapeTimeline {
	/** Where the first strike is centred. */
	readonly Center: Vector2
	/** How far out the first strike reaches. */
	readonly Radius: number
	/** How much farther out each strike reaches than the one before it. */
	readonly Step: number
	readonly Start: number
	/** Seconds between two strikes. */
	readonly Interval: number
	/** How many strikes there are. */
	readonly Count: number
	/** How far the centre of each strike lies from the one before it; none by default. */
	readonly Shift: Vector2
	readonly Passes: false
	readonly Whole: Strikes2D
	get End(): number
	ShapeAt(time: number): Nullable<IShape2D>
	ActiveAt(time: number): Nullable<IShape2D>
	ReachTime(position: Vector3, hull: number, since?: number): number
}
