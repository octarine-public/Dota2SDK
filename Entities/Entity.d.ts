// AUTO-GENERATED - do not edit.
/**
 * The local player's `Player` entity, from its creation until it is destroyed; `undefined`
 * outside a game. Its hero is `LocalPlayer.Hero`.
 */
declare var LocalPlayer: Nullable<Player>
/** The game rules entity, or `undefined` while there is none. */
declare let GameRules: Nullable<CGameRules>
/**
 * The base of every entity the SDK hands out through `EntityManager` and the entity events: the
 * server's networked entities, and the map's trees, which the SDK builds from the map itself.
 */
declare class Entity implements INativeEntity {
	public readonly Index: number
	/**
	 * Game time in seconds (`GameState.RawGameTime`) the server created the entity at; 0 until it
	 * sends it.
	 */
	public CreateTime: number
	/** Maximum health; 0 until the server sends it, and for an entity that networks none. */
	public readonly MaxHP: number
	/** Rate the entity's animation plays at; 1 until the server sends one. */
	public readonly PlaybackRate: number
	/**
	 * Current health; 0 until the server sends it. Out of sight the SDK keeps it going: a unit
	 * regenerates ({@link HPPrediction}), reported damage takes it down to no less than 1, a
	 * reported kill sets 0 and a reported buyback {@link MaxHP}.
	 */
	public HP: number
	/**
	 * For a unit, {@link HP} with the whole points it regenerated over the last tick added, at
	 * most {@link MaxHP}. While the unit is out of sight {@link HP} takes this value each tick. 0
	 * for an entity that is not a unit.
	 */
	public HPPrediction: number
	public IsValid: boolean
	public ClassName: string
	/** Resource path of the entity's model; "" while it has none or the path is unknown. */
	public ModelName: string
	/** The entities attached to this one: those whose {@link ParentEntity} it is. */
	public Children: Entity[]
	public IsVisible: boolean
	/**
	 * A flag the SDK never raises and reads nowhere; it lowers it to false each time the entity
	 * comes back into sight ({@link IsVisible}).
	 */
	public IsFogVisible: boolean
	/** True for an instance of `Shop`, the class of `CDOTA_BaseNPC_Shop`; false for any other. */
	public IsShop: boolean
	/** Whether the entity is a `Unit`: a hero, creep, building, courier, ward and the like. */
	public IsUnit: boolean
	/** Whether the entity is an `Ability`, items included. */
	public IsAbility: boolean
	public IsGameRules: boolean
	/** Whether the entity is a tree: one of the map's (`Tree`) or a temporary one (`TempTree`). */
	public IsTree: boolean
	/** Whether the entity is a temporary tree (`TempTree`), not one of the map's. */
	public IsTempTree: boolean
	/** A height offset `Unit.HealthBarOffset` adds. The SDK leaves it at 0. */
	public DeltaZ: number
	/**
	 * For a unit, how far it is into its current animation: each tick adds the tick's length times
	 * {@link PlaybackRate}, and a new animation starts it again at `Unit.StartSequenceCycle`. 0
	 * for any other entity.
	 */
	public AnimationTime: number
	/**
	 * Scale of the entity's model; 1 until the server sends one. It also scales where the
	 * entities attached to this one stand.
	 */
	public ModelScale: number
	public BecameDormantTime: number
	/**
	 * Game time in seconds (`GameState.RawGameTime`) the entity last went out of sight
	 * ({@link IsVisible} false); 0 while it is in sight.
	 */
	public NotVisibleTime: number
	/**
	 * Game time the entity came into sight the last time it did: out of the fog, or into the game
	 * seen. How long a player has had it in view is the time since.
	 * @example
	 * const inViewFor = GameState.RawGameTime - enemy.VisibleSince
	 */
	public VisibleSince: number
	/**
	 * For a unit, the whole degrees of turn the server says it still has to make: its facing plus
	 * this is where the turn ends. 0 while it is not turning, and for any other entity.
	 * {@link GetAngle} adds it when asked to.
	 */
	public RotationDifference: number
	/**
	 * {@link RotationDifference} as the SDK last took it on a server tick, for a unit that is not
	 * a building; 0 for anything else.
	 */
	public PreviousRotationDifference: number
	/**
	 * The attachment of {@link ParentEntity} the entity hangs from, as the hash of its name the
	 * server sends, which {@link AttachmentsHashMap} keys; 0 for none. Once the parent's model has
	 * loaded, {@link NetworkedPosition} follows that attachment through the parent's animation.
	 */
	public HierarchyAttachName: number
	/**
	 * The material group the server shows the entity's model in, as the hash of its name it
	 * sends, the way {@link HierarchyAttachName} is; 0 for the model's default group.
	 */
	public MaterialGroup: number
	/**
	 * Names of the model's attachments, in the model's order; empty until the model has loaded.
	 * Every entity of the same model shares the array: do not modify it.
	 */
	public Attachments: string[]
	/**
	 * Native data of the entity's model; `undefined` until a model has loaded. After a model
	 * change it holds the previous model's until the new one loads.
	 */
	public ModelData: Nullable<ModelData>
	/**
	 * The model's animations, in the model's order: what {@link GetAnimationID} indexes. Empty
	 * until the model has loaded, and shared by every entity of the same model: do not modify it.
	 */
	public Animations: AnimationData[]
	/**
	 * The entity's team; `Team.None` until the server sends one. A change fires
	 * `EntityTeamChanged`.
	 */
	public Team: Team
	/**
	 * The entity's life state; `LIFE_DEAD` until the server sends one. A buyback the game reports as
	 * an event sets it as well, and so does a reported kill while the entity is out of sight. Each
	 * change fires `LifeStateChanged`.
	 */
	public LifeState: LifeState
	/**
	 * Game time in seconds (`GameState.RawGameTime`) {@link LifeState} last changed at; 0 until it
	 * has.
	 */
	public LastLifeStateUpdate: number
	public readonly VisualPosition: Vector3
	/**
	 * World position from the last network update. For an entity with a {@link ParentEntity} it
	 * is carried through the parent's transform, or through the attachment it hangs from
	 * ({@link HierarchyAttachName}).
	 */
	public readonly NetworkedPosition: Vector3
	public readonly VisualAngles: QAngle
	/**
	 * Filled from the visual stream. Dota's stream carries only position and angles, so this stays
	 * zero - it exists because the shared entity contract declares it.
	 */
	public readonly VisualVelocity: Vector3
	/**
	 * World angles in degrees from the last network update, combined with the parent's for an
	 * entity with a {@link ParentEntity}.
	 */
	public readonly NetworkedAngles: QAngle
	public readonly PredictedPosition: Vector3
	/**
	 * Where a frame draws a lane creep the SDK walks along its lane out of sight:
	 * {@link PredictedPosition} carried on toward the lane's next corner. Invalid (`IsValid`
	 * false) until the SDK first walks it, and for every other entity.
	 */
	public readonly VisualPredictedPosition: Vector3
	public LastPredictedPositionUpdate: number
	public LastRealPredictedPositionUpdate: number
	/**
	 * A position the SDK sets for the entity: a hero's respawn point while it is out of sight,
	 * and where a teleport took it (back to its start when cancelled). Invalid again
	 * each time the entity comes into sight; `Unit.Position` takes it only while
	 * {@link IsHideWorldHud} is set.
	 * @deprecated
	 */
	public readonly FogVisiblePosition: Vector3
	/** The networked yaw the tick before, which the unit's turn is read against; none before its first tick. */
	public PreviousNetworkedYaw: Nullable<number>
	/**
	 * The entity's box as offsets from {@link VisualPosition}. Once the model has loaded: the
	 * bounds of its selection hitboxes (`select_low`, else `select_high`), or with none the
	 * model's bounds squared off on x and y at {@link RingRadius}. From each model change until
	 * that model loads, a placeholder: {@link RingRadius} (50 where that is 0) to each side and
	 * as high; zero before the first change.
	 */
	public readonly BoundingBox: AABB
	/**
	 * {@link NetworkedPosition} as it stood when the entity was created (`PreEntityCreated`);
	 * invalid before that.
	 */
	public readonly SpawnPosition: Vector3
	/**
	 * The entity the server names as this one's owner, or for an ability or item the unit that
	 * holds it; `undefined` while there is none on this client, and filled in once it arrives.
	 */
	public OwnerEntity: Nullable<Entity>
	/**
	 * The entity this one is attached to, such as the unit wearing a wearable, whose transform its
	 * {@link NetworkedPosition} and {@link NetworkedAngles} follow; `undefined` while it has none
	 * on this client.
	 */
	public ParentEntity: Nullable<Entity>
	/**
	 * Index into {@link Attachments} by the hash of an attachment's name, the token
	 * {@link HierarchyAttachName} holds; `undefined` until the model has loaded. Shared by every
	 * entity of the same model.
	 */
	public AttachmentsHashMap: Nullable<Map<number, number>>
	/**
	 * Whether the entity stands in the view of this frame's camera, widened a little past the
	 * screen's edges. For a unit it is a flag the core sets for the units it finds on screen before
	 * the frame's draw, so a drawer skips a unit off screen without projecting it; anything else,
	 * which the core does not list, is projected on access. Always true while the core lists
	 * nothing (`Source2SDK.OnScreenListKnown`), so a drawer that skips what is off screen draws
	 * everything there.
	 * @example
	 * if (!enemy.IsOnScreen) {
	 * 	return
	 * }
	 */
	public get IsOnScreen(): boolean
	public set IsOnScreen(value: boolean)
	/**
	 * Whether a modifier that hides a unit's world HUD is on it: Life Stealer's Infest, Phoenix's
	 * Supernova, Primal Split, Megameepo, a ride in Tusk's Snowball. False for any other entity.
	 */
	public get IsHideWorldHud(): boolean
	/**
	 * {@link IsHideWorldHud} under its old name.
	 * @deprecated use IsHideWorldHud
	 */
	public get HideHud(): boolean
	/**
	 * The glow the SDK puts on the entity, or `undefined` for none. It is sent to the game after
	 * every server update while set, and once more to clear it; an entity no longer valid is
	 * dropped.
	 */
	public get CustomGlowColor(): Nullable<Color>
	public set CustomGlowColor(val: Nullable<Color>)
	/**
	 * The colour and render mode the SDK draws the entity's model with, or `undefined` to reset it
	 * to white and `RenderMode.Normal`. A colour is sent 1, 2, 4, 8, … server ticks after it is
	 * set, counting again each time the entity enters or leaves view; a reset at most once.
	 */
	public get CustomDrawColor(): Nullable<[Color, RenderMode]>
	public set CustomDrawColor(val: Nullable<[Color, RenderMode]>)
	/**
	 * The entity's name from the server's `EntityNames` string table; "" while it has none. A unit
	 * answers its unit name, and some other kinds a name of their own.
	 */
	public get Name(): string
	/**
	 * The entity that owns this one, such as the unit holding an ability; `undefined` while there
	 * is none on this client.
	 */
	public get Owner(): Nullable<Entity>
	/** The last entity up the chain of {@link Owner}s, or `undefined` when this has no owner. */
	public get RootOwner(): Nullable<Entity>
	/**
	 * For a unit, the entity the SDK takes it to be attacking: the target of an attack order sent
	 * from this client, or once an attack starts without one, a tower's networked target, else
	 * the hero the unit gained aggro on or the unit in its attack range it faces most nearly.
	 * `undefined` while it attacks nothing known, and for any other entity.
	 */
	public get Target(): Nullable<Entity>
	/**
	 * Where the entity is: {@link RealPosition} here. A unit out of sight answers where it was
	 * last known instead.
	 */
	public get Position(): Vector3
	/**
	 * {@link VisualPosition} while a frame draws (`GameState.IsInDraw`), {@link NetworkedPosition}
	 * otherwise.
	 */
	public get RealPosition(): Vector3
	/**
	 * {@link VisualAngles} while a frame draws (`GameState.IsInDraw`), {@link NetworkedAngles}
	 * otherwise.
	 */
	public get Angles(): QAngle
	/** The yaw of {@link NetworkedAngles} in degrees, 180 or more taken down by 360. */
	public get NetworkedRotation(): number
	/** The yaw of {@link Angles} in degrees, 180 or more taken down by 360. */
	public get Rotation(): number
	/** {@link HP} as a percentage of {@link MaxHP}; 0 when {@link MaxHP} is 0. */
	public get HPPercent(): number
	/** {@link HP} as a fraction of {@link MaxHP}, 1 at full health; 0 when {@link MaxHP} is 0. */
	public get HPPercentDecimal(): number
	/**
	 * Whether {@link LifeState} is `LIFE_ALIVE` or `LIFE_RESPAWNING`. Trees and some other kinds
	 * decide by rules of their own.
	 */
	public get IsAlive(): boolean
	/** {@link Rotation} in radians. */
	public get RotationRad(): number
	/** {@link NetworkedRotation} in radians. */
	public get NetworkedRotationRad(): number
	/** Whether the entity is on the neutral or the shop team (`Team.Neutral`, `Team.Shop`). */
	public get IsNeutral(): boolean
	/**
	 * Movement speed in units per second: a unit's with its modifiers applied, 0 for any other
	 * entity.
	 */
	public get MoveSpeed(): number
	/**
	 * {@link MoveSpeed} under its old name.
	 * @deprecated Use MoveSpeed
	 */
	public get Speed(): number
	/**
	 * Always 0. A unit's collision size is `Unit.HullRadius`.
	 * @deprecated
	 */
	public get CollisionRadius(): number
	/**
	 * Distance over the ground at which a projectile homing on the entity reaches it: 0 here, a
	 * unit's from its data, or its hull radius where the data gives 0.
	 */
	public get ProjectileCollisionSize(): number
	/**
	 * Horizontal radius the SDK gives the entity: 30 until its model has loaded, then the farthest
	 * {@link BoundingBox} reaches from the entity's position on x or y. Trees, creeps and some
	 * other kinds answer a fixed radius of their own.
	 */
	public get RingRadius(): number
	/**
	 * The id native calls such as `ChamsStylesSDK.SetEntityStyle` name this entity by: its index
	 * shifted left one bit. A map tree's is odd and built from its `BinaryID`.
	 */
	public get CustomNativeID(): number
	/**
	 * The entity's handle: its serial above its {@link Index}, as networked fields name entities
	 * and `EntityManager.EntityByIndex` resolves them.
	 */
	public get Handle(): number
	/** Unit vector of the entity's facing ({@link RotationRad}) on the horizontal plane. */
	public get Forward(): Vector3
	public SerialMatches(serial: number): boolean
	/** Whether `handle` names this entity: its index, and a serial that {@link SerialMatches}. */
	public HandleMatches(handle: number): boolean
	public EntityMatches(ent: Entity): boolean
	/** Distance from {@link Position} to `vec`, or to another entity's position. */
	public Distance(vec: Vector3 | Entity): number
	/** As {@link Distance}, on the horizontal plane: the heights are left out. */
	public Distance2D(vec: Vector3 | Vector2 | Entity): number
	/** The square of {@link Distance}. */
	public DistanceSqr(vec: Vector3 | Entity): number
	/** The square of {@link Distance2D}. */
	public DistanceSqr2D(vec: Vector3 | Vector2 | Entity): number
	/**
	 * Angle in radians, 0 to π, between {@link Forward} and the direction `front`; 0 when `front`
	 * has zero length.
	 */
	public AngleBetweenFaces(front: Vector3): number
	/** The point `distance` units ahead of {@link Position} along {@link Forward}. */
	public InFront(distance: number): Vector3
	/**
	 * The point `distance` units from {@link Position} on the horizontal plane, in the direction
	 * of the facing turned by `angle` radians.
	 */
	public InFrontFromAngle(angle: number, distance: number): Vector3
	/**
	 * Angle in radians on the horizontal plane between the entity's facing and the direction from
	 * `currPos` to `position`, 0 to π. With `rotationDiff` the facing has
	 * {@link RotationDifference} added: the angle from where its turn ends.
	 */
	public GetAngle(position: Vector3 | Entity, rotationDiff?: boolean, currPos?: Vector3): number
	/**
	 * Angle in radians, 0 to π, on the horizontal plane between the entity's facing and the
	 * direction from {@link Position} to `vec`.
	 */
	public FindRotationAngle(vec: Vector3 | Entity): number
	/**
	 * Returned angle must be compared against Math.cos of respective angles
	 * Examples of use: Bulwark, Bristleback, Backstab
	 */
	public GetSourceAngleToForward(source: Vector3 | Entity, rotationDiff?: boolean, currPos?: Vector3): number
	/** Whether `ent` is closer than `range` units on the horizontal plane. */
	public IsInRange(ent: Vector3 | Vector2 | Entity, range: number): boolean
	/**
	 * The entity of `ents` nearest to this one; `undefined`, whatever the return type says, when
	 * `ents` is empty.
	 */
	public Closest(ents: Entity[]): Entity
	/**
	 * The group of `groups` whose point, as `callback` gives it, lies nearest this entity, with
	 * that point; an empty array and a zero vector when `groups` is empty.
	 */
	public ClosestGroup(groups: Entity[][], callback: (entity: Entity[]) => Vector3): [Entity[], Vector3]
	/**
	 * Whether the entity's team differs from `ent`'s, or from the local player's team when `ent`
	 * is left out. Every other team counts, the neutral one included.
	 */
	public IsEnemy(ent?: Entity): boolean
	/**
	 * Sets {@link BoundingBox} to its placeholder and starts loading the model {@link ModelName}
	 * names; once it loads, fills {@link ModelData}, {@link Animations}, {@link Attachments}, the
	 * box and {@link RingRadius} from it. The SDK calls it on every model change.
	 */
	public OnModelUpdated(): void
	/**
	 * Pushes onto `ar` the activity modifiers the entity's state adds to `activity`, such as
	 * `injured`, for {@link GetAnimationID} to match animations by. None here; a unit adds its own.
	 */
	public CalculateActivityModifiers(_activity: GameActivity, _ar: string[]): void
	/**
	 * Index into {@link Animations} of the animation for `activity`: the `sequenceNum`-th of those
	 * carrying it, where `sequenceNum` names one. Otherwise, with `findBestMatch`, the one carrying
	 * it that has most of the modifiers {@link CalculateActivityModifiers} gives, then the most
	 * weight, or with none the model's constant layer (`ACT_DOTA_CONSTANT_LAYER`); `undefined` when
	 * that fails too.
	 */
	public GetAnimationID(activity?: GameActivity, sequenceNum?: number, findBestMatch?: boolean): Nullable<number>
	/** The animation {@link GetAnimationID} picks, or `undefined` when it picks none. */
	public GetAnimation(activity?: GameActivity, sequenceNum?: number, findBestMatch?: boolean): Nullable<AnimationData>
	/**
	 * World position of the model's attachment `name` with the entity at `pos`, turned by `ang`
	 * and scaled by `scale`, `time` seconds into the animation {@link GetAnimationID} picks;
	 * halfway through it when `time` is `Infinity`. `pos` itself, not a copy, when the model has
	 * not loaded or has no such attachment.
	 */
	public GetAttachmentPosition(name: string, activity?: GameActivity, sequenceNum?: number, time?: number, pos?: Vector3, ang?: QAngle, scale?: number): Vector3
	/**
	 * Called by the SDK with the entity's health bar offset on each update of the entity. Does
	 * nothing here.
	 * @deprecated
	 */
	public ForwardNativeProperties(_healthBarOffset: number): void
	/**
	 * Works out {@link NetworkedPosition} and {@link NetworkedAngles} from the networked values and
	 * the parent's transform, or `parentTransform` when given, does the same down its children,
	 * resets {@link VisualPosition} and {@link VisualAngles} to them and fires
	 * `EntityPositionChanged`. The SDK calls it after every networked move.
	 */
	public UpdatePositions(parentTransform?: Matrix3x4): void
	/**
	 * Whether the entity is barred from using `item`; `Item.CanBeUsable` asks the item's root
	 * owner. False here; a player is barred from an item another player owns that cannot be shared.
	 */
	public CannotUseItem(_item: Item): boolean
	public toString(): string
	/**
	 * Recomputes the networked position from the body fields the game last sent, for after
	 * something else wrote it: a respawn point put on a hero the game keeps networking, a unit
	 * back in sight. The fields only reach their handlers when they change, so a standing unit
	 * would keep the written position until it moves.
	 */
	public RefreshPositionFromFields(): void
	/**
	 * Puts the entity at `position` until the server moves it: {@link VisualPosition},
	 * {@link NetworkedPosition} and the networked value they are worked out from. Its children
	 * stay where they are, and no event fires.
	 */
	public SetPosition(position: Vector3): void
	/**
	 * Turns the entity to `qAngle` until the server turns it: {@link VisualAngles},
	 * {@link NetworkedAngles} and the networked value they are worked out from.
	 */
	public SetAngles(qAngle: QAngle): void
}
