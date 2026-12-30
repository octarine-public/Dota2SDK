// AUTO-GENERATED - do not edit.
/** A control point as `[id, value]`, the form `SetControlPoints` and `ParticlesSDK` take. */
type ControlPointParam = [number, ControlPoint]
/** What a control point can be set to: a vector, or a value `SetControlPoint` turns into one. */
type ControlPoint = boolean | number | Entity | Vector3 | Vector2 | Color | number[]
/**
 * What a particle needs of the manager that made it: the book it enters itself in and takes
 * itself out of. Named here rather than taken from the manager so the manager can hold the
 * particle without the particle holding the manager back.
 */
interface IParticleOwner {
	/**
	 * The owner's particles by {@link Particle.Key}. A particle enters itself as it starts to be
	 * made and leaves when the game fails to make it or on {@link Particle.Destroy}, unless
	 * {@link Particle.IsHidden} keeps it there.
	 */
	readonly AllParticles: Map<any, Particle>
}
/**
 * A particle effect a script draws in the game, made on an entity and held under a key by its
 * owner, such as a `ParticlesSDK`. The game makes the effect asynchronously, with the control
 * points held when it is asked to; ones set before the effect exists are kept and sent once it
 * does.
 */
declare class Particle {
	/** The owner holding the particle under {@link Key}; a `ParticlesSDK` for what it draws. */
	public readonly Parent: IParticleOwner
	/** The key the particle is held under in {@link Parent}'s `AllParticles`. */
	public readonly Key: any
	/**
	 * The particle file the effect plays, as given. A path that does not exist as given is
	 * looked up under a `scripts_files/` folder, as `SharedSDK.tryFindFile` does.
	 */
	public readonly Path: string
	/** How the effect is attached to {@link AttachedTo}. */
	public readonly Attachment: ParticleAttachment
	/** The entity the effect is made on. */
	public readonly AttachedTo: Entity
	/**
	 * Whether the game's effect exists: false while the game is making it, after {@link Destroy}
	 * and when the game failed to make it.
	 */
	public IsValid: boolean
	/**
	 * False unless a script sets it. While set, {@link Destroy} removes the effect from the game
	 * but keeps {@link ControlPoints} and the entry in the owner, control points can still be
	 * set, and {@link Restart} makes the effect again. `Destroy` on a particle whose effect is not
	 * in the game clears the flag and drops the particle as usual.
	 */
	public IsHidden: boolean
	/**
	 * The control points set on the particle, by id, each as the vector it was turned into.
	 * Emptied by {@link Destroy}, unless {@link IsHidden}.
	 */
	public readonly ControlPoints: Map<number, Vector3>
	/**
	 * The angles control points were last turned to, by id; one never turned is not among them.
	 * Emptied along with {@link ControlPoints}.
	 */
	public readonly ControlPointAngles: Map<number, QAngle>
	/**
	 * Asks the game to make the effect on {@link AttachedTo} with `controlPoints` and enters the
	 * particle in {@link Parent}'s `AllParticles` under {@link Key}. {@link IsValid} turns true
	 * once the game has made it. `ParticlesSDK.AddOrUpdate` and its `Draw…` methods build
	 * particles this way.
	 */
	constructor(
	/** The owner holding the particle under {@link Key}; a `ParticlesSDK` for what it draws. */
	Parent: IParticleOwner, 
	/** The key the particle is held under in {@link Parent}'s `AllParticles`. */
	Key: any, 
	/**
	 * The particle file the effect plays, as given. A path that does not exist as given is
	 * looked up under a `scripts_files/` folder, as `SharedSDK.tryFindFile` does.
	 */
	Path: string, 
	/** How the effect is attached to {@link AttachedTo}. */
	Attachment: ParticleAttachment, 
	/** The entity the effect is made on. */
	AttachedTo: Entity, ...controlPoints: ControlPointParam[])
	/**
	 * Sets control point `id` to `param` as a vector: an array's first three numbers, 0 for any
	 * it lacks; an entity's `Position`; a `Vector2` with z 0; a `Color`'s `r`, `g` and `b`; a
	 * number `n` as (n, 0, 0); a boolean as 1 or 0. Its orientation stays as it was. A value equal
	 * to the one held is not sent again. Does nothing once the particle is destroyed or failed to
	 * be made, unless {@link IsHidden}.
	 */
	public SetControlPoint(id: number, param: ControlPoint): void
	/**
	 * Turns control point `id` to `angles`, in degrees: the axes an effect's local offsets and
	 * directions are laid along. Its position stays as it was; a point that has none of its own is
	 * put where {@link AttachedTo} stands now. `false` when the particle is destroyed or failed to
	 * be made, unless {@link IsHidden}, or the client cannot turn a control point.
	 * @example
	 * rain.SetControlPoint(0, above)
	 * rain.SetControlPointOrientation(0, new QAngle(60, yaw, 0))
	 */
	public SetControlPointOrientation(id: number, angles: QAngle): boolean
	/**
	 * Sets each `[id, value]` pair as {@link SetControlPoint} does. Does nothing once the
	 * particle is destroyed or failed to be made, unless {@link IsHidden}.
	 * @example
	 * particle.SetControlPoints([0, hero], [1, [radius, 0, 0]], [2, Color.Red], [3, false])
	 */
	public SetControlPoints(...controlPoints: ControlPointParam[]): void
	/**
	 * Sets whether the effect stays drawn under the fog of war: `true`, the default for a new
	 * particle, keeps it; `false` lets the fog hide it. Set before the game has made the effect,
	 * it applies once the game has. Returns the particle.
	 */
	public SetInFogVisible(state?: boolean): this
	/**
	 * Destroys the effect at once and makes it again on the same entity with the control points
	 * the particle holds, turned as they were. Does nothing once the particle is destroyed or
	 * failed to be made, unless {@link IsHidden}.
	 */
	public Restart(): void
	/**
	 * Makes the effect again with the control points the particle holds, as {@link Restart} does,
	 * but leaves the old effect in the game until the new one is made: no frame goes by with
	 * neither drawn. {@link IsValid} is false in between. A particle whose effect is not in the
	 * game is restarted as `Restart` does.
	 */
	public Renew(): void
	/**
	 * Removes the effect from the game, empties {@link ControlPoints} and takes the particle out
	 * of {@link Parent}'s `AllParticles`; an effect the game is still making is removed as soon
	 * as it is made. With `immediate` off the game lets the effect play out instead of cutting
	 * it. {@link IsHidden} keeps the control points and the entry. Returns the particle.
	 */
	public Destroy(immediate?: boolean): this
	/**
	 * What `JSON.stringify` writes for the particle: {@link Key}, {@link Path},
	 * {@link Attachment}, the entity as `Entity`, the control points as `[id, vector]` pairs and
	 * the game's index of the effect, -1 while there is none.
	 */
	public toJSON(): {
		Key: any
		Path: string
		Attachment: ParticleAttachment
		Entity: Entity
		ControlPoints: [number, Vector3][]
		EffectIndex: number
	}
}
