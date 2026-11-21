// AUTO-GENERATED - do not edit.
/** A route as plain arrays: `[x, y, z]` per corner. */
interface IPathPlain {
	/** `[x, y, z]` of each corner, from the start point to the end. */
	readonly points: number[][]
	/** Length along the corners in world units, on the ground plane. */
	readonly length: number
}
/** A reachable region as plain arrays: `[gridX, gridY, seconds]` per reached cell. */
interface IReachablePlain {
	/** Number of reached cells. */
	readonly count: number
	/** `[gridX, gridY, seconds]` of each reached cell, the soonest reached first. */
	readonly cells: number[][]
}
/** A prediction as plain numbers and entity indexes, safe to return over CDP. */
interface IPredictionPlain {
	/** `[x, y, z]` to cast at (`PredictionOutput.CastPosition`). */
	readonly castPosition: number[]
	/** `[x, y, z]` where the target is expected to be when the effect lands. */
	readonly targetPosition: number[]
	/** `[x, y, z]` where the effect lands. */
	readonly hitPosition: number[]
	/** Seconds from now until the effect lands on the target. */
	readonly hitTime: number
	/** `EHitChance` as a number: 0 for `Impossible` up to 4 for `Immobile`. */
	readonly hitChance: number
	/** Chance from 0 to 1 that the effect takes the target (`PredictionOutput.HitProbability`). */
	readonly hitProbability: number
	/** Entity indexes of the units the shape is expected to cover, the target first if it does. */
	readonly aoeTargets: number[]
	/**
	 * Entity indexes of the units the projectile would hit before the target; the caster's stands
	 * for a rune or a tree in the way.
	 */
	readonly collisions: number[]
}
/** What `Predict` needs from an ability; `Ability` satisfies it structurally. */
interface IPredictingAbility {
	/** Predicts a cast at `target` into `out`, with no options (`Ability.Predict`). */
	Predict(target?: IPredictionTarget | Vector3, options?: undefined, out?: PredictionOutput): PredictionOutput
}
/** What the movement probe reads from a unit; `Unit` satisfies it structurally. */
interface IMovementProbeSource {
	/** Entity index: keys the unit's pending estimates and tags its samples. */
	readonly Index: number
	/** Whether the unit is alive; while not, estimates coming due are dropped and none made. */
	readonly IsAlive: boolean
	/** Whether the unit is visible; while not, estimates coming due are dropped and none made. */
	readonly IsVisible: boolean
	/** Position the game last sent: what the estimates are scored against. */
	readonly NetworkedPosition: Vector3
	/**
	 * Its motion history (`Unit.Prediction`): an estimate made no later than
	 * `LastDiscontinuityTick`, the last jump walking cannot explain, is dropped.
	 */
	readonly Prediction: {
		readonly LastDiscontinuityTick: number
	}
	/**
	 * Where the unit is expected `delay` seconds ahead (`Unit.PredictPosition`): scored as
	 * `EPredictionSample.Movement03` to `Movement10`, and with `ignoreDestination` as `Blind03`
	 * to `Blind10`.
	 */
	PredictPosition(delay: number, options?: IMovementOptions, out?: MovementPrediction): MovementPrediction
	/**
	 * Cells the unit can reach within `delay` seconds (`Unit.PredictRegion`): the 1-second region
	 * is scored as `EPredictionSample.Region06`, 1 when the unit ended inside it, 0 when not.
	 */
	PredictRegion(delay: number): ReachableRegion
	/**
	 * Where the unit is `delay` seconds ahead walking straight (`Unit.GetPredictionPosition`):
	 * scored as `EPredictionSample.Baseline03` to `Baseline10`.
	 */
	GetPredictionPosition(delay: number): Vector3
}
/** What a snapshot reads from a unit; `Unit` satisfies it structurally. */
interface ISnapshotSource {
	/** Unit name, as `npc_dota_hero_axe` (`Unit.Name`). */
	readonly Name: string
	/** Position the game last sent. */
	readonly NetworkedPosition: Vector3
	/** Move speed in units per second. */
	readonly MoveSpeed: number
	/** Whether the server says the unit is moving. */
	readonly IsMoving: boolean
	/** Its motion history (`Unit.Prediction`): velocity, position samples and their ticks. */
	readonly Prediction: {
		readonly Velocity: Vector3
		readonly SampleCount: number
		readonly LastDiscontinuityTick: number
		readonly AbilitiesVersion: number
		PositionAt(ticksAgo: number): Nullable<Vector3>
		TickAt(ticksAgo: number): number
	}
}
/** A unit's prediction state as plain numbers and arrays, safe to return over CDP. */
interface IUnitSnapshot {
	/** Unit name (`Unit.Name`). */
	readonly name: string
	/** `[x, y, z]` the game last sent. */
	readonly position: number[]
	/** Move speed in units per second. */
	readonly moveSpeed: number
	/** Whether the server says the unit is moving. */
	readonly isMoving: boolean
	/** `[x, y, z]` in units per second over the last tick; zeros until two samples exist. */
	readonly velocity: number[]
	/** Length of `velocity` on the ground plane, in units per second. */
	readonly speed: number
	/** Position samples kept, at most 16: the length of `history`. */
	readonly samples: number
	/** Tick of the last jump that walking cannot explain; -1 when none was seen. */
	readonly lastDiscontinuityTick: number
	/** Count that grows each time an ability of the unit changes level, talents included. */
	readonly abilitiesVersion: number
	/** `[tick, x, y, z]` per sample, oldest first. */
	readonly history: number[][]
}
/**
 * The debug side of prediction: telemetry and snapshots without any drawing, so everything here
 * can be called over CDP. The internal `prediction-debug` page draws on top of it.
 * @example
 * PredictionSDK.Debug.Enabled = true
 * PredictionSDK.Debug.Stats()
 */
declare class PredictionDebug {
	/** Telemetry is collected only while true; off by default, and nothing runs while it is off. */
	public Enabled: boolean
	/** Layers the internal debug page draws; the SDK itself never draws. */
	public readonly Layers: Set<EPredictionDebugLayer>
	/**
	 * Pairs recorded while `Enabled`, by sample kind: the SDK's own unit velocity samples and
	 * what `Record` and the probes here settle. `Stats` and `Dump` read it.
	 */
	public readonly Telemetry: PredictionTelemetry
	/** The last prediction made through `Predict`, for the internal page to draw. */
	public LastCast: Nullable<PredictionOutput>
	/**
	 * Once per tick for a unit under test: settles the estimates made earlier for this moment and
	 * makes new ones for 0.3, 0.6 and 1.0 seconds ahead, with the order-blind estimate and the
	 * legacy straight-line estimate beside them and the 1-second region on top.
	 */
	public ProbeMovement(unit: IMovementProbeSource): void
	/** Stores one "predicted → actual" pair while telemetry is enabled, tagged with its source. */
	public Record(kind: EPredictionSample, predicted: number, actual: number, source?: number): void
	/**
	 * Remembers that an attack of `attacker` ordered or begun now is expected to land on
	 * `target` at the game time `landingAt`; `AttackLanded` settles it against the damage event.
	 */
	public ProbeAttack(kind: EPredictionSample, attacker: number, target: number, landingAt: number): void
	/** Settles the earliest pending attack of the pair with the game time its damage was seen. */
	public AttackLanded(attacker: number, target: number, at: number): void
	/**
	 * The unit's prediction state as plain data.
	 * @example
	 * PredictionSDK.Debug.Snapshot(LocalPlayer.Hero)
	 */
	public Snapshot(unit: ISnapshotSource): IUnitSnapshot
	/**
	 * The route between two points as plain data, `undefined` without one.
	 * @example
	 * PredictionSDK.Debug.Path(LocalPlayer.Hero.Position, InputManager.CursorOnWorld, { unit: LocalPlayer.Hero })
	 */
	public Path(from: Vector3, to: Vector3, options?: IPathOptions): Nullable<IPathPlain>
	/** The cells reachable within `time` seconds at `speed` as plain data. */
	public Reachable(from: Vector3, time: number, speed: number, options?: IReachableOptions): IReachablePlain
	/** Error summary per sample kind, optionally for one source such as a unit index. */
	public Stats(source?: number): Record<string, IPredictionSampleStats>
	/** The newest pairs, newest first. */
	public Dump(count?: number): IPredictionSample[]
	/** Drops all telemetry, the pending probes of movements, attacks and casts, and the last cast. */
	public Reset(): void
	/**
	 * Predicts one cast through the ability itself and returns the result as plain data, keeping
	 * it as `LastCast` for the internal page to draw.
	 * @example
	 * PredictionSDK.Debug.Predict(LocalPlayer.Hero.Spells[0], enemy)
	 */
	public Predict(ability: IPredictingAbility, target?: IPredictionTarget | Vector3): IPredictionPlain
	/**
	 * Remembers that a predicted cast of the ability `ability` at the unit `target` is expected
	 * to land at the game time `landsAt` with `probability` at `chance`; `CastLanded` settles it
	 * against the effect showing up, `SettleCasts` closes the ones that never did. Every settled
	 * cast lands in `SkillShot` and in the kind of its chance, `SkillShotLow` to `SkillShotImmobile`.
	 */
	public ProbeCast(ability: number, target: number, probability: number, chance: EHitChance, landsAt: number): void
	/** Forgets the pending casts of the pair: the cast was taken back before it left. */
	public CancelCast(ability: number, target: number): void
	/** Settles every pending cast of the pair as a hit. */
	public CastLanded(ability: number, target: number): void
	/** Settles every pending cast whose landing time passed by the probe timeout as a miss. */
	public SettleCasts(): void
	/** The modifier names learned to bring unit states this session, with the states as numbers. */
	public StateCarriers(): Record<string, number[]>
}
