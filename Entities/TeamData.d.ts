// AUTO-GENERATED - do not edit.
/**
 * A team's data entity: its players' rows ({@link DataTeam}), ward and lane suggestions, Roshan's
 * phase, an NPC visibility mask, and which of the map's trees stand (`Tree.TreeActiveMask`).
 * `PlayerCustomData` reads a player's row from it.
 */
declare class TeamData extends Entity {
	/**
	 * One row per player of the team, by team slot: gold, net worth, last hits, quick-buy slots
	 * and the like. A new array on each update.
	 */
	public DataTeam: DataTeamPlayer[]
	/**
	 * Trees of the map given another model: each gives a tree's binary object ID and a model name.
	 * A new array on each update.
	 */
	public WorldTreeModelReplacements: TreeModelReplacement[]
	/**
	 * The stacked camps the team knows of. The server adds to a camp's count the moment one of the
	 * team stacks it, seen or not, and otherwise brings it up to date while the team sees the camp.
	 * A new array on each update.
	 */
	public KnownCampStacks: NeutralCampStacks[]
	/** The kind of the next power rune; `DOTA_RUNE_INVALID` until the server sends it. */
	public readonly NextPowerRuneType: DOTA_RUNES
	/** Index of the spot the next power rune spawns at; -1 until the server sends it. */
	public readonly NextPowerRuneSpawnIndex: number
	/** Points, x and y, the server sends the team as desired ward placements. */
	public readonly DesiredWardPlacement: Vector2[]
	/** Points, x and y, the server sends the team as possible ward placements. */
	public readonly PossibleWardPlacement: Vector2[]
	/** Starting positions of the enemy team, as numbers the server sends. */
	public readonly EnemyStartingPosition: number[]
	/**
	 * Hero ID of the hero the team's captain inspected, as the server sends it; 0 until it
	 * does.
	 */
	public readonly CaptainInspectedHeroID = 0
	/** Weights the server sends with the team's ward suggestions. */
	public readonly SuggestedWardWeights: number[]
	/** Indexes the server sends as the team's suggested ward spots. */
	public readonly SuggestedWardIndexes: number[]
	/** The team's lane suggestions, as numbers the server sends. */
	public readonly SuggestedLanes: number[]
	/** Weights the server sends with the team's lane suggestions. */
	public readonly SuggestedLaneWeights: number[]
	/** Roam flags the server sends with the team's lane suggestions. */
	public readonly SuggestedLaneRoam: boolean[]
	/** Jungle flags the server sends with the team's lane suggestions. */
	public readonly SuggestedLaneJungle: boolean[]
	/** Ability IDs of the neutral items the server lists as consumed by the team. */
	public readonly NeutralItemsConsumed: number[]
	/** Entity handles the server lists as the camps the team knows to be clear. */
	public readonly KnownClearCamps: number[]
	/** When {@link RoshanPhase} ends, as the server sends it; 0 until it does. */
	public readonly RoshanPhaseEndTime: number
	/** When {@link RoshanPhase} began, as the server sends it; 0 until it does. */
	public readonly RoshanPhaseStartTime: number
	/** Hero ID of the hero carrying the Aegis, as the server sends it; 0 until it does. */
	public readonly AegisHolderHeroID: number
	/**
	 * The NPC visibility mask the server sends the team: one bit per entity index, in 64-bit
	 * words, which `Unit.IsNpcVisibleState` tests. Each arrival sets every unit's
	 * `IsVisibleState` and fires `UnitVisibleStateChanged`.
	 */
	public NPCVisibleState: bigint[]
	/** Roshan's spawn phase; `ROSHAN_SPAWN_PHASE_ALIVE` until the server sends one. */
	public RoshanPhase: ERoshanSpawnPhase
	/**
	 * The Aegis of the Immortal Roshan dropped last; `undefined` while there is none or this client
	 * has no entity for it.
	 */
	public get AegisItem(): Nullable<Item>
	/**
	 * The unit carrying the Aegis; `undefined` while no one does or this client has no entity for
	 * it ({@link AegisHolderHeroID} still names the hero).
	 */
	public get AegisHolder(): Nullable<Unit>
	/**
	 * The spot the next power rune spawns at; `undefined` until the server names one or while
	 * this client has no entity for it.
	 */
	public get NextPowerRuneSpawner(): Nullable<RuneSpawner>
	/**
	 * What `JSON.stringify` writes for the entity: `Team`, {@link DataTeam},
	 * {@link WorldTreeModelReplacements}, {@link DesiredWardPlacement},
	 * {@link EnemyStartingPosition}, {@link CaptainInspectedHeroID}, the suggested wards and lanes
	 * and {@link NeutralItemsConsumed}.
	 */
	public toJSON(): {
		Team: Team
		DataTeam: DataTeamPlayer[]
		WorldTreeModelReplacements: TreeModelReplacement[]
		DesiredWardPlacement: Vector2[]
		EnemyStartingPosition: number[]
		CaptainInspectedHeroID: number
		SuggestedWardWeights: number[]
		SuggestedWardIndexes: number[]
		SuggestedLanes: number[]
		SuggestedLaneWeights: number[]
		SuggestedLaneRoam: boolean[]
		SuggestedLaneJungle: boolean[]
		NeutralItemsConsumed: number[]
	}
}
