// AUTO-GENERATED - do not edit.
/**
 * What the SDK tracks about one neutral camp: its creeps, the units attacking it, whether it is
 * empty or being stacked. The SDK keeps one per `NeutralSpawner` in `NeutralSpawners`,
 * up to date from game events.
 */
declare class NeutralSpawnerBox {
	/** The camp's spawner entity. */
	public readonly Spawner: NeutralSpawner
	/**
	 * Units {@link Stack} sent walking, by `Index`, each for the time of its walk;
	 * {@link CanBeStack} is false for them meanwhile. Emptied when a game starts or ends.
	 */
	public static readonly Sleeper: GameSleeper
	/**
	 * Seconds into the current spawn interval: `GameRules.GameTime` modulo the convar
	 * `dota_neutral_spawn_interval` (60 when it is not found), rounded down to 0.1. Negative while
	 * `GameTime` is, 0 without game rules.
	 */
	public static get TimeLeft(): number
	/**
	 * Seconds to the next neutral spawn: the spawn interval less {@link TimeLeft}, rounded down
	 * to 0.1.
	 */
	public static get RemainingTime(): number
	/**
	 * The camp's neutral creeps the SDK has seen, those still waiting to spawn listed after the
	 * spawned ones. A creep leaves when it dies or is destroyed.
	 */
	public readonly Creeps: Creep[]
	/**
	 * The units {@link AttackStarted} counted, each once, since {@link PostDataUpdate} last reset
	 * the camp.
	 */
	public readonly Attackers: Unit[]
	/** The camp's kind, taken from the spawner when this box was made. */
	public readonly Type: NeutralSpawnerType
	/**
	 * The attacks {@link AttackStarted} counted since {@link PostDataUpdate} last reset the camp.
	 * From 5 on, `PostDataUpdate` works {@link IsEmpty} out on every update.
	 */
	public Hits: number
	/**
	 * Whether the SDK takes the camp to be empty, from how many of its creeps are alive and where,
	 * and from the wards and units at the camp: worked out by {@link PostDataUpdate} and
	 * {@link EntityPositionChanged}, false again once `PostDataUpdate` resets the camp.
	 */
	public IsEmpty: boolean
	/**
	 * Whether a stack of the camp is under way: set by {@link Stack}, false again once
	 * {@link PostDataUpdate} resets the camp.
	 */
	public IsStack: boolean
	/**
	 * `GameState.RawGameTime` of the last attack {@link AttackStarted} counted; 0 once
	 * {@link PostDataUpdate} resets the camp.
	 */
	public LastAttackTime: number
	/**
	 * The camp's gold: the mean of the minimum and maximum gold bounty of each creep of
	 * {@link Creeps} not waiting to spawn, rounded, summed. 0 once the spawner is destroyed.
	 */
	public TotalCreepAvgGold: number
	/**
	 * Whether the game is in progress and `GameRules.GameTime` is 61 or more; false without game
	 * rules.
	 */
	public get IsValidSpawner(): boolean
	/**
	 * The side whose jungle the camp is in, `NeutralSpawner.SpawnerTeam`: `Team.Radiant` while the
	 * spawner has no box.
	 */
	public get Team(): Team
	/** Whether {@link Team} is `GameState.LocalTeam`. */
	public get IsAlly(): boolean
	/** The spawner's position. */
	public get Position(): Vector3
	/**
	 * The point ahead of the spawner along its facing, `NeutralSpawner.Angles`: 1400 away for a
	 * large camp, 1700 for an ancient one, 1300 for the rest.
	 */
	public get EndPosition(): Vector3
	/** {@link NeutralSpawnBox.StackEnd} of the spawner's box; 0 while it has none. */
	public get StackEndTime(): number
	/** {@link NeutralSpawnBox.StackStart} of the spawner's box; 0 while it has none. */
	public get StackStartTime(): number
	/** The creeps of {@link Creeps} that are alive and spawned; a new array on each read. */
	public get ValidCreeps(): Creep[]
	/**
	 * The waves the local player's team knows to stand in the camp over its first one, by the
	 * server's own count (`TeamData.KnownCampStacks`): it grows the moment an ally stacks the camp,
	 * seen or not. 0 for a camp not stacked, or not known to be.
	 * @example
	 * const stacked = NeutralSpawners.filter(x => x.KnownStacks > 0)
	 */
	public get KnownStacks(): number
	/**
	 * Whether `position` is at the camp: inside its spawn box, or within the camp's reach of its
	 * spawner. The height is ignored.
	 * @example
	 * const camp = NeutralSpawners.find(x => x.Covers(hero.Position))
	 */
	public Covers(position: Vector3): boolean
	/**
	 * Whether `unit` can start a stack here: none is under way at the camp, `unit` is not in
	 * {@link Sleeper} and can move.
	 */
	public CanBeStack(unit: Unit): boolean
	/**
	 * One step of stacking the camp with `unit`. Until one of `creeps` targets `unit`, or a ranged
	 * attack of `unit` flies at one, only checks for that: the attack is the caller's to order.
	 * Then orders a move to `endPosition` and puts `unit` in {@link Sleeper} for the walk; within
	 * 100 of `endPosition` it attack-moves there, once a stack.
	 * @returns `false` when `unit` cannot attack or move, `true` otherwise.
	 */
	public Stack(unit: Unit, creeps: Creep[], endPosition: Vector3): boolean
	/**
	 * From {@link StackEndTime} on or from 5 {@link Hits}, sets {@link IsEmpty} to whether fewer
	 * than 2 {@link ValidCreeps} are left and none of them in the box. While {@link TimeLeft} is 0
	 * or less and the last attack is more than 7 s old, resets the camp: `Hits`, `IsEmpty`,
	 * `IsStack`, `LastAttackTime` and `Attackers`. The SDK calls it after every server update.
	 */
	public PostDataUpdate(): void
	/**
	 * For a ward, sets {@link IsEmpty} to whether it stands in the box with fewer than 2
	 * {@link ValidCreeps}. Another unit sets it to true while no stack is under way: within 85 of
	 * the spawner, or from {@link StackEndTime} on in the box, anywhere without one, or unseen
	 * within its attack range plus 100 of the spawner. The SDK calls it for a hero, non-neutral
	 * creep, spirit bear or ward at the camp while it is not empty.
	 */
	public EntityPositionChanged(entity: Unit): void
	/**
	 * Works {@link TotalCreepAvgGold} out again. The SDK calls it when a property of one of the
	 * camp's creeps changes.
	 */
	public UnitPropertyChanged(_entity: Creep): void
	/**
	 * Adds `entity` to {@link Creeps} unless it is there and works {@link TotalCreepAvgGold} out
	 * again. The SDK calls it for each neutral creep of the camp.
	 */
	public EntityCreated(entity: Creep): void
	/**
	 * Takes a creep out of {@link Creeps} and any unit out of {@link Attackers}. For a
	 * `NeutralSpawner`, empties both, zeroes {@link TotalCreepAvgGold} and takes this box out of
	 * `NeutralSpawners`.
	 */
	public EntityDestroyed(entity: NeutralSpawner | Unit): void
	/**
	 * Takes `unit` out of {@link Creeps} and works {@link TotalCreepAvgGold} out again. The SDK
	 * calls it when a creep of the camp dies.
	 */
	public LifeStateChanged(unit: Creep): void
	/**
	 * Writes the camp's name, hits, type, `IsEmpty`, `IsStack` and its counts of creeps and
	 * attackers at the spawner, and through `pSDK` draws a circle of radius 50 there and a line
	 * 50 wide to {@link EndPosition}. Nothing without a local hero or with the spawner off screen.
	 */
	public DrawDebug(pSDK: ParticlesSDK): void
	/**
	 * Adds `unit` to {@link Attackers} once, adds one to {@link Hits} and sets
	 * {@link LastAttackTime} to now. The SDK calls it when a hero or spirit bear starts an attack
	 * in the camp's box or within 600 of its spawner while the camp is not empty.
	 */
	public AttackStarted(unit: Unit): void
}
