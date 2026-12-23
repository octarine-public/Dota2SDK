// AUTO-GENERATED - do not edit.
/** The `PARTICLE_RENDER` styles by name. */
declare const enum PARTICLE_RENDER_NAME {
	NORMAL = "Normal",
	ROPE = "Rope"
}
/**
 * Which of two variants of their particle `DrawCircle` and `DrawBoundingArea` draw, picked by
 * `RenderStyle`.
 */
declare enum PARTICLE_RENDER {
	NORMAL = 0,
	ROPE = 1
}
/** How `ParticlesSDK.DrawCircle` draws its circle; every field may be left out. */
interface IDrawCircleOptions {
	/**
	 * How the particle is attached to its entity, `PATTACH_ABSORIGIN` by default. Changing it
	 * makes the particle anew.
	 */
	Attachment?: ParticleAttachment
	/**
	 * Which variant of the circle to draw, `NORMAL` by default. Changing it makes the particle
	 * anew.
	 */
	RenderStyle?: PARTICLE_RENDER
	/**
	 * Center of the circle, the entity it is drawn on by default. An entity stands for its position
	 * at the time of the call.
	 */
	Position?: Entity | Vector3
	/** Color of the circle, its alpha as the opacity; opaque aqua by default. */
	Color?: Color
	/** Fills the inside of the circle; off by default. */
	Fill?: boolean
}
/** How `ParticlesSDK.DrawLine` draws its line; every field may be left out. */
interface IDrawLineOptions {
	/**
	 * How the particle is attached to its entity, `PATTACH_ABSORIGIN_FOLLOW` by default. Changing
	 * it makes the particle anew.
	 */
	Attachment?: ParticleAttachment
	/**
	 * Where the line starts, the entity it is drawn on by default. An entity stands for its
	 * position at the time of the call.
	 */
	Position?: Entity | Vector3
	/** Color of the line, aqua by default. Its alpha is not used: `Alpha` sets the opacity. */
	Color?: Color
	/** Width of the line, 10 by default. */
	Width?: number
	/** Opacity of the line, 255 by default. */
	Alpha?: number
	/** Goes to the line particle beside `Alpha` and `Width`; 0 by default. */
	Mode2D?: number
}
/** How `ParticlesSDK.DrawBand` draws its band; every field may be left out. */
interface IDrawBandOptions {
	/** Color of the band, its alpha as the opacity; opaque aqua by default. */
	Color?: Color
	/** Half the width of the band at its start, in world units; 50 by default. */
	Width?: number
	/** Half the width of the band at its end; as at its start by default. */
	WidthEnd?: number
	/** Units above the ground the band lies at; 18 by default, the height a `DrawLine` lies at. */
	Height?: number
	/**
	 * Whether the band lightens the ground instead of being blended over it: each of the red, green
	 * and blue of what is behind it is raised to that of `Color` times its opacity, and left as
	 * it is where it is brighter already. Bands that lie over one another then look as one, with no
	 * seam where they meet (what a shape filled with several bands needs), at the price of showing
	 * little on ground brighter than the color. Off by default. Changing it makes the particle anew.
	 */
	Lighten?: boolean
}
/** How `ParticlesSDK.DrawPolyline` and `DrawGroundLine` draw their line; every field may be left out. */
interface IDrawPolylineOptions {
	/** Color of the line, its alpha as the opacity; opaque aqua by default. */
	Color?: Color
	/** Half the width of the line in world units; 1.5 by default, as the edge of `DrawCircle`. */
	Width?: number
	/** Units above the ground the line lies at; 18 by default, the height a `DrawLine` lies at. */
	Height?: number
}
/** Where `ParticlesSDK.DrawLineToTarget` puts the ends of its line; every field may be left out. */
interface IDrawLineTargetOptions {
	/** Not read: the line is always attached with `PATTACH_ABSORIGIN`. */
	Attachment?: ParticleAttachment
	/**
	 * Where the line starts, the position of the entity it is drawn on by default. An entity stands
	 * for its position at the time of the call.
	 */
	Start?: Entity | Vector3
	/**
	 * Where the line ends, the target's position by default. An entity stands for its position at
	 * the time of the call.
	 */
	End?: Entity | Vector3
	/** Not read: the line takes the `color` argument of `DrawLineToTarget`. */
	Color?: Color
	/** Opacity of the line, 1 by default. */
	Alpha?: number
}
/** How `ParticlesSDK.DrawBoundingArea` draws its area; every field may be left out. */
interface IDrawBoundingAreaOptions {
	/**
	 * Which variant of the area to draw, `NORMAL` by default. Changing it makes the particle
	 * anew.
	 */
	RenderStyle?: PARTICLE_RENDER
	/**
	 * Color of the area, aqua by default. Its alpha goes to the particle as the opacity, which is 0
	 * when `Color` is left out.
	 */
	Color?: Color
	/** Its width, 10 by default. */
	Width?: number
}
/** How `ParticlesSDK.DrawRectangle` draws its band; every field may be left out. */
interface IDrawRectangleOptions {
	/**
	 * How the particle is attached to its entity, `PATTACH_ABSORIGIN` by default. Changing it
	 * makes the particle anew.
	 */
	Attachment?: ParticleAttachment
	/** Where the band starts, the position of the entity it is drawn on by default. */
	Start?: Vector3
	/** Where the band ends; the map's origin, (0, 0, 0), when left out. */
	End?: Vector3
	/** Color of the band, aqua by default. Its alpha is not used. */
	Color?: Color
	/**
	 * Width of the band, at its start for `DrawCone`. Left out, the band is 50 wide at the start
	 * and 100 at the end.
	 */
	Width?: number
	/**
	 * Picks the `_source` variant of the particle; on unless `false`. Changing it makes the
	 * particle anew.
	 */
	WihtinSource?: boolean
	/**
	 * Picks the `_arrow` variant of the particle; on unless `false`. Changing it makes the particle
	 * anew.
	 */
	WihtinArrow?: boolean
	/** Size of the arrow, 1.2 times `Width` by default, or 60 without a `Width`. */
	ArrowSize?: number
	/** Opacity of the arrow, 255 by default. */
	ArrowAlpha?: number
}
/** How `ParticlesSDK.DrawCone` draws its band: the rectangle's options and a width at the end. */
interface IDrawConeOptions extends IDrawRectangleOptions {
	/** Width of the band at its end, 100 by default. */
	WidthEnd?: number
}
/** How `ParticlesSDK.DrawArrow2D` draws its arrow; every field may be left out. */
interface IDrawArrowOptions {
	/**
	 * How the particle is attached to its entity, `PATTACH_ABSORIGIN` by default. Changing it
	 * makes the particle anew.
	 */
	Attachment?: ParticleAttachment
	/** Where the arrow starts, the position of the entity it is drawn on by default. */
	Start?: Vector3
	/** Where the arrow ends; the map's origin, (0, 0, 0), when left out. */
	End?: Vector3
	/** Opacity of the arrow, 255 by default. */
	Alpha?: number
	/** Color of the arrow, aqua by default. Its alpha is not used: `Alpha` sets the opacity. */
	Color?: Color
	/** Width of the arrow, 100 by default. */
	Width?: number
}
/**
 * Draws particles for a script and keeps each under a key the script picks: drawing under a key
 * it already holds updates that particle, and only control points that changed reach the game.
 * When the match ends, it lets go of them all.
 * @example
 * const particles = new ParticlesSDK()
 * EventsSDK.on("PostDataUpdate", () => {
 * 	const hero = LocalPlayer?.Hero
 * 	if (hero === undefined || !hero.IsAlive) {
 * 		particles.DestroyByKey("attack-range")
 * 		return
 * 	}
 * 	particles.DrawCircle("attack-range", hero, hero.GetAttackRange(), { Color: Color.Red })
 * })
 */
declare class ParticlesSDK implements IParticleOwner {
	/** Every `ParticlesSDK` made so far; none ever leaves it. */
	public static readonly Instances: ParticlesSDK[]
	/**
	 * The particles this instance holds, by key. A particle leaves it when destroyed or when the
	 * game fails to make it, and all of them leave when the match ends.
	 */
	public readonly AllParticles: Map<any, Particle>
	/** How many points one `DrawPolyline` particle takes: a particle's control points past its look. */
	public static readonly PolylinePoints = 60
	/** A manager with no particles. It stays in `Instances` for good: make one and keep it. */
	constructor()
	/**
	 * The particle under `key`, made from `path` on `entity` with `points` when there is none or
	 * the one there has another path, entity or attachment, which is destroyed. Otherwise the one
	 * there, with `points` set on it. Throws when `path` or `entity` is `undefined`.
	 * @param points Control points as `[index, value]`: a number `n` arrives as `(n, 0, 0)`, a
	 * boolean as 1 or 0, a `Color` as its `r`, `g` and `b`, an entity as its position now.
	 */
	public AddOrUpdate(key: any, path: string, attachment: ParticleAttachment, entity: Entity, ...points: ControlPointParam[]): Particle
	/**
	 * A circle of radius `range` around `options.Position`, or `entity`, made on `entity` under
	 * `key` or updated in place. A `range` other than the last one restarts the particle.
	 */
	public DrawCircle(key: string | number, entity: Entity, range: number, options: IDrawCircleOptions): Particle
	/** @deprecated use key number or string */
	public DrawCircle(key: any, entity: Entity, range: number, options: IDrawCircleOptions): Particle
	/**
	 * The game's drag-selection ring around `position` in `color`, sized by `range`, made on
	 * `entity` under `key` or updated in place. A `range` other than the last one restarts it.
	 */
	public DrawSelectedRing(key: any, entity: Entity, range?: number, position?: Entity | Vector3, color?: Color): Particle
	/**
	 * A line from `options.Position`, or `entity`, to `endPosition`, made on `entity` under `key`
	 * or updated in place. An entity end stands for its position at the time of the call.
	 */
	public DrawLine(key: any, entity: Entity, endPosition: Entity | Vector3, options?: IDrawLineOptions): Particle
	/**
	 * A filled band on the ground from `start` to `end`, its sides straight from the one width to
	 * the other - a rectangle, a trapezoid or, with no width at an end, a triangle; it follows the
	 * ground along its length, lies level across its width and is hidden behind what stands in
	 * front of it. Made on `entity` under `key` or updated in place.
	 * @example
	 * particles.DrawBand("lane", hero, from, to, { Color: new Color(90, 200, 255, 60), Width: 120 })
	 */
	public DrawBand(key: any, entity: Entity, start: Vector3, end: Vector3, options?: IDrawBandOptions): Particle
	/**
	 * A straight line on the ground from `start` to `end`, looking as a `DrawPolyline` through the
	 * two does but moved in place: for a line whose ends change often. It follows the ground along
	 * its length and is hidden behind what stands in front of it. Made on `entity` under `key` or
	 * updated in place.
	 * @example
	 * particles.DrawGroundLine("aim", hero, hero.Position, target, { Color: Color.Yellow })
	 */
	public DrawGroundLine(key: any, entity: Entity, start: Vector3, end: Vector3, options?: IDrawPolylineOptions): Particle
	/**
	 * Straight segments through the first `count` of `points`, at most {@link PolylinePoints}, laid
	 * on the ground and hidden behind what stands in front of them; made on `entity` under `key`.
	 * The points are read when the particle is made: a call with other points makes it anew (the
	 * line it was stays drawn until the new one is), and one with the same points only sets its
	 * look.
	 * @example
	 * particles.DrawPolyline("path", hero, path, { Color: Color.Yellow })
	 */
	public DrawPolyline(key: any, entity: Entity, points: readonly Vector3[], options?: IDrawPolylineOptions, count?: number): Particle
	/**
	 * The game's range-finder line from `entity` to `endPosition`, made on `entity` under `key` or
	 * updated in place.
	 */
	public DrawRangeLine(key: any, entity: Entity, endPosition: Entity | Vector3): Particle
	/**
	 * A line from `entity` to `target` in `color`, made on `entity` under `key` or updated in
	 * place; `options.Start` and `options.End` move its ends.
	 */
	public DrawLineToTarget(key: any, entity: Entity, target: Entity, color?: Color, options?: IDrawLineTargetOptions): Particle
	/**
	 * A band from `options.Start`, or the position of `entity`, to `options.End`, made on `entity`
	 * under `key` or updated in place.
	 */
	public DrawRectangle(key: string, entity: Entity, options?: IDrawRectangleOptions): Particle
	/**
	 * A band from `options.Start`, or the position of `entity`, to `options.End` that is `Width`
	 * (50) wide at the start and `WidthEnd` (100) at the end, made on `entity` under `key` or
	 * updated in place.
	 */
	public DrawCone(key: string, entity: Entity, options?: IDrawConeOptions): Particle
	/**
	 * An arrow from `options.Start`, or the position of `entity`, to `options.End`, made on
	 * `entity` under `key` or updated in place.
	 */
	public DrawArrow2D(key: string, entity: Entity, options?: IDrawArrowOptions): Particle
	/**
	 *
	 * ControlPoints:
	 * 0: Start Position (|| entity pos)
	 * 1: End Position
	 * 2: Color
	 * 3: Width
	 * 4: Alpha
	 */
	public DrawBoundingArea(key: any, entity: Entity, startPos: Entity | Vector3, endPosition?: Entity | Vector3, options?: IDrawBoundingAreaOptions): Particle
	/**
	 * Stands a model at `position` through the particle at `path`, sending its place, scale,
	 * facing and tint as the control points named below. Creates the particle under `key`, or
	 * updates those points while `path` and `entity` stay the same.
	 *
	 * Attach it to an entity that is always networked, such as `LocalPlayer`: a particle on a
	 * dormant entity is not drawn at all.
	 * @param position Where the model stands (CP0 and CP2).
	 * @param scale The model's scale (CP3).
	 * @param angles Which way the model faces (CP5), in degrees.
	 * @param color Its tint (CP7).
	 * @example
	 * particles.DrawModel(
	 * 	"courier",
	 * 	"particles/octarine/my-script/donkey_ghost.vpcf",
	 * 	LocalPlayer!,
	 * 	position,
	 * 	courier.ModelScale,
	 * 	angles,
	 * 	Color.Aqua
	 * )
	 */
	public DrawModel(key: any, path: string, entity: Entity, position: Vector3, scale: number, angles: QAngle, color: Color): Particle
	/**
	 * Sets control point `id` of the particle under `key` to `point`, read as `AddOrUpdate` reads
	 * its points; does nothing when there is no particle under `key`.
	 */
	public SetConstrolPointByKey(key: any, id: number, point: ControlPoint): void
	/**
	 * Whether the particle under `key` stays drawn under the fog of war: `true`, the default for a
	 * new particle, keeps it; `false` lets the fog hide it. Does nothing when there is no particle
	 * under `key`.
	 */
	public SetInFogVisibleByKey(key: any, state: boolean): void
	/**
	 * Sets `points` on the particle under `key` as `AddOrUpdate` does; does nothing when there is
	 * no particle under `key`.
	 */
	public SetConstrolPointsByKey(key: any, ...points: ControlPointParam[]): void
	/**
	 * Moves and turns a model stood by {@link DrawModel} (CP0, CP2 and CP5), leaving its scale and
	 * tint. Write it from `Draw`: positions read in `PostDataUpdate` run behind the drawn ones, and
	 * writing those every tick steps the model back.
	 */
	public SetModelPlacementByKey(key: any, position: Vector3, angles: QAngle): void
	/**
	 * Sets the scale (CP3; 0 folds the model away) and the ghost tint (CP7) of a model stood by
	 * {@link DrawModel}, leaving where it stands and faces.
	 */
	public SetModelLookByKey(key: any, scale: number, color: Color): void
	/**
	 * Destroys the particle under `key` at once and makes it again with the control points it
	 * holds; does nothing when there is no particle under `key`.
	 */
	public RestartByKey(key: any): void
	/**
	 * Destroys the particle under `key` and takes it out of `AllParticles`; does nothing when there
	 * is none. With `immediate` off the game lets the effect play out instead of removing it at
	 * once.
	 */
	public DestroyByKey(key: any, immediate?: boolean): void
	/** Destroys every particle this instance holds, `immediate` as `DestroyByKey` takes it. */
	public DestroyAll(immediate?: boolean): void
	/**
	 * Restarts the particle under `key` when `range` differs from the range recorded for it, and
	 * records `range`. `DrawCircle` and `DrawSelectedRing` call it on every draw.
	 */
	public CheckChangedRange(key: any, range: number): void
}
