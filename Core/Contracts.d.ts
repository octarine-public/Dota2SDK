// AUTO-GENERATED - do not edit.
/** What path queries read from the unit they are made for. */
interface INavAgent {
	/**
	 * Radius of the unit's hull: a walking unit's route keeps that much room from blocked ground,
	 * and bends around another unit at both hulls and both `CollisionPadding`s.
	 */
	readonly HullRadius: number
	/** Room kept around the hull on top of `HullRadius` when a route steers around other units. */
	readonly CollisionPadding: number
	/** Move speed now, in units a second: the speed path queries walk the unit at by default. */
	readonly MoveSpeed: number
	/** Whether the unit flies, by its unit data or a modifier (`Unit.HasFlyingVision`). */
	readonly HasFlyingVision: boolean
	/** Whether it moves over trees and cliffs as a flyer does (`Unit.FliesForPathing`). */
	readonly FliesForPathing: boolean
	/** Whether it walks through trees (`Unit.PathsThroughTrees`). */
	readonly PathsThroughTrees: boolean
	/** Whether units pass through the unit; its path queries walk through cells others stand in. */
	readonly HasNoCollision: boolean
	/** Player-controlled units plan their route again every two seconds of walking. */
	readonly IsControllableByAnyPlayer: boolean
}
/** What the walk's speed over time reads from a unit's modifiers; `UnitModifierManager` satisfies it. */
interface ISpeedModifiers {
	/**
	 * Pushes the game times after `from` and before `to` a modifier giving move speed runs out;
	 * whether any is still on at `from` (`UnitModifierManager.MoveSpeedChanges`).
	 */
	MoveSpeedChanges(from: number, to: number, out: number[]): boolean
	/** The game time the values are read for (`UnitModifierManager.ReadAt`); -Infinity as they stand. */
	readonly ReadsAt: number
}
/**
 * What movement prediction reads from a unit. `Unit` satisfies it structurally, so the prediction
 * core never imports the entity classes and adds no import cycle.
 */
interface IMovingBody extends INavAgent {
	/** The unit's modifiers, which tell when each one changing its move speed runs out. */
	readonly ModifierManager: ISpeedModifiers
	/** The move speed expected at the game time `time`, `percentage` more besides (`Unit.MoveSpeedAt`). */
	MoveSpeedAt(time: number, percentage?: number): number
	/** The move speed with `percentage` percent more of it (`Unit.MoveSpeedWith`). */
	MoveSpeedWith(percentage: number): number
	/** How far the unit walks from the game time `from` to `to` (`Unit.WalkDistance`). */
	WalkDistance(from: number, to: number, percentage?: number): number
	/** The side the unit is on: a state its own side's modifier brings it is no hold of an enemy (`StateCarriers.Learn`). */
	readonly Team: number
	/** Where the unit is, or was last seen. */
	readonly Position: Vector3
	/** Position from the last network update, sampled each tick into the movement history. */
	readonly NetworkedPosition: Vector3
	/**
	 * The facing the server sends, in radians: the heading a unit in sight with no known
	 * destination is predicted to walk on along.
	 */
	readonly NetworkedRotationRad: number
	/**
	 * How fast the unit turns, in degrees a second, signed by side; 0 while it does not. Where
	 * something blocks a walk predicted along its heading, the walk turns to the nearest open
	 * direction within a right angle, this side first, and at 0 stops there.
	 */
	readonly YawVelocity: number
	/**
	 * Whether the server says the unit is moving. One that is not, with no destination known, is
	 * predicted to stay where it stands.
	 */
	readonly IsMoving: boolean
	/**
	 * Whether the unit is alive: the prediction keeps no movement history for a dead unit, and
	 * passes over a dead candidate or obstacle.
	 */
	readonly IsAlive: boolean
	/**
	 * Whether the unit is in sight; out of sight it is predicted from where and when it was last
	 * seen (`SeenAt`).
	 */
	readonly IsVisible: boolean
	/** Whether the unit has spawned; no movement history is kept for one that has not. */
	readonly IsSpawned: boolean
	/** The unit states the server reports, as a `modifierstate` bit mask. */
	readonly UnitStateNetworked: bigint
	/** The modifiers on the unit right now; `Modifier` satisfies the carrier contract. */
	readonly Buffs: readonly IStateCarrier[]
	/** Turn rate now (`Unit.TurnRate`), from which the time to face a route is reckoned. */
	TurnRate(): number
	/** Seconds the unit needs to turn toward `target`: only as far as walking needs when `movement`. */
	TurnTimeNew(target: Vector3, movement: boolean): number
	/** Seconds the unit needs to turn by `angle` radians: only as far as walking needs when `movement`. */
	TurnTimeForAngle(angle: number, movement: boolean): number
	/**
	 * Whether the unit can walk now; one that cannot is predicted to stay where it stands unless a
	 * motion carries it.
	 */
	CanMove(): boolean
	/** Whether the unit walks or flies at all, as its data and its flying states say (`Unit.HasMoveCapability`). */
	HasMoveCapability(): boolean
	/**
	 * Game time the hold that keeps the unit where it stands begins: `now` for one the server
	 * shows, the moment it lands for one a cast of ours is on its way to bring; `Infinity` for none.
	 */
	readonly ImmobileFrom: number
	/**
	 * Game time the unit's position was last known: `now` while it is seen; while it is not, its
	 * last sighting, or a hint of it since - a particle of its cast.
	 */
	readonly SeenAt: number
	/**
	 * Whether the unit, unseen, still walks the course it was last seen on: no hint placed it
	 * since, and our sight did not rule it out.
	 */
	readonly CourseKnown: boolean
}
/**
 * What the skill-shot core reads from something lying on the ground that a projectile catches on
 * its way - a rune a Meat Hook takes; `Rune` satisfies it structurally.
 */
interface IPickup {
	/**
	 * Where it lies, a point with no hull: a projectile that catches it stops there when its path
	 * comes within the projectile's radius of it before the target.
	 */
	readonly Position: Vector3
	/** Whether it is in sight; the prediction counts none out of sight in a projectile's way. */
	readonly IsVisible: boolean
}
/** A reachable region as the skill-shot core reads it; `ReachableRegion` satisfies it. */
interface IReachable {
	/** Grid cells the region holds. */
	readonly Count: number
	/** Whether the unit can stand at `position` within the region's time. */
	Contains(position: Vector2 | Vector3): boolean
	/** Seconds until the unit can stand at `position`; `Infinity` outside the region. */
	ArrivalTime(position: Vector2 | Vector3): number
	/**
	 * Share of the region `shape` covers, 0 to 1, each cell weighted by `weight` of its arrival
	 * time; every cell alike without it.
	 */
	Coverage(shape: IShape2D, weight?: (arrival: number) => number): number
}
/**
 * What the skill-shot core reads from a unit it aims at, must not hit on the way, or casts
 * from; `Unit` satisfies it structurally.
 */
interface IPredictionTarget extends IMovingBody {
	/** The unit's entity index; threats remember the units they landed on by it. */
	readonly Index: number
	/** Whether the unit still exists: false once the game deleted it. */
	readonly IsValid: boolean
	/** Whether the unit is a hero, which a projectile with `CollisionFlag.Heroes` can stop at. */
	readonly IsHero: boolean
	/** Whether the unit is a creep, which a projectile with `CollisionFlag.Creeps` can stop at. */
	readonly IsCreep: boolean
	/** Whether the unit is a building, which no projectile stops at. */
	readonly IsBuilding: boolean
	/** Whether the unit is an observer or sentry ward, which no projectile stops at. */
	readonly IsWard: boolean
	/**
	 * Whether the game flags the unit a phantom: the prediction lets projectiles through it, and
	 * threats never take a cast as aimed at it.
	 */
	readonly IsPhantom: boolean
	/**
	 * Whether the unit is invulnerable: a projectile flies through one that is neither a hero nor a
	 * creep, as Io's spirits and Broodmother's webs.
	 */
	readonly IsInvulnerable: boolean
	/** Whether the unit is an ancient creep, which an ability that does not affect ancients passes by. */
	readonly IsAncient: boolean
	/** The unit's team; a unit of another team than the caster's is an enemy to `CollisionTeam`. */
	readonly Team: number
	/** Game time the unit can move again; `now` while nothing holds it. */
	readonly ImmobileUntil: number
	/**
	 * Game time the unit can be hit again: `now` while nothing makes it invulnerable, `Infinity`
	 * while no end of it is known.
	 */
	readonly InvulnerableUntil: number
	/**
	 * The displacement the unit is in right now, not walked: a teleport, a knockback, a dash or a lift;
	 * and the game time the last push, pull or lift on it ends, those of our casts on their way
	 * counted, `now` for none.
	 */
	readonly Prediction: {
		readonly Motion: Nullable<Motion>
		readonly ForcedMotionUntil: number
	}
	/** Changes of course per second the unit is expected to make, as it was seen to of late. */
	readonly CourseChangeRate: number
	/**
	 * Where the unit is expected to be `delay` seconds from now and how sure that is
	 * (`MovementPrediction.Confidence`), written into `out` when one is given.
	 */
	PredictPosition(delay: number, options?: IMovementOptions, out?: MovementPrediction): MovementPrediction
	/**
	 * The grid cells the unit can reach within `delay` seconds, the turn it makes first included;
	 * an unseen unit from where it was last seen, its time out of sight added.
	 */
	PredictRegion(delay: number): IReachable
	/**
	 * The farthest the unit can be at the game time `to` from where it is at `from`: carried by a
	 * motion, walking whenever nothing holds it.
	 */
	ReachBetween(from: number, to: number): number
}
/** A unit by the side it is on. */
interface ITeamed {
	/** The unit's team, a `Team` value. */
	readonly Team: number
}
/** What state attribution reads from a modifier: who it is, when it came and when it goes. */
interface IStateCarrier {
	/** The modifier's class name in the game, by which the states modifiers bring are learned. */
	readonly Name: string
	/** The ability that put the modifier on, as the game names it; empty for none known. */
	readonly AbilityName: string
	/**
	 * The unit that put the modifier on; `undefined` when not known. A state the modifier brings
	 * its own caster is learned for the modifier, not for its ability.
	 */
	readonly Caster: Nullable<ITeamed>
	/** Whether the modifier is still on its unit; one that came off brings no state. */
	readonly IsValid: boolean
	/**
	 * `GameState.CurrentGameTick` as the modifier came on: one that came on within a tick of a
	 * unit state rising may be what brought it.
	 */
	readonly CreationTick: number
	/** Zero for a modifier without a duration. */
	readonly Duration: number
	/** Game time the modifier runs out; read only for one whose `Duration` is above zero. */
	readonly DieTime: number
	/**
	 * The displacement the modifier carries its bearer through; one without a duration ends with
	 * it, one with a duration not before it.
	 */
	readonly Motion: Nullable<Motion>
	/**
	 * The unit states the modifier class declares it brings. `undefined` when it declares none,
	 * and what it brings is then learned from the game; zero for one that brings none, such as a
	 * push that only carries. It settles which of modifiers that arrived together brought a state.
	 */
	readonly States: Nullable<bigint>
	/** Whether the modifier class declares itself a disable, which breaks a tie between modifiers that arrived together. */
	IsDisable(): boolean
}
/** What the navigation grid reads from a unit that stands on it. */
interface INavUnit extends INavAgent {
	/** Where the unit stands; the grid cell under it is the one it occupies. */
	readonly Position: Vector3
	/** Whether the unit is a building, for which `GridNav.UpdateUnitState` changes nothing. */
	readonly IsBuilding: boolean
	/** Whether the unit still exists; one deleted occupies no grid cell. */
	readonly IsValid: boolean
	/** Whether the unit is alive; a dead one occupies no grid cell. */
	readonly IsAlive: boolean
	/** Whether the unit is in sight; one out of sight occupies no grid cell. */
	readonly IsVisible: boolean
	/** Whether the unit has spawned; one waiting to spawn occupies no grid cell. */
	readonly IsSpawned: boolean
	/**
	 * Whether ground units have to walk around the unit. One that does occupies the grid cell it
	 * stands in for path queries that avoid units, while it is alive, spawned and in sight.
	 */
	readonly BlocksPathing: boolean
}
/** What the navigation grid reads from a tree, permanent or temporary. */
interface INavTree {
	/** Where the tree stands, which places the grid cells it blocks (`IsTempTree`). */
	readonly Position: Vector3
	/** Whether the tree still exists; its grid cells are blocked only while it does and stands. */
	readonly IsValid: boolean
	/** Whether the tree stands; one that does not leaves its grid cells free. */
	readonly IsAlive: boolean
	/**
	 * Whether it is a temporary tree, which blocks the one grid cell it stands in; a map tree
	 * blocks that cell and the three next to it toward lower x and y.
	 */
	readonly IsTempTree: boolean
}
/** The owner side of an ability profile: the facet and the talent version of its unit. */
interface IProfileOwner {
	/**
	 * The name of the unit's hero facet, empty for a unit that is no `Hero`;
	 * `AbilityPrediction.ProfileVersion` grows when it changes.
	 */
	readonly HeroFacet: string
	/**
	 * The unit's prediction state, of which `AbilitiesVersion` is read: it grows whenever an
	 * ability of the unit changes level.
	 */
	readonly Prediction: {
		readonly AbilitiesVersion: number
	}
}
/** What ability prediction reads from an ability; `Ability` satisfies it structurally. */
interface IPredictableAbility {
	/** The ability's level; `AbilityPrediction.ProfileVersion` grows when it changes. */
	readonly Level: number
	/**
	 * Whether the ability's alternate cast is on; `AbilityPrediction.ProfileVersion` grows when it
	 * changes.
	 */
	readonly AltCastState: boolean
	/**
	 * Whether the server marks the ability stolen; `AbilityPrediction.ProfileVersion` grows when it
	 * changes.
	 */
	readonly IsStolen: boolean
	/**
	 * Whether the ability's owner holds Aghanim's Scepter, false with no owner;
	 * `AbilityPrediction.ProfileVersion` grows when it changes.
	 */
	readonly OwnerHasScepter: boolean
	/**
	 * Whether the ability's owner holds Aghanim's Shard, false with no owner;
	 * `AbilityPrediction.ProfileVersion` grows when it changes.
	 */
	readonly OwnerHasShard: boolean
	/**
	 * The unit the ability belongs to, `undefined` for none: its facet and its abilities' levels
	 * count toward `AbilityPrediction.ProfileVersion`.
	 */
	readonly Owner: Nullable<IProfileOwner>
}
