// AUTO-GENERATED - do not edit.
/**
 * One player's row in a team data entity, `TeamData.DataTeam` by team slot: gold, net worth,
 * last hits, match stats, quick-buy slots and the suggestions the server sends.
 * `PlayerCustomData.DataTeamPlayer` finds a player's row. A getter answers 0, `0n`, `false` or
 * `[]` for a field the server has not sent, unless its own comment says otherwise.
 */
declare class DataTeamPlayer {
	/** The row's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** Whether auto-burst is on for the player's auto courier. */
	public get AutoCourierAutoBurst(): boolean
	/** Whether auto-deliver is on for the player's auto courier. */
	public get AutoCourierAutoDeliver(): boolean
	/** A delivery flag the server sends with the player's auto courier settings. */
	public get DeliverWhileVisibleOnly(): boolean
	/** Gold the player has earned in total. */
	public get TotalEarnedGold(): number
	/** Reliable gold the player holds now. */
	public get ReliableGold(): number
	/** Unreliable gold the player holds now. */
	public get UnreliableGold(): number
	/** The player's starting position, as a number. */
	public get StartingPosition(): number
	/** Experience the player has earned in total. */
	public get TotalEarnedXP(): number
	/** Shared gold the server counts for the player. */
	public get SharedGold(): number
	/** Gold the player has earned from hero kills. */
	public get HeroKillGold(): number
	/** Gold the player has earned from creep kills. */
	public get CreepKillGold(): number
	/** Gold the player has earned from buildings. */
	public get BuildingGold(): number
	/** Gold the server counts as earned by the player from other sources. */
	public get OtherGold(): number
	/** Comeback gold the server counts for the player. */
	public get ComebackGold(): number
	/** Gold the server counts for the player under creep denies. */
	public get CreepDenyGold(): number
	/** Teleport scrolls the player has bought. */
	public get TPScrollsPurchased(): number
	/** Income gold the server counts for the player. */
	public get IncomeGold(): number
	/** Gold the player has earned from Hand of Midas. */
	public get MidasGold(): number
	/** The player's net worth in gold. */
	public get NetWorth(): number
	/** Denies the player has made. */
	public get DenyCount(): number
	/** Last hits the player has made. */
	public get LastHitCount(): number
	/** The player's last-hit streak. */
	public get LastHitStreak(): number
	/** A last-hit multikill count the server sends for the player. */
	public get LastHitMultikill(): number
	/** How many creeps have died near the player. */
	public get NearbyCreepDeathCount(): number
	/** A deny count the server sends beside {@link DenyCount}. */
	public get ClaimedDenyCount(): number
	/** A miss count the server sends beside {@link MissCount}. */
	public get ClaimedMissCount(): number
	/** A miss count the server sends for the player. */
	public get MissCount(): number
	/** Hero ID the server sends as the player's possible pick, the id `UnitData.HeroID` holds. */
	public get PossibleHeroSelection(): number
	/**
	 * Game time in seconds at which the player's buyback cooldown ends, on the clock of
	 * `GameState.RawGameTime`.
	 */
	public get BuybackCooldownTime(): number
	/** A time the server sends for the player's buyback gold limit. */
	public get BuybackGoldLimitTime(): number
	/** A time the server sends for the player's buyback cost. */
	public get BuybackCostTime(): number
	/** A custom buyback cooldown the server sends for the player. */
	public get CustomBuybackCooldown(): number
	/** The stun total the server credits to the player. */
	public get Stuns(): number
	/** Healing the server credits to the player. */
	public get Healing(): number
	/** Towers the server credits the player with destroying. */
	public get TowerKills(): number
	/** Roshan kills the server credits to the player. */
	public get RoshanKills(): number
	/** Observer wards the player has placed. */
	public get ObserverWardsPlaced(): number
	/** Sentry wards the player has placed. */
	public get SentryWardsPlaced(): number
	/** Creeps the player has stacked. */
	public get CreepsStacked(): number
	/** Neutral camps the player has stacked. */
	public get CampsStacked(): number
	/** Runes the player has picked up. */
	public get RunePickups(): number
	/** Gold the player has spent on support. */
	public get GoldSpentOnSupport(): number
	/** Damage the server credits the player with dealing to heroes. */
	public get HeroDamage(): number
	/** Wards the player has bought. */
	public get WardsPurchased(): number
	/** Wards the player has destroyed. */
	public get WardsDestroyed(): number
	/**
	 * Entity handles of the items the server lists for the player, as
	 * `EntityManager.EntityByIndex` takes them.
	 */
	public get Items(): number[]
	/** A parity number the server sends with the row. */
	public get Parity(): number
	/**
	 * Always 0: the game sends no such field.
	 * @deprecated
	 */
	public get InventoryParent(): number
	/** Whether the server has the player's stash enabled. */
	public get StashEnabled(): boolean
	/** Whether the player has auto-mark for buy on (`m_bAutoMarkForBuy`); false until sent. */
	public get AutoMarkForBuy(): boolean
	/** Whether the player has the shop's buyback protection on; false until the server sends it. */
	public get BuybackProtectionEnabled(): boolean
	/**
	 * Handles of the units the player controls, which `EntityManager.EntityByIndex` resolves; empty
	 * until the server sends them.
	 */
	public get ControlledUnits(): number[]
	/**
	 * Entity handle the server sends as the player's transient cast item, as
	 * `EntityManager.EntityByIndex` takes it.
	 */
	public get TransientCastItem(): number
	/** Kill counts the server sends for the player, one per member of the opposing team. */
	public get KillsPerOpposingTeamMember(): number[]
	/**
	 * Ability ids the server suggests to the player, the ids `AbilityData.GetAbilityNameByID`
	 * takes; -1 in an empty slot.
	 */
	public get SuggestedAbilities(): number[]
	/** Weights the server sends with {@link SuggestedAbilities}. */
	public get SuggestedAbilityWeights(): number[]
	/**
	 * Ability ids of the items the server suggests to the player before the game, the ids
	 * `AbilityData.GetAbilityNameByID` takes.
	 */
	public get SuggestedPregameItems(): number[]
	/**
	 * Ability ids of the item sequence the server suggests to the player, the ids
	 * `AbilityData.GetAbilityNameByID` takes.
	 */
	public get SuggestedItemSequences(): number[]
	/** Hero IDs the server suggests to the player, the ids `UnitData.HeroID` holds. */
	public get SuggestedHeroes(): number[]
	/** Weights the server sends with {@link SuggestedHeroes}. */
	public get SuggestedHeroesWeights(): number[]
	/** Damage the player has taken, one entry per damage type, before reductions. */
	public get DamageByTypeReceivedPreReduction(): number[]
	/** Damage the player has taken, one entry per damage type, after reductions. */
	public get DamageByTypeReceivedPostReduction(): number[]
	/** Commands the player has issued. */
	public get CommandsIssued(): number
	/** Gold the player has spent on consumables. */
	public get GoldSpentOnConsumables(): number
	/** Gold the player has spent on items. */
	public get GoldSpentOnItems(): number
	/** Gold the player has spent on buybacks. */
	public get GoldSpentOnBuybacks(): number
	/** Gold the player has lost on deaths in total. */
	public get GoldLostToDeath(): number
	/** Whether the server marks the player as new. */
	public get IsNewPlayer(): boolean
	/** Whether the server marks the player as a guide. */
	public get IsGuidePlayer(): boolean
	/** The player's 64-bit Steam ID; `1n` until the server sends it. */
	public get PlayerSteamID(): bigint
	/** Smokes of Deceit the player has used. */
	public get SmokesUsed(): number
	/** Neutral item tokens the player has found. */
	public get NeutralTokensFound(): number
	/** Watchers the player has taken. */
	public get WatchersTaken(): number
	/** Lotuses the player has taken. */
	public get LotusesTaken(): number
	/** Tormentor kills the server credits to the player. */
	public get TormentorKills(): number
	/** Couriers the player has killed. */
	public get CourierKills(): number
	/** The facet key the server sends with {@link PossibleHeroSelection}. */
	public get PossibleHeroFacetSelection(): bigint
	/**
	 * The player's quick-buy slots, a new array on every read; empty until the server sends
	 * them.
	 */
	public get ItemSlots(): QuickBuySlot[]
}
