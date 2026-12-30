// AUTO-GENERATED - do not edit.
/**
 * The events of `Events` the games share: frames, entity updates, the server's messages and
 * string tables, world layers and tasks. A key is the name a listener subscribes under, its tuple
 * the arguments the listener is called with.
 */
interface EventsMap {
	/**
	 * A frame's draw pass, at most one per rendered frame, after `WorldDraw`, `Draw2D` when it is
	 * due and `PreDraw`. The entities' visual positions, the viewport and
	 * `InputManager.CursorOnScreen` are this frame's, and `GameState.IsInDraw` is true.
	 */
	Draw: []
	/** Every draw pass, right before `Draw`, with the same frame state. */
	PreDraw: []
	/**
	 * A draw pass at the server's tick rate rather than the frame rate, on a frame that is not
	 * carrying a server tick, just before `PreDraw`. What an overlay draws here stays on screen
	 * until its next pass: a reading that only changes with the game state costs a tick's worth
	 * of work instead of a frame's, and none of it lands on the frames a tick already makes slow.
	 */
	Draw2D: []
	/**
	 * An entity update from the server begins: no entity of it has been created, changed or
	 * destroyed yet. `PostDataUpdate` ends it.
	 */
	PreDataUpdate: []
	/**
	 * An entity update from the server is applied, its `EntityCreated`, `EntityDestroyed` and
	 * `EntityVisibleChanged` all fired. `dt` is how far the latest server tick since the previous
	 * update moved the game clock, in seconds; 0 when none moved it or `LocalPlayer` is unset.
	 */
	PostDataUpdate: [dt: number]
	/**
	 * `LocalPlayer` was created: the entity at the player slot `ServerInfo` named. It fires while
	 * the update that creates it is still being applied.
	 */
	GameStarted: []
	/**
	 * `LocalPlayer` was destroyed, by the server or by a new connection, which destroys every
	 * entity. It reads `undefined` by the time this fires.
	 */
	GameEnded: []
	/**
	 * The server described itself: on connecting, and again each time the scripts start with the
	 * last description received, an empty one when there was none. `map` is that
	 * `CSVCMsg_ServerInfo` decoded.
	 */
	ServerInfo: [map: RecursiveProtobuf]
	/**
	 * A spawn group placed a map into the world: `msg` is its `CNETMsg_SpawnGroup_Load` decoded,
	 * the manifest left out. `worldname` names the map, as `ServerInfo` does or by its path under
	 * `maps/`; a non-empty `entitylumpname` names the one entity lump of it the group places. Both
	 * sit at `world_offset_pos` turned by `world_offset_angle`; the server's own map never comes
	 * here. Each one still loaded comes again right after `ServerInfo` as the scripts start.
	 */
	SpawnGroupLoaded: [msg: RecursiveProtobuf]
	/**
	 * The spawn group `handle` of a `SpawnGroupLoaded` was unloaded: by the server, or by the next
	 * `ServerInfo`, which every spawn group still loaded leaves before.
	 */
	SpawnGroupUnloaded: [handle: number]
	/**
	 * A tick message from the server, `CNETMsg_Tick`: `tick` is the server tick, the rest its
	 * other fields in order, 0 or `""` where the message has none.
	 */
	ServerTick: [
		tick: number,
		hostComputationTime: number,
		hostComputationTimeStdDeviation: number,
		legacyHostLoss: number,
		hostUnfilteredFrameTime: number,
		hltvReplayFlags: number,
		expectedLongTick: number,
		expectedLongTickReason: string,
		hostFrameDroppedPctX10: number,
		hostFrameIrregularArrivalPctX10: number
	]
	/**
	 * Dota 2 only: whether one of the game's panels, such as the chat, holds the input. It fires
	 * each time one takes or releases it.
	 */
	InputCaptured: [isCaptured: boolean]
	/**
	 * `GameState.LocalTeam` took a new value. It follows the team of `LocalPlayer`; in Dota 2 an
	 * observer takes the team they coach or watch.
	 */
	LocalTeamChanged: []
	/**
	 * The files of the map `ServerInfo` named, `GameState.MapName`, are read, its entity lumps
	 * among them. Fires for every `ServerInfo`: during it, or later where they are read off the
	 * script thread, as in Deadlock on a map other than the last.
	 */
	MapDataLoaded: []
	/**
	 * `Source2SDK.Renderer.WindowSize` changed, before the draw events of the frame that brought
	 * the new size. It also fires when the user changes the menu scale.
	 */
	WindowSizeChanged: []
	/**
	 * Every string table was dropped: the game cleared them, or the scripts start and every table
	 * is about to arrive again through `UpdateStringTable`.
	 */
	RemoveAllStringTables: []
	/**
	 * Entries of the string table `name` arrived: `update` maps each entry's index to its string
	 * and its data bytes. As the scripts start, every table arrives whole this way.
	 */
	UpdateStringTable: [name: string, update: Map<number, [string, ArrayBuffer]>]
	/**
	 * The map layer `layerName` was shown (`state` true) or hidden: on `PostDataUpdate` when a
	 * `WorldLayer`'s `WorldLayerVisible` changed, when a shown layer's entity is destroyed, and for
	 * `world_layer_base`, shown after `MapDataLoaded` and hidden on a new connection. In Deadlock
	 * every layer already shown is reported again after `MapDataLoaded`.
	 */
	WorldLayerVisibilityChanged: [layerName: string, state: boolean]
	/**
	 * The shown map layers changed: once after the `WorldLayerVisibilityChanged` events of an
	 * entity update, and after `world_layer_base` is shown on `MapDataLoaded`. A layer hidden by
	 * its entity's destruction or by a new connection does not raise it.
	 */
	WorldLayersVisibilityChanged: []
	/**
	 * `TaskManager.Cancel` took a waiting task off the queue: `handleID` is its handle. The SDK
	 * cancels tasks of its own on every new connection.
	 */
	TaskCancelled: [handleID: bigint]
	/**
	 * A task of `TaskManager` has run, or thrown: `handleID` is its handle. The SDK runs work of
	 * its own there too, so not every handle is a script's.
	 */
	TaskReleased: [handleID: bigint]
}

/**
 * The emitter the SDK raises its events on: frames, key and mouse input, server ticks, entities
 * created and destroyed. `EventsMap` lists every event with the arguments its listeners get.
 */
declare const Events: EventEmitter<EventsMap>

/**
 * The events of `Events` for the connection, the client, Panorama, and key and mouse input. A key
 * is the name a listener subscribes under, its tuple the arguments the listener is called with.
 */
interface EventsMap {
	/**
	 * The frame's world-shape stage, right after the interpolated positions are applied and before
	 * `PreDraw`: what `WorldDraw` is given here is drawn with the camera of the frame on screen.
	 */
	WorldDraw: []
	/**
	 * A connection to a game server began, or the scripts started. Every entity is destroyed by
	 * the time it fires.
	 */
	NewConnection: []
	/** The client reported that the stored configs changed; the menu reads its config back in. */
	ConfigsChanged: []
	/**
	 * The game's Panorama UI changed: in Deadlock and Dota 2 at most once a frame, after a panel
	 * was created or destroyed or, in Dota 2, the game's UI state changed. It also fires once as
	 * the scripts start, in CS2 only then.
	 */
	PanoramaFrame: []
	/**
	 * A Panorama window came up: `windowName` is the name `Source2SDK.Panorama.Root` takes for it.
	 * In CS2 a window is a top-level panel, and it comes up when the panel is shown.
	 */
	PanoramaWindowCreate: [windowName: string]
	/** The Panorama window `windowName` went away; in CS2, its top-level panel was hidden. */
	PanoramaWindowDestroy: [windowName: string]
	/**
	 * A new build of the scripts reached the host while these run. These keep running until the
	 * scripts are reloaded.
	 */
	ScriptsUpdated: []
	/** The client's language, each time the client sends it and once as the scripts start. */
	SetLanguage: [language: MenuLanguageID]
	/**
	 * A key went down in the game window: `keyMask` is its virtual-key code, below 256, and
	 * `InputManager.IsKeyDown` is true for it until it comes up. An `on` listener returning `false`
	 * keeps the key from the game.
	 */
	KeyDown: [keyMask: VKeys]
	/**
	 * A key came up: `keyMask` is its virtual-key code. An `on` listener returning `false` keeps it
	 * from the game, unless the game saw the key go down.
	 */
	KeyUp: [keyMask: VKeys]
	/**
	 * A character was typed in the game window: `char` is it, as one UTF-16 unit. An `on` listener
	 * returning `false` keeps it from the game.
	 */
	CharInput: [char: string]
	/**
	 * A mouse button went down, a double click included: `key` is the button. An `on` listener
	 * returning `false` keeps the click from the game.
	 */
	MouseKeyDown: [key: VMouseKeys]
	/**
	 * A mouse button came up: `key` is the button. An `on` listener returning `false` keeps it from
	 * the game, unless the game saw the button go down.
	 */
	MouseKeyUp: [key: VMouseKeys]
	/**
	 * The mouse wheel turned: `up` is true for a turn up, a positive wheel delta. An `on` listener
	 * returning `false` keeps it from the game.
	 */
	MouseWheel: [up: boolean]
}

/**
 * The events the host fires into `Source2SDK.NativeEvents`, with the arguments as the host passes
 * them. The SDK makes most of the events of `Events` out of these.
 */
interface NativeEventsMap {
	/**
	 * The client reported that the stored configs changed. `ConfigsChanged` of `Events` follows
	 * every listener here.
	 */
	ConfigsChanged: []
	/**
	 * The game's Panorama UI changed: in Deadlock and Dota 2 at most once a frame, after a panel
	 * was created or destroyed or, in Dota 2, the game's UI state changed; and in every game once
	 * as the scripts start. `PanoramaFrame` of `Events` follows every listener here.
	 */
	PanoramaFrame: []
	/**
	 * A Panorama window came up: `windowName` is the name `Source2SDK.Panorama.Root` takes for it.
	 * In CS2 a window is a top-level panel, and it comes up when the panel is shown.
	 * `PanoramaWindowCreate` of `Events` follows every listener here.
	 */
	PanoramaWindowCreate: [windowName: string]
	/**
	 * The Panorama window `windowName` went away. `PanoramaWindowDestroy` of `Events` follows
	 * every listener here.
	 */
	PanoramaWindowDestroy: [windowName: string]
	/** A custom game event from the server: `eventName` names it, `data` holds its fields. */
	CustomGameEvent: [eventName: string, data: RecursiveMap]
	/**
	 * Raised only when a recorded Dota 2 game is replayed, never in the game itself: one per
	 * recorded unit order. `isUserInput` is whether the user gave it, `wasCancelled` whether the
	 * scripts cancelled it then.
	 */
	DebuggerPrepareUnitOrders: [isUserInput: boolean, wasCancelled: boolean]
	/** onScreen: the uint32 entity indices of the units on screen, undefined from a core that does not list them */
	Draw: [
		visualData: ArrayBuffer,
		w: number,
		h: number,
		x: number,
		y: number,
		onScreen?: ArrayBuffer
	]
	/**
	 * The client is about to answer the Game Coordinator's ping. An `on` listener returning
	 * `false` keeps the answer from being sent.
	 */
	GCPingResponse: []
	/**
	 * The Game Coordinator sent the client a protobuf message: `msgType` is its number in the
	 * game's message enum, `body` its protobuf bytes without the header. `GCMessages.on` hears one
	 * decoded.
	 */
	GCMessageReceived: [msgType: number, body: ArrayBuffer]
	/**
	 * A game event from the server: `eventName` names it, and `obj` holds its fields by name plus
	 * `server_tick`. `GameEvent` of `Events` follows with the same arguments on the next run of
	 * `TaskManager`.
	 */
	GameEvent: [eventName: string, obj: unknown]
	/**
	 * Dota 2 only: one of the game's panels took (`true`) or released (`false`) the input. More
	 * than one can hold it at once.
	 */
	InputCaptured: [isCaptured: boolean]
	/**
	 * A message from the server that `NetMessages.on` asked for: `msgID` is its id, `body` its
	 * protobuf bytes as the server sent them.
	 */
	NetMessageReceived: [msgID: number, body: ArrayBuffer]
	/**
	 * A connection to a game server began, or the scripts started. The SDK destroys every entity
	 * first, and `NewConnection` of `Events` follows every listener here.
	 */
	NewConnection: []
	/**
	 * Dota 2 only: the user gave a unit order, which the SDK reads and raises as
	 * `PrepareUnitOrders` of `Events`. An `on` listener returning `false` keeps the order from the
	 * game. With `taken` the game was already kept from sending it (`SetUserOrdersTaken`): the
	 * order is the listeners' to give and what they return goes nowhere.
	 */
	PrepareUnitOrders: [taken: boolean]
	/**
	 * A new build of the scripts reached the host while these run. `ScriptsUpdated` of `Events`
	 * follows every listener here.
	 */
	ScriptsUpdated: []
	/**
	 * A message from the server that the host passes on, which is not every one: `msgID` is its
	 * id, `buf` its bytes. Most hold the message's protobuf; entity (55) and string-table (45)
	 * updates come in the host's own encoding. Some are sent again as the scripts start.
	 */
	ServerMessage: [msgID: number, buf: ArrayBuffer]
	/**
	 * The client's language, each time the client sends it and once as the scripts start.
	 * `SetLanguage` of `Events` follows every listener here.
	 */
	SetLanguage: [language: MenuLanguageID]
	/**
	 * Deadlock and Dota 2: an object the Game Coordinator keeps for the account, such as a lobby
	 * or a party, arrived or changed. `typeID` is its type, `msg` its protobuf bytes, `reason` 0
	 * for an object new to the client and 1 for a change; Dota 2 passes on any other value the
	 * game gives, and sends every object it holds again as the scripts start.
	 */
	SharedObjectChanged: [typeID: number, reason: number, msg: ArrayBuffer]
	/**
	 * A key, character, mouse-button or wheel message of the game window: `messageType` is its
	 * `WM_*` code, `wParam` and `lParam` its parameters, `x` and `y` the cursor in screen pixels.
	 * An `on` listener returning `false` keeps it from the game, unless it releases a key or a
	 * button the game saw go down.
	 */
	WndProc: [messageType: number, wParam: bigint, lParam: bigint, x: number, y: number]
}

interface EventsMap {
	/**
	 * `ent` is new and its fields are read. Raised as the entity update reaches it: an entity
	 * later in the same update does not exist yet, and a handle to one does not resolve.
	 * Events its fields raise come before this one, while `ent.IsValid` is still false.
	 * `EntityCreated` follows, for an entity from the server once the whole update is read.
	 */
	PreEntityCreated: [ent: Entity]
	/**
	 * `ent` is new. One from the server gets it once the entity update it came in is read whole,
	 * after `PreEntityCreated` of every entity in it, so the handles between them resolve, and
	 * `EntityVisibleChanged` right after. One the SDK builds from the map gets it right after
	 * `PreEntityCreated`.
	 */
	EntityCreated: [ent: Entity]
	/**
	 * `ent` is gone: the server deleted it, a new connection cleared every entity, or the map
	 * layer the SDK built it from was turned off. `ent.IsValid` already reads false.
	 */
	EntityDestroyed: [ent: Entity]
	/**
	 * `ent.Team` changed and holds the new team. Fires too, before `PreEntityCreated`, for a new
	 * entity that arrives on a team other than `Team.None`, and once for the local player when it
	 * is found.
	 */
	EntityTeamChanged: [ent: Entity]
	/**
	 * `entity.IsVisible` flipped: false when the server stopped sending the entity, true when it
	 * sends it again. Also fires right after `EntityCreated` for every entity the server creates.
	 * An entity that is destroyed turns invisible without it.
	 */
	EntityVisibleChanged: [entity: Entity]
	/**
	 * The server sent a new `data.NPCVisibleState`, one bit per entity index. The SDK reads every
	 * unit's `IsVisibleState` from it.
	 */
	UnitVisibleStateChanged: [data: TeamData]
	/** Emitted when `Unit.IsInEnemySight` of a unit of the local team changes (`VisionSDK`). */
	UnitTeamVisibilityChanged: [unit: Unit]
	/** Emitted when a threat comes on its way (`PredictionSDK.Threats`): a cast seen, a projectile, a landing. */
	ThreatAdded: [threat: Threat]
	/** Emitted when a threat is over: it passed, was cancelled, or its sign let go of it. */
	ThreatRemoved: [threat: Threat]
	/** Emitted when a threat hurt `unit`, as the game's `entity_hurt` of its ability says. */
	ThreatLanded: [threat: Threat, unit: Unit]
	/**
	 * A server message (a particle, a sound, an animation, a projectile) named a unit the client
	 * has no entity of; `unit` stands in for it under that index.
	 */
	FakeUnitCreated: [unit: FakeUnit]
	/**
	 * `unit` stands in no more: an entity with its index arrived, or the game's `entity_killed`
	 * named it. `GameEnded` drops every fake unit without this event.
	 */
	FakeUnitDestroyed: [unit: FakeUnit]
	/**
	 * Game time (`GameState.RawGameTime`) moved on: raised while `PostDataUpdate` is handled, with
	 * `dt` the seconds the last server tick moved it by. Not raised while the game is paused, nor
	 * before there are game rules and a local player.
	 * @deprecated
	 */
	Tick: [dt: number]
	/**
	 * The players who can control `npc` changed; `npc.IsControllableByPlayer(playerID)` reads the
	 * new set. Not raised for the set a new unit arrives with.
	 */
	ControllableByPlayerMaskChanged: [npc: Unit]
	/**
	 * `npc.IsTrueSightedForEnemies` flipped. It is read from the unit's modifiers each time one
	 * comes or goes and each time its items change.
	 */
	TrueSightedChanged: [npc: Unit]
	/**
	 * `npc.HasScepter` changed. It is checked only as a modifier of the unit comes or goes and as
	 * its items change; a stolen scepter (`HasStolenScepter`) coming or going raises nothing.
	 */
	HasScepterChanged: [npc: Unit]
	/**
	 * `npc.HasShard` changed: `modifier_item_aghanims_shard` came on the unit or went. Checked
	 * each time a modifier of the unit comes or goes and each time its items change.
	 */
	HasShardChanged: [npc: Unit]
	/**
	 * The server created `particle`, an effect the client did not track yet: `Path` is its file,
	 * `AttachedTo` the unit it was made on. One whose file the SDK cannot resolve is skipped.
	 * Also raised with a made-up `roshan_spawn.vpcf` of `Index` -1 when the Roshan spawner comes
	 * to name a Roshan the client has no entity of.
	 */
	ParticleCreated: [particle: DotaNetworkedParticle]
	/**
	 * The server changed something of `particle`: a control point or the entity at one, its
	 * text, whether it is drawn or frozen, and the like. Also raised when a unit it names arrives,
	 * and when the entity at one of its control points is destroyed.
	 */
	ParticleUpdated: [particle: DotaNetworkedParticle]
	/**
	 * A particle message put `unit` at a point, and its `PredictedPosition` was moved there.
	 * `particle` is the effect the message was about, undefined when the client does not track it.
	 */
	ParticleUnitPositionUpdated: [unit: Nullable<FakeUnit | Unit>, particle: Nullable<DotaNetworkedParticle>]
	/**
	 * The server let go of `particle` while it plays out: `Released` is true, and
	 * `ParticleDestroyed` follows once its `EndTime` has passed. One with no known lifetime is
	 * destroyed at once instead.
	 */
	ParticleReleased: [particle: DotaNetworkedParticle]
	/**
	 * The SDK stopped tracking `particle`, which has left `DotaParticles`: the server destroyed
	 * it, a released one's `EndTime` passed, the unit it is attached to was destroyed, or a new
	 * connection began.
	 */
	ParticleDestroyed: [particle: DotaNetworkedParticle]
	/**
	 * An order is on its way: one the user gave (`order.IsPlayerInput`), or one a script built
	 * through `ExecuteOrder`. For the user's, an `on` listener returning `false` keeps it from the
	 * game; a script's goes on whatever the listeners return.
	 */
	PrepareUnitOrders: [order: ExecuteOrder]
	/** An order got to the game (`EOrderStage.Sent`) or never will (`EOrderStage.Dropped`). */
	OrderStageChanged: [order: ExecuteOrder]
	/**
	 * Raised only while a recorded game is replayed, never in the game itself: one per order the
	 * recording holds. `is_user_input` is whether the user gave it, `was_cancelled` whether the
	 * scripts kept it from the game then.
	 */
	DebuggerPrepareUnitOrders: [order: ExecuteOrder, is_user_input: boolean, was_cancelled: boolean]
	/**
	 * The server launched `proj`, a projectile that flies in a straight line. Listeners run before
	 * it joins `ProjectileManager.AllLinearProjectiles`.
	 */
	LinearProjectileCreated: [proj: LinearProjectile]
	/**
	 * `proj` is gone: the server destroyed it, or it reached its `TargetLoc` as the SDK moves it.
	 * Listeners run before it leaves `ProjectileManager.AllLinearProjectiles`.
	 */
	LinearProjectileDestroyed: [proj: LinearProjectile]
	/**
	 * The server launched `proj`, a projectile that follows its target. Listeners run before it
	 * joins `ProjectileManager.AllTrackingProjectiles`.
	 */
	TrackingProjectileCreated: [proj: TrackingProjectile]
	/**
	 * The server sent `proj` with its launch point, and its target, speed and target point now
	 * hold what came. One the client did not track yet gets `TrackingProjectileCreated` first.
	 */
	TrackingProjectileUpdated: [proj: TrackingProjectile]
	/**
	 * `proj` is gone: the server destroyed it, it reached its target as the SDK moves it, or the
	 * SDK can carry it no further (dodged or its target lost with no known position, or its hit
	 * seen in `entity_hurt`). Listeners run before it leaves
	 * `ProjectileManager.AllTrackingProjectiles`; its `IsValid` turns false after them.
	 */
	TrackingProjectileDestroyed: [proj: TrackingProjectile]
	/**
	 * The server made the tracking projectiles flying at `ent` miss, only attacks when
	 * `attacks_only`. The dodgeable ones among them have `IsDodged` set by then.
	 */
	TrackingProjectilesDodged: [ent: Unit | FakeUnit, attacks_only: boolean]
	/**
	 * `startTime` is the game time of the tick the animation began on, also when the client shows
	 * several ticks in one frame: the game sends the message ahead of that tick's own `net_Tick`.
	 */
	UnitAnimation: [npc: Nullable<Unit | FakeUnit>, sequenceVariant: number, playbackrate: number, castpoint: number, type: number, activity: GameActivity, lagCompensationTime: number, rawCastPoint: number, startTime: number]
	/**
	 * The animation of `npc`'s last `UnitAnimation` ended: the server said so (`snap` as it sent
	 * it), the unit's activity moved to another, or the animation's time ran out (`snap` false).
	 */
	UnitAnimationEnd: [npc: Unit | FakeUnit, snap: boolean]
	/**
	 * A game event from the server, such as `entity_killed` or `dota_player_gained_level`:
	 * `eventName` names it, and `obj` holds its fields by name plus `server_tick`.
	 */
	GameEvent: [eventName: string, obj: any]
	/**
	 * The engine's Speech message has no level field, so the argument list follows the wire
	 * format: `recipient_type` is followed directly by `muteable`.
	 */
	UnitSpeech: [npc: Nullable<Unit | FakeUnit>, concept: number, response: string, recipient_type: number, muteable: boolean, predelay_start: number, predelay_range: number, flags: number, responseType: number]
	/**
	 * The server muted `npc`'s speech, with the `delay` its message carries. `npc` is a
	 * `FakeUnit` when the client has no entity of it, undefined when that entity is no unit.
	 */
	UnitSpeechMute: [npc: Nullable<Unit | FakeUnit>, delay: number]
	/**
	 * The server added gesture `activity` to `npc`; the other arguments are the message's fields.
	 * A unit's `LastGestureActivity`, `LastGesturePlaybackRate` and `LastGestureSequenceVariant`
	 * hold it by then. `npc` is a `FakeUnit` when the client has no entity of it, undefined when
	 * that entity is no unit.
	 */
	UnitAddGesture: [npc: Nullable<Unit | FakeUnit>, activity: GameActivity, slot: number, fade_in: number, fade_out: number, playback_rate: number, sequence_variant: number]
	/**
	 * The server removed gesture `activity` from `npc`. `npc` is a `FakeUnit` when the client has
	 * no entity of it, undefined when that entity is no unit.
	 */
	UnitRemoveGesture: [npc: Nullable<Unit | FakeUnit>, activity: number]
	/**
	 * The server removed every gesture from `npc`. `npc` is a `FakeUnit` when the client has no
	 * entity of it, undefined when that entity is no unit.
	 */
	UnitRemoveAllGestures: [npc: Nullable<Unit | FakeUnit>]
	/**
	 * The server faded gesture `activity` out on `npc`. `npc` is a `FakeUnit` when the client has
	 * no entity of it, undefined when that entity is no unit.
	 */
	UnitFadeGesture: [npc: Nullable<Unit | FakeUnit>, activity: number]
	/**
	 * The game rules entered `newState`. Fires too, before `PreEntityCreated` and while `GameRules`
	 * is not set yet, for new game rules that arrive in a state other than
	 * `DOTA_GAMERULES_STATE_INIT`.
	 */
	GameStateChanged: [newState: DOTAGameState]
	/**
	 * Emitted once per flip of `GameRules.IsNight`: the regular cycle, Nightstalker's night and
	 * temporary day or night alike. Not emitted for the value a match starts with.
	 * @example
	 * EventsSDK.on("DayNightChanged", isNight => {
	 * 	console.log(isNight ? "night" : "day")
	 * })
	 */
	DayNightChanged: [isNight: boolean]
	/**
	 * `ent.LifeState` changed; `LastLifeStateUpdate` is the game time it did. Read from the
	 * network, from the game's `entity_killed` and `dota_buyback` events, and for a Meepo out of
	 * sight from the other Meepos. Fires for the state a new entity arrives in too, unless it is
	 * dead, before `PreEntityCreated`.
	 */
	LifeStateChanged: [ent: Entity]
	/**
	 * The abilities of `ent` changed: the server changed its ability slots (`Spells`), an ability
	 * it names arrived or was destroyed, or one of them was hidden or shown.
	 */
	UnitAbilitiesChanged: [ent: Unit]
	/**
	 * `ent.MyWearables` gained a wearable that arrived after the unit named it, or lost one that
	 * was destroyed. Not raised when the server changes the list itself.
	 */
	UnitWearablesChanged: [ent: Unit]
	/**
	 * The items of `ent` changed: the server changed its item slots (`TotalItems`), an item it
	 * names arrived or was destroyed, or one of them was hidden or shown.
	 */
	UnitItemsChanged: [ent: Unit]
	/**
	 * A property that tells what kind of unit `unit` is changed: `IsIllusion`, `IsClone`,
	 * `AttackCapabilities`, `IsWaitingToSpawn` or a Spirit Bear's `ShouldRespawn`. Also raised
	 * each time a modifier that marks the unit (an illusion's, a clone's, invulnerability and
	 * others) comes, changes or goes.
	 */
	UnitPropertyChanged: [unit: Unit]
	/**
	 * The server changed `npc`'s activity or sequence (`NetworkActivity`, `NetworkSequenceIndex`).
	 * Checked once a tick; `NetworkActivityStartTime` is the game time it was seen.
	 */
	NetworkActivityChanged: [npc: Unit]
	/**
	 * `mod` came on its bearer and is in `mod.Parent.Buffs`. A modifier whose bearer the client
	 * does not have yet comes once the bearer arrives.
	 */
	ModifierCreated: [mod: Modifier]
	/**
	 * The server changed a field of `mod` (its stack count, duration, ability level, creation time
	 * and the like), or its caster, ability or aura owner arrived. Linken's Sphere's modifier and
	 * a few others also raise it on their own, Linken's as the item's cooldown starts or ends.
	 */
	ModifierChanged: [mod: Modifier]
	/**
	 * The server sent `mod` again unchanged, not having sent it in the packet before, along with
	 * another modifier of its bearer or as the only one the bearer holds. For a bearer of the
	 * local team the SDK takes that as the enemy catching sight of it
	 * (`UnitVBEModifierChanged`). Not raised for a bearer that lost, in the same update, a
	 * modifier whose removal makes the server send the others again.
	 */
	ModifierChangedVBE: [mod: Modifier]
	/**
	 * Whether the enemy sees `unit` may have changed: the server resent the modifiers of a unit of
	 * the local team, which sets its `IsVisibleForEnemiesLastTime` to now (at most once a tick), or
	 * a modifier that shows `unit` to its enemies came or went (`HasModifierVisibleForEnemies`).
	 */
	UnitVBEModifierChanged: [unit: Unit]
	/**
	 * `mod` came off its bearer: the server removed or replaced it, or dropped every modifier.
	 * `mod.IsValid` is false by then, and `mod.Parent` still names the bearer.
	 */
	ModifierRemoved: [mod: Modifier]
	/**
	 * A new server's info arrived, and the SDK has loaded the map's files and reloaded the unit
	 * and ability data and their localized names.
	 */
	UnitAbilityDataUpdated: []
	/**
	 * `unit.Level` changed: from the network, or for a hero out of sight from the game's
	 * `dota_player_gained_level`. Fires too, before `PreEntityCreated`, for a new unit that
	 * arrives above level 0.
	 */
	UnitLevelChanged: [unit: Unit]
	/**
	 * The server started the sound event `name`; one the SDK cannot name by its hash is skipped.
	 * `source_ent` is the unit it plays from (a `FakeUnit` when the client has no entity of it,
	 * undefined for none or a non-unit), `position` where it plays, zero when the message gives
	 * none. `seed` and `start_time` are as sent, `start_time` -1 when absent. `guid` is the number
	 * the server stops this sound by, 0 when absent.
	 */
	StartSound: [name: string, source_ent: Nullable<Unit | FakeUnit>, position: Vector3, seed: number, start_time: number, guid: number]
	/**
	 * A chat event from the server, such as `CHAT_MESSAGE_ROSHAN_KILL`: `type` says which, the
	 * other arguments are its fields. A player ID is -1 where it names no one; `value`, `value2`
	 * and `value3` are undefined where it carries none.
	 */
	ChatEvent: [type: DOTA_CHAT_MESSAGE, value: number, playerid_1: number, playerid_2: number, playerid_3: number, playerid_4: number, playerid_5: number, playerid_6: number, value2: number, value3: number]
	/**
	 * The Game Coordinator sent the matchmaking statistics, parsed: `match_groups` lists each
	 * match group's `players_searching`, ping penalties and `status`.
	 */
	MatchmakingStatsUpdated: [msg: RecursiveMap]
	/**
	 * The Game Coordinator answered a request to start finding a match, the script's or the
	 * game's: `result` is `OK` when the search started.
	 */
	MatchFindingAnswered: [result: EStartFindingMatchResult]
	/**
	 * The Game Coordinator sent the account's Dark Carnival progress: asked for by
	 * `DarkCarnivalSDK.Refresh` or by the game, or along with its answer to a change.
	 * `DarkCarnivalSDK` holds the new blessing level, currency, active blessings, bought heroes and
	 * the heroes won with.
	 */
	DarkCarnivalProgressChanged: []
	/**
	 * The Game Coordinator sent the Dark Carnival antiques and souvenirs the account has collected:
	 * asked for by `DarkCarnivalSDK.RefreshCollections` or by the game.
	 */
	DarkCarnivalCollectionsChanged: []
	/**
	 * The Game Coordinator answered a purchase of Dark Carnival blessing levels, the script's or the
	 * game's: `level` is the blessing level it left.
	 */
	DarkCarnivalLevelsPurchased: [result: EDarkCarnivalLevelPurchase, level: number]
	/**
	 * The Game Coordinator answered a save of the active Dark Carnival blessings, the script's or
	 * the game's. On success the new progress comes with it as `DarkCarnivalProgressChanged`.
	 */
	DarkCarnivalBlessingsSaved: [result: EDarkCarnivalBlessingsSave]
	/**
	 * The Game Coordinator answered a claim of an event's action, the script's
	 * (`GCMessages.ClaimEventAction`) or the game's. `actionID` is 0 when the answer names none, as
	 * a refusal does not: the answers to several claims come in the order of the claims.
	 */
	EventActionClaimed: [result: EClaimEventActionResult, actionID: number]
	/** The Game Coordinator answered a purchase of a Dark Carnival hero, the script's or the game's. */
	DarkCarnivalHeroUnlocked: [result: EDarkCarnivalHeroUnlock]
	/**
	 * `hero` reached `npc`, a Dark Carnival event NPC it was ordered to, and its dialog opened; the
	 * shopkeeper's is the shop. `DarkCarnivalSDK.PickEventOption` answers it.
	 */
	DarkCarnivalEventNPCInteracted: [hero: Unit, npc: DarkCarnivalEventNPC]
	/**
	 * The server answered `hero`'s pick of option `option` of `npc`, a Dark Carnival event NPC:
	 * `result` says whether it was taken, the dialog closed or why it was refused.
	 */
	DarkCarnivalEventNPCResponded: [
		hero: Unit,
		npc: DarkCarnivalEventNPC,
		option: number,
		result: EDarkCarnivalEventNPCResponseResult
	]
	/**
	 * An object the Game Coordinator keeps for the account arrived, changed or went, parsed: the
	 * account, a party, a lobby, an invite, a challenge or a static lobby, as `typeID` says.
	 * `reason` is 0 for one new to the client, 1 for a change, 2 for one removed. Every object
	 * held comes again as the scripts start.
	 */
	SharedObjectChanged: [typeID: SOType, reason: number, msg: RecursiveMap]
	/** `ExecuteOrder.DisableHumanizer` changed: the humanizer was turned on or off. */
	HumanizerStateChanged: []
	/**
	 * The server sent the player resource's player or team data; `playerResource.PlayerData`,
	 * `PlayerTeamData` and `RespawnPositions` hold it. Fires as the resource arrives too, before
	 * `PreEntityCreated` sets the global `PlayerResource`.
	 */
	PlayerResourceUpdated: [playerResource: CPlayerResource]
	/**
	 * `player`'s entry changed: it was made, its hero or team changed, or it was dropped
	 * (`IsValid` false) as its hero or the player resource went away. Also raised for every entry
	 * when a team data entity arrives or goes.
	 */
	PlayerCustomDataUpdated: [player: PlayerCustomData]
	/**
	 * `unit` began an attack swing, as its attack animation showed: `castPoint` is the seconds to
	 * its blow, rounded up to whole ticks, `animationNames` the activity names of that animation.
	 * `unit.IsAttacking` is true by then, except for a tower.
	 */
	AttackStarted: [unit: Unit, castPoint: number, animationNames: string[]]
	/**
	 * The swing `AttackStarted` reported for `unit` is over: `isCancelled` is false once its blow
	 * time has passed, true when it was cut short first (another animation, a stop or move order
	 * sent for the unit, a death). Not raised for a unit that is destroyed, nor when its target is
	 * destroyed while `unit.IsAttackReady`.
	 */
	AttackEnded: [unit: Unit, isCancelled: boolean]
	/**
	 * The server put `ability` into its cast point or took it out (`IsInAbilityPhase`);
	 * `IsInAbilityPhaseChangeTime` is the game time this arrived.
	 */
	AbilityPhaseChanged: [ability: Ability]
	/** The server changed `ability.ChannelStartTime`, which `IsChanneling` reads. */
	AbilityChannelingChanged: [ability: Ability]
	/**
	 * `abil.Level` changed: from the network, or for a hero out of sight from the game's
	 * `dota_player_learned_ability`, linked abilities included. Fires too, before
	 * `PreEntityCreated`, for a new ability that arrives above level 0.
	 */
	AbilityLevelChanged: [abil: Ability]
	/**
	 * The server sent a new cooldown of `ability`, or a new time until its next charge comes
	 * back. Fires for each value sent, not as `Cooldown` runs down between them.
	 */
	AbilityCooldownChanged: [ability: Ability]
	/**
	 * `ability.IsHidden` changed as the server sent it. Its owner gets `UnitAbilitiesChanged`, or
	 * `UnitItemsChanged` for an item, from within this event.
	 */
	AbilityHiddenChanged: [ability: Ability]
	/**
	 * The menu wrote its config: `config` is the whole document written. The next write reuses its
	 * branches, so read it and do not change it.
	 */
	MenuConfigChanged: [config: Record<string, unknown>]
	/**
	 * The SDK placed `entity` from what the server sent: `NetworkedPosition`, `VisualPosition` and
	 * their angles hold it. Raised for the entity's children with it, and for a new entity before
	 * `PreEntityCreated`.
	 */
	EntityPositionChanged: [entity: Entity]
	/**
	 * The unit state mask the server sends for `entity` changed; `UnitStateNetworked` holds it.
	 * Fires too, before `PreEntityCreated`, for a new unit that arrives with a mask other than 0.
	 */
	UnitStateChanged: [entity: Unit]
	/**
	 * A teleport the SDK follows began: `model` holds its caster, the ability, both ends and the
	 * channel time (`MaxDuration`, `RemainingTime`). Fires once more for Nature's Prophet's
	 * Teleportation when its destination shows; other later changes to `model` fire nothing.
	 */
	UnitPortalChanged: [model: UnitPortalData]
	/**
	 * The teleport `model` is over and its `IsValid` is false: it ended, was cut short
	 * (`IsCanceled`), or its caster died or was destroyed. `GameEnded` drops teleports without it.
	 */
	UnitPortalDestroyed: [model: UnitPortalData]
	/**
	 * A shop stock entry changed (`StockCount`, `StockTime` and the rest), or the game rules sent
	 * it for the first time.
	 */
	StockInfoChanged: [stock: StockInfo]
	/**
	 * The HUD moved: a reading of it found one of the panels `GUIInfo` follows moved, resized,
	 * shown or hidden, and `GUIInfo` has built its sections anew. The HUD is read every 250 ms,
	 * and every 25 ms for half a second after it may have moved. `HUDPanel.HasChanged` tells
	 * which panel moved.
	 */
	GUIChanged: []
}

interface NativeEventsMap {
	/**
	 * The game's UI state changed to `newState`; also raised once as the scripts start. The SDK
	 * keeps it as `GameState.UIState`.
	 */
	UIStateChanged: [newState: DOTAGameUIState]
	/**
	 * A move message is about to go out with no user command of the scripts queued for it. The
	 * host does not wait for the listeners: what one queues goes out with a later move. The SDK's
	 * humanizer answers it unless `ExecuteOrder.DisableHumanizer` is set.
	 */
	RequestUserCmd: []
	/**
	 * The Game Coordinator sent the matchmaking statistics: `msg` is their protobuf bytes. The
	 * SDK's listener raises `MatchmakingStatsUpdated` of `EventsSDK` with them parsed.
	 */
	MatchmakingStatsUpdated: [msg: ArrayBuffer]
	/**
	 * The Game Coordinator sent the account's rank of `rankType`, and it differs from the last one:
	 * `rankValue` and `rankData1` to `rankData3` as sent. Every rank held that is not all zeros
	 * comes again as the scripts start. `rankData4` is always undefined.
	 */
	RankData: [
		rankType: ERankType,
		rankValue: number,
		rankData1: number,
		rankData2: number,
		rankData3: number,
		rankData4: number
	]
	/**
	 * The Game Coordinator's data on every hero arrived: `obj` is an array of objects with a
	 * `hero_id` and its `hero_data_per_chunk`, one chunk per `rank_chunk` with its
	 * `talent_win_rates`, `hero_averages` (not an object when the chunk has none), `graph_data`
	 * and `week_data`. Also raised as the scripts start when the data is held already.
	 */
	DOTAFullHeroGlobalDataUpdated: [obj: unknown]
	/** The account's switch for sharing the changer's items as the server keeps it, and whether the server has said yet */
	ChangerShareEnabledChanged: [enabled: boolean, known: boolean]
	/** The players whose units the changer dresses in the loadouts they share, the whole set each time it changes */
	ChangerSharedPlayersChanged: [playerIDs: number[]]
	/**
	 * The items the changer has equipped, the whole set each time it changes, by class and slot;
	 * empty while the changer is off or its inventory is not built yet. Also raised as the scripts
	 * start.
	 */
	ChangerEquippedItemsChanged: [items: ChangerEquippedItem[]]
	/**
	 * The terrain the map shows, by definition (the loadout's, the default terrain's while nothing
	 * is equipped, or the one `ChangerSDK.SetTerrain` picked while the changer's inventory is not
	 * in), and whether that inventory is in, with the terrains the game has. Raised whenever the
	 * terrain or the inventory's state changes, an equip in the armory included, and as the scripts
	 * start. The map's ground follows the terrain at once; its lights and sky from its next load.
	 */
	ChangerTerrainChanged: [terrains: ChangerTerrain[], terrain: number, active: boolean]
	/**
	 * The players' table of a status report the server sent, one row per client it holds, as the
	 * `status` console command asks for it.
	 */
	ServerStatusReceived: [players: ServerStatusPlayer[]]
	/**
	 * A move message went out (Beta native only): its `hrtime`, whether the commands are the
	 * scripts' (false: the game's own) and the commands as the server decodes them.
	 */
	UserCmdSent: [time: number, own: boolean, commands: WireUserCmd[]]
	/**
	 * Orders went out in an ExecuteOrders message (Beta native only): its `hrtime`, the orders,
	 * and whether the game sent them rather than the scripts.
	 */
	OrdersSent: [time: number, orders: WireOrder[], fromGame: boolean]
}

/** A terrain the game has (`ChangerTerrainChanged`): the default one and those that replace the map. */
interface ChangerTerrain {
	/** The terrain's definition index. */
	readonly definition: number
	/** The terrain's name in items_game, in English. */
	readonly name: string
	/** Path of the terrain's inventory picture; "" when it names none. */
	readonly image: string
	/** The terrain the slot holds with nothing equipped: the map's own ground. */
	readonly isDefault: boolean
	/** A season's terrain, the ones Dota Plus hands out by the season. */
	readonly seasonal: boolean
}

/** An item the changer has on a loadout slot (`ChangerEquippedItemsChanged`). */
interface ChangerEquippedItem {
	/** The item's definition index. */
	readonly definition: number
	/**
	 * Whose loadout the slot is on: a hero ID, or 1000 for the slots the account fills for every
	 * hero (courier, wards).
	 */
	readonly classID: number
	/** The slot of the class's loadout. */
	readonly slot: number
	/** The item's name in items_game, in English; "" for a definition it lacks. */
	readonly name: string
}

/** A row of the server's status report (`ServerStatusReceived`). */
interface ServerStatusPlayer {
	/**
	 * The server's user id of the client, the `userid` of its `player_connect` game event: its slot,
	 * so its player controller is entity `userID + 1`.
	 */
	readonly userID: number
	/** The name as the server knows it. */
	readonly name: string
	/** "active", "spawning", "connecting", "reserved" or "challenging". */
	readonly state: string
	/** Seconds since the client connected; -1 for a bot and for a client without a net channel. */
	readonly connectedSeconds: number
	/** The server's latency to the client, in milliseconds; 0 for a bot. */
	readonly ping: number
	/** The client's packet loss as the server sees it, the larger of both directions, in percent. */
	readonly loss: number
	/** The client's data rate, in bytes a second. */
	readonly rate: number
	/** Whether the client is a bot rather than a player's connection. */
	readonly bot: boolean
}

/** A user command as the server decodes it from a move message (`UserCmdSent`). */
interface WireUserCmd {
	/** The tick the command was made for (`client_tick`). */
	readonly tick: number
	/** The cursor's x on the screen, 0..511. */
	readonly mouseX: number
	/** The cursor's y on the screen, 0..384. */
	readonly mouseY: number
	/** The x of the camera position the command carries, in whole world units. */
	readonly cameraX: number
	/** The y of the camera position the command carries, in whole world units. */
	readonly cameraY: number
	/** The world point under the cursor (crosshairtrace). */
	readonly underX: number
	/** The y of the world point under the cursor. */
	readonly underY: number
	/** The z of the world point under the cursor. */
	readonly underZ: number
	/** The entity under the cursor. */
	readonly weaponSelect: number
	/**
	 * The click behaviour (`clickbehavior`): the scripts' own commands send 2 with an attack or an
	 * attack-move, 8 with a patrol, 11 with a scan, 0 with any other order, and with none the
	 * value of the command before.
	 */
	readonly click: number
	/** The buttons held (buttons_pb.buttonstate1..3). */
	readonly buttons1: number
	/**
	 * The second button word (`buttonstate2`). The scripts' own commands put there the buttons
	 * that changed since the command before.
	 */
	readonly buttons2: number
	/** The third button word (`buttonstate3`); the scripts' own commands leave it 0. */
	readonly buttons3: number
	/** The command's `forwardmove`; the scripts' own commands send 0. */
	readonly forwardMove: number
	/** The command's `leftmove`; the scripts' own commands send 0. */
	readonly leftMove: number
	/** The command's `upmove`; the scripts' own commands send 0. */
	readonly upMove: number
	/** The view angles' pitch and yaw. */
	readonly pitch: number
	/** The yaw of the view angles, in degrees. */
	readonly yaw: number
	/** The command's `impulse` number; the scripts' own commands send 0. */
	readonly impulse: number
	/** The command's `cmd_flags`; the scripts' own commands leave them 0. */
	readonly cmdFlags: number
	/** How many subtick moves the command carries, and every one's button or-ed. */
	readonly subticks: number
	/** The buttons of all the command's subtick moves, or-ed together. */
	readonly subtickButtons: number
}

/** An order as it went out in an ExecuteOrders message (`OrdersSent`). */
interface WireOrder {
	/**
	 * The order's sequence number: the client numbers the orders it sends one after another, and
	 * an order sent again keeps its number.
	 */
	readonly sequence: number
	/** Its `dotaunitorder_t`. */
	readonly type: number
	/** The x of the point the order is given at. */
	readonly positionX: number
	/** The y of the point the order is given at. */
	readonly positionY: number
	/** The z of the point the order is given at. */
	readonly positionZ: number
	/** The target's entity index, -1 for none. */
	readonly target: number
	/** The ability's entity index, -1 for none. */
	readonly ability: number
	/** Whether the order was sent queued, as with Shift held. */
	readonly queue: boolean
	/** Whether this message sends it for the first time rather than again. */
	readonly firstSend: boolean
	/** The entity indices of the units the order is given to. */
	readonly issuers: number[]
}
