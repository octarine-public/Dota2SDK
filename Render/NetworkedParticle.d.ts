// AUTO-GENERATED - do not edit.
/**
 * A networked particle with the Dota reading of its control points: which unit cast it, whom it
 * targets and which ability it belongs to, resolved from `network_particles.json`.
 */
declare class DotaNetworkedParticle extends NetworkedParticle {
	/**
	 * What the particle hangs off, as Dota's own union. The shared slots take anything with a
	 * predicted position; this SDK only ever puts a unit in them, real or fogged.
	 */
	public get Attached(): Nullable<Unit | FakeUnit>
	/**
	 * What the modifiers of this particle hang off. `undefined` when the server named none, as it
	 * does when that is the unit in {@link Attached}.
	 */
	public get ModifiersAttached(): Nullable<Unit | FakeUnit>
	/** Control-point entities, as Dota's own union. */
	public get ControlPointsUnits(): Map<number, [
		Unit | FakeUnit,
		number,
		number,
		boolean
	]>
	/** Entity index of the ability this particle belongs to, when one could be resolved. */
	public AbilityIndex: Nullable<number>
	/** Entity index of the caster. */
	public SourceIndex: Nullable<number>
	/** Entity index of the primary target. */
	public TargetIndex: Nullable<number>
	/** Entity index of the secondary target, for the few particles that carry two. */
	public SecondTargetIndex: Nullable<number>
	/**
	 * Built by the SDK when the server creates an effect. Enters the particle in
	 * `NetworkedParticle.Instances` and resolves {@link Source}, {@link Target},
	 * {@link SecondTarget} and {@link Ability} at once through {@link UpdateData}.
	 */
	constructor(index: number, path: string, particleSystemHandle: bigint, attach: number, attachedTo: Nullable<INativePredictionTarget>, modifiersAttachedTo: Nullable<INativePredictionTarget>)
	/** The ability this particle belongs to, or `undefined` when it could not be resolved. */
	public get Ability(): Nullable<Ability>
	/** The unit that cast this particle. */
	public get Source(): Nullable<Unit>
	/**
	 * The unit that cast this particle: {@link Source}, or the fake unit standing in for a caster
	 * this client has no entity for, such as a hero it has not seen yet.
	 */
	public get SourceUnit(): Nullable<Unit | FakeUnit>
	/**
	 * Where the caster stood as the effect began, for an effect that has that place as a control
	 * point of its own, tied to no unit; `undefined` for any other.
	 */
	public get SourcePlace(): Nullable<Vector3>
	/**
	 * Name of the ability this particle belongs to, known also when its caster is a fake unit and
	 * {@link Ability} is `undefined`; "" when it could not be resolved.
	 */
	public get AbilityName(): string
	/** The unit this particle targets. */
	public get Target(): Nullable<Unit>
	/** The second unit this particle targets, for particles that link two. */
	public get SecondTarget(): Nullable<Unit>
	/**
	 * Re-resolves caster, targets and ability from the particle path. Called on creation and
	 * whenever a control point changes what the particle is attached to.
	 */
	public UpdateData(pathNoEcon: string): void
}
/**
 * Every live particle. The registration above makes `DotaNetworkedParticle` the only class the
 * engine's particles are ever built with, so the shared registry can be read as that type.
 * @example
 * for (const particle of DotaParticles.values()) { /* … *\/ }
 */
declare const DotaParticles: Map<number, DotaNetworkedParticle>
/**
 * What {@link DotaNetworkedParticle} adds, declared on the shared type: in Dota every
 * networked particle is built as one.
 */
interface NetworkedParticle {
	/** What the particle hangs off, as Dota's own union. */
	readonly Attached: Nullable<Unit | FakeUnit>
	/**
	 * What the modifiers of this particle hang off. `undefined` when the server named none, as
	 * it does when that is the unit in {@link Attached}.
	 */
	readonly ModifiersAttached: Nullable<Unit | FakeUnit>
	/** Control-point entities, as Dota's own union. */
	readonly ControlPointsUnits: Map<number, [
		Unit | FakeUnit,
		number,
		number,
		boolean
	]>
	/** Entity index of the ability this particle belongs to, when one could be resolved. */
	AbilityIndex: Nullable<number>
	/** Entity index of the caster. */
	SourceIndex: Nullable<number>
	/** Entity index of the primary target. */
	TargetIndex: Nullable<number>
	/** Entity index of the secondary target, for the few particles that carry two. */
	SecondTargetIndex: Nullable<number>
	/** The ability this particle belongs to, or `undefined` when it could not be resolved. */
	readonly Ability: Nullable<Ability>
	/** The unit that cast this particle. */
	readonly Source: Nullable<Unit>
	/**
	 * The unit that cast this particle: {@link Source}, or the fake unit standing in for a
	 * caster this client has no entity for, such as a hero it has not seen yet.
	 */
	readonly SourceUnit: Nullable<Unit | FakeUnit>
	/**
	 * Where the caster stood as the effect began, for an effect that has that place as a
	 * control point of its own, tied to no unit; `undefined` for any other.
	 */
	readonly SourcePlace: Nullable<Vector3>
	/**
	 * Name of the ability this particle belongs to, known also when its caster is a fake unit
	 * and {@link Ability} is `undefined`; "" when it could not be resolved.
	 */
	readonly AbilityName: string
	/** The unit this particle targets. */
	readonly Target: Nullable<Unit>
	/** The second unit this particle targets, for particles that link two. */
	readonly SecondTarget: Nullable<Unit>
	/** Re-resolves caster, targets and ability from the particle path. */
	UpdateData(pathNoEcon: string): void
}
