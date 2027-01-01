// AUTO-GENERATED - do not edit.
/**
 * The account's Dark Carnival progress the Game Coordinator keeps between games: blessing level,
 * currency, active blessings, bought heroes and what its quests count, with the requests that
 * change it. The blessing tree, the costs and the event's heroes are the game's event data. In a
 * match it reaches the game mode and sends the local player's shop requests. Use the
 * `DarkCarnivalSDK` instance. Octarine's statistics count difficulty as the game's ascension
 * level, from 0 (Clown), one below the lobby's; the requests convert it.
 * @example
 * EventsSDK.on("DarkCarnivalProgressChanged", () => {
 * 	const levels = DarkCarnivalSDK.AffordableLevels
 * 	if (levels !== 0) {
 * 		DarkCarnivalSDK.PurchaseLevels(levels)
 * 	}
 * })
 * DarkCarnivalSDK.Refresh()
 */
interface CDarkCarnival {
	/**
	 * Whether the progress came since the scripts started; until then the level and currency are
	 * 0 and nothing counts as active or bought.
	 */
	HasProgress: boolean
	/** The blessing level: blessing points the active blessings' costs share. */
	BlessingLevel: number
	/** The event's currency the account has to buy blessing levels and heroes with. */
	Currency: number
	/**
	 * The highest difficulty the account has unlocked: one above the ascension level its wins
	 * reached, the event's `event_game_difficulty_unlock_action`. Past `PuppetKing` every level
	 * is one of Insanity. 1 until the progress came.
	 */
	HighestDifficulty: number
	/**
	 * Whether the collected antiques and souvenirs came since the scripts started
	 * ({@link RefreshCollections}); until then none counts as collected.
	 */
	HasCollections: boolean
	/**
	 * Whether the server the client is connected to runs Dark Carnival, its `dark_carnival` addon:
	 * known from the server info, before any entity of the match, and false in the dashboard.
	 * @example
	 * if (GameState.IsConnected && !DarkCarnivalSDK.IsRunning) return
	 */
	get IsRunning(): boolean
	/** The game mode of the Dark Carnival match the client is in; `undefined` outside one. */
	get GameMode(): Nullable<DOTADarkCarnivalGameMode>
	/**
	 * The props of the match's pressure plates: four by the way out of each room, a step of the
	 * room until every hero stands on one. A hero on one has
	 * `modifier_dark_carnival_pressure_plate_standing`.
	 * @example
	 * const near = DarkCarnivalSDK.PressurePlates.filter(plate => plate.Distance2D(hero) < 1000)
	 */
	get PressurePlates(): readonly Entity[]
	/**
	 * The pressure plates of the battle sideshow's arena (`DarkCarnivalPlayerBattleArena`), a
	 * subset of `PressurePlates`: one at each corner of the arena, where each hero steps while the
	 * round is set up.
	 */
	get BattleArenaPlates(): readonly Entity[]
	/**
	 * The pressure plates of the mystery box sideshow's arena (`DarkCarnivalMysteryBox`), a subset
	 * of `PressurePlates`: the four rows of plates around its boxes, found from where the arena's
	 * map placed its plate triggers. Empty until the client has loaded that map.
	 */
	get MysteryBoxPlates(): readonly Entity[]
	/**
	 * Whether `unit` holds an item it took from a hero of `team`: each clown the final boss's boxes
	 * let out (`dark_carnival_cogliacci_the_box_summons`) carries a copy of what it took, while the
	 * hero's own item stays muted (`Item.IsMuted`) under
	 * `modifier_dark_carnival_cogliacci_stolen_items` until that clown dies.
	 */
	Steals(unit: Unit, team: Team): boolean
	/**
	 * Where the arrow to the room's way out points once the way opens; `undefined` while the game
	 * shows none.
	 */
	get AirlockArrow(): Nullable<Vector3>
	/**
	 * The arrows the game shows the local player to say where to go next, newest last: through a
	 * corridor, to a room's way out or to what a room asks of the party; empty while it shows none.
	 */
	get DirectionHints(): readonly DarkCarnivalDirectionHint[]
	/**
	 * The drops falling on the arena of the rolling globe sideshow while it runs, oldest first;
	 * empty at any other time.
	 * @example
	 * const bombs = DarkCarnivalSDK.RollingGlobeDrops.filter(
	 * 	drop => drop.Kind === EDarkCarnivalRollingGlobeDrop.Bomb
	 * )
	 */
	get RollingGlobeDrops(): readonly DarkCarnivalRollingGlobeDrop[]
	/**
	 * The gust blowing over the arena of the rolling globe sideshow; `undefined` while none blows.
	 * @example
	 * const wind = DarkCarnivalSDK.RollingGlobeWind
	 * const push = wind?.VelocityAt(GameState.RawGameTime)
	 */
	get RollingGlobeWind(): Nullable<DarkCarnivalRollingGlobeWind>
	/**
	 * What flies along the ropes of the tightrope sideshow while it runs, oldest first; empty at
	 * any other time.
	 * @example
	 * const pickups = DarkCarnivalSDK.TightRopeObjects.filter(
	 * 	object => object.Kind !== EDarkCarnivalTightRopeObject.Dagger
	 * )
	 */
	get TightRopeObjects(): readonly DarkCarnivalTightRopeObject[]
	/**
	 * The coins, tomes and the life lying on the track of the unicycle race sideshow while it
	 * runs: thinkers under `modifier_dark_carnival_unicycle_race_drop`, picked up within
	 * `DarkCarnivalUnicycleRace.PickupRadius`; {@link UnicycleRaceDropKind} tells which is which.
	 * Empty at any other time.
	 * @example
	 * const near = DarkCarnivalSDK.UnicycleRaceLoot.filter(drop => drop.Distance2D(hero) < 500)
	 */
	get UnicycleRaceLoot(): readonly Entity[]
	/**
	 * What a drop of {@link UnicycleRaceLoot} is; `undefined` until the client has its particle.
	 * @example
	 * const worth = DarkCarnivalSDK.UnicycleRaceLoot.filter(
	 * 	drop => DarkCarnivalSDK.UnicycleRaceDropKind(drop) !== EDarkCarnivalUnicycleRaceDrop.Coin
	 * )
	 */
	UnicycleRaceDropKind(drop: Entity): Nullable<EDarkCarnivalUnicycleRaceDrop>
	/**
	 * The bananas lying on the track of the unicycle race sideshow while it runs: a rider within
	 * `DarkCarnivalUnicycleRace.BananaRadius` of one slips and is stunned. Empty at any other time.
	 */
	get UnicycleRaceBananas(): readonly Entity[]
	/**
	 * The bananas riders toss onto the track of the unicycle race sideshow (`unicycle_race_bananas`):
	 * thinkers under `modifier_dark_carnival_unicycle_race_banana`, where each comes down. A rider
	 * within `DarkCarnivalUnicycleRace.TossedBananaRadius` of one slips and is stunned. Empty at any
	 * other time.
	 */
	get UnicycleRaceTossedBananas(): readonly Entity[]
	/**
	 * The unicycles of the unicycle race sideshow while it runs (`npc_dota_ringmaster_unicycle`,
	 * under `modifier_dark_carnival_unicycle_race_unicycle`): they wait on the start spots while the
	 * round is set up, and a hero who walks onto one mounts it; a ridden one moves with its rider.
	 * Empty at any other time.
	 */
	get UnicycleRaceUnicycles(): readonly Entity[]
	/** The local player's state in the match; `undefined` outside one. */
	get LocalPlayerData(): Nullable<DarkCarnivalPlayerData>
	/** Every node of the blessing tree. */
	get Blessings(): readonly DarkCarnivalBlessing[]
	/** The heroes the event is played with. */
	get Heroes(): readonly DarkCarnivalHero[]
	/**
	 * The rounds of a run from the starting room on, indexed by
	 * `DOTADarkCarnivalGameMode.RoundNumber`.
	 */
	get Rounds(): readonly DarkCarnivalRound[]
	/**
	 * The encounter whose `ID` is `id`, as `DOTADarkCarnivalGameMode.EncounterID` gives it;
	 * `undefined` for an ID the game's encounter data does not hold.
	 */
	EncounterByID(id: number): Nullable<DarkCarnivalEncounter>
	/**
	 * The weight a reroll of the shop gives an item the player cannot afford, as a share of the
	 * weight of one it can, from the game mode's data (`m_flNotAffordableRerollWeightMultiplier`).
	 */
	get NotAffordableRerollWeight(): number
	/**
	 * The longest the airlock's countdown runs while `off` heroes of the party are off its plates,
	 * in seconds, from the game mode's data (`m_vecAirlockButtonTimerDurations`): 0 once all of
	 * them stand, Infinity while too many are off for it to start.
	 */
	AirlockCountdown(off: number): number
	/**
	 * Seconds left on the airlock's countdown when the game starts warning of it, from the game
	 * mode's data (`m_nAirlockButtonTimerWarningSeconds`).
	 */
	get AirlockCountdownWarning(): number
	/**
	 * How many seconds a revived hero stays invulnerable, from the game mode's data
	 * (`m_flPlayerRespawnInvulnerabilityTime`).
	 */
	get RespawnInvulnerabilityTime(): number
	/**
	 * What a reroll of the shop after round `round` costs by the game mode's data when the player
	 * has bought `rerolls` before it (`DarkCarnivalPlayerData.RerollsPurchased`): the round's
	 * `RerollBaseCost`, plus `m_nRerollEscalatingCost` per reroll and `m_nRerollQuadraticCost` per
	 * reroll squared. The player's own discounts are not in it.
	 */
	RerollCost(round: number, rerolls: number): number
	/** The heroes that are picked only once bought. */
	get HeroUnlocks(): readonly DarkCarnivalHeroUnlock[]
	/** The blessings the account has active. */
	get ActiveBlessings(): ReadonlySet<DarkCarnivalBlessing>
	/** The highest blessing level the account can reach. */
	get MaxBlessingLevel(): number
	/** How many blessing levels {@link Currency} buys at once, up to {@link MaxBlessingLevel}. */
	get AffordableLevels(): number
	/** The currency the blessing level after `level` costs. */
	LevelCost(level?: number): number
	/** The blessing the Game Coordinator knows by `id`, `undefined` for none. */
	GetBlessing(id: number): Nullable<DarkCarnivalBlessing>
	/**
	 * Whether `blessings` can be active together with `points` blessing points: their costs fit
	 * and each one is reached from a start node through the others.
	 */
	CanActivate(blessings: readonly DarkCarnivalBlessing[], points?: number): boolean
	/** The event's hero named `heroName` (`npc_dota_hero_kez`), `undefined` for none. */
	GetHero(heroName: string): Nullable<DarkCarnivalHero>
	/**
	 * Whether the hero named `heroName` (`npc_dota_hero_kez`) can be picked: the event's, and free
	 * or bought.
	 */
	CanPickHero(heroName: string): boolean
	/** Whether the account bought `unlock`'s hero. */
	IsBought(unlock: DarkCarnivalHeroUnlock): boolean
	/**
	 * Whether the account has a win with the hero named `heroName` (`npc_dota_hero_kez`) that the
	 * event's quest to win with every hero counts: one at {@link HeroWinDifficulty} or above. False
	 * for every hero until the progress came ({@link Refresh}).
	 */
	HasWonWith(heroName: string): boolean
	/**
	 * Percent more the spells of the match's bosses deal at its difficulty: a share of
	 * `m_flAscensionBonusDamagePerLevel` for each ascension level from
	 * `m_nAscensionReducedScalingStartLevel` on. No other enemy's spells get any: what grows
	 * with the difficulty there is the attack damage they are counted from.
	 */
	get BossSpellAmplification(): number
	/**
	 * The lowest difficulty (`GameRules.CustomGameDifficulty`) a win counts at for
	 * {@link HasWonWith}.
	 */
	get HeroWinDifficulty(): number
	/** The antiques the event's quest to build different ones counts. */
	get Antiques(): readonly DarkCarnivalAntique[]
	/** How many different {@link Antiques} that quest asks for. */
	get AntiqueGoal(): number
	/**
	 * The item names of the souvenirs of every hero of the event, which its quest to collect them
	 * all counts.
	 */
	get Souvenirs(): ReadonlySet<string>
	/**
	 * The icon of the event's item `name`, such as one of {@link Souvenirs}, looked up in the
	 * game's files at every call. Known in the dashboard too, where `AbilityData` holds none of the
	 * event's items.
	 */
	ItemTexture(name: string): string
	/**
	 * Gives the menu the English and Russian names of {@link Heroes}, {@link Antiques},
	 * {@link Souvenirs} and the paths of {@link Blessings}, a while after the call: the files are
	 * read off the script thread. A match gives them as it loads, so only a menu that lists them in
	 * the dashboard asks for them.
	 * @example
	 * if (!GameState.IsConnected) {
	 * 	DarkCarnivalSDK.LoadNames()
	 * }
	 */
	LoadNames(): void
	/**
	 * Whether the event's quests already count the antique or souvenir named `itemName` as the
	 * account's. False for every one until the collections came ({@link RefreshCollections}).
	 * @example
	 * const left = DarkCarnivalSDK.Antiques.filter(
	 * 	antique => !DarkCarnivalSDK.HasCollected(antique.Name)
	 * )
	 */
	HasCollected(itemName: string): boolean
	/**
	 * The difficulties the client's play menu has picked for the next search, as a mask of
	 * {@link DifficultyMask}s; 0n while none is picked.
	 */
	get Difficulties(): bigint
	/**
	 * The bit of the difficulty `level` (`EDarkCarnivalDifficulty`, `GameRules.CustomGameDifficulty`)
	 * in a mask of difficulties, for a level from 1 to 128: `1n << (level - 1)`.
	 * @example
	 * DarkCarnivalSDK.FindMatch(
	 * 	DarkCarnivalSDK.DifficultyMask(EDarkCarnivalDifficulty.Clown) |
	 * 		DarkCarnivalSDK.DifficultyMask(EDarkCarnivalDifficulty.Joker)
	 * )
	 */
	DifficultyMask(level: number): bigint
	/**
	 * The difficulties from `level` to the highest a search can ask for, as a mask of
	 * {@link DifficultyMask}s: `DifficultiesFrom(EDarkCarnivalDifficulty.Insanity)` is every
	 * level of Insanity.
	 */
	DifficultiesFrom(level: number): bigint
	/**
	 * The difficulties the account has not unlocked yet, those above {@link HighestDifficulty}, as
	 * a mask of {@link DifficultyMask}s; 0n until the progress came ({@link Refresh}). The Game
	 * Coordinator refuses a search that asks for one of them
	 * (`EStartFindingMatchResult.DifficultyNotUnlocked`).
	 * @example
	 * DarkCarnivalSDK.FindMatch(picked & ~DarkCarnivalSDK.LockedDifficulties)
	 */
	get LockedDifficulties(): bigint
	/**
	 * Starts finding a Dark Carnival match at the difficulties of the mask `difficulties`, by
	 * default those the client's play menu has picked; `MatchFindingAnswered` brings the Game
	 * Coordinator's answer.
	 */
	FindMatch(difficulties?: bigint): void
	/**
	 * Asks Octarine's statistics how every hero does in Dark Carnival runs at `difficulty`
	 * (`GameRules.CustomGameDifficulty`), -1 for every difficulty: its runs, win rate and pick rate,
	 * as the server's JSON; "" when there is none or the client cannot ask.
	 * @example
	 * const json = await DarkCarnivalSDK.RequestHeroes(GameRules?.CustomGameDifficulty ?? -1)
	 */
	RequestHeroes(difficulty?: number): Promise<string>
	/**
	 * Asks Octarine's statistics what the players of the hero `heroID` end Dark Carnival runs holding
	 * at `difficulty`, -1 for every difficulty: items, souvenirs, affixes and ability levels with how
	 * well each did, as the server's JSON; "" when there is none or the client cannot ask.
	 * @example
	 * const json = await DarkCarnivalSDK.RequestHeroBuild(hero.HeroID, GameRules?.CustomGameDifficulty ?? -1)
	 */
	RequestHeroBuild(heroID: number, difficulty?: number): Promise<string>
	/**
	 * The hero cards of the Dark Carnival's blessings page in the dashboard, by the hero each
	 * shows; empty while the page is not built. A script's own panels go under a card. The same map
	 * comes back until the cards change. Main thread only.
	 */
	get BlessingsHeroCards(): ReadonlyMap<number, Panel>
	/**
	 * The Dark Carnival's blessings page in the dashboard, which a script's own panels beside the
	 * tree go under; undefined while the page is not built. Main thread only.
	 */
	get BlessingsPage(): Nullable<Panel>
	/**
	 * Reads into `out` the blessings the blessings page shows as taken: the player's edits, which the
	 * page sends to the Game Coordinator only as it closes, so they can differ from
	 * {@link ActiveBlessings}. False while the page is not on screen. Main thread only.
	 */
	ReadPageBlessings(out: Set<DarkCarnivalBlessing>): boolean
	/**
	 * Sets the blessings page to `blessings` as the player's clicks do: it clears its tree, takes
	 * them in order, each after the ones its path needs, and saves them as it closes. False while
	 * the page is not on screen. Main thread only.
	 */
	TakeOnPage(blessings: readonly DarkCarnivalBlessing[]): boolean
	/**
	 * The cards of the hero selection grid a Dark Carnival match picks from, by the hero each
	 * shows: the panel over the hero's image a script's own panels go under. Empty while the grid
	 * is not built. The same map comes back until the cards change. Main thread only.
	 */
	get PickHeroCards(): ReadonlyMap<number, Panel>
	/**
	 * Asks the Game Coordinator for the progress; `DarkCarnivalProgressChanged` fires as it comes.
	 * False while the account is not known yet.
	 */
	Refresh(): boolean
	/**
	 * Asks the Game Coordinator which antiques and souvenirs the account has collected;
	 * `DarkCarnivalCollectionsChanged` fires as they come.
	 */
	RefreshCollections(): void
	/**
	 * Buys `count` blessing levels above {@link BlessingLevel}; the answer comes as
	 * `DarkCarnivalLevelsPurchased`.
	 */
	PurchaseLevels(count: number): void
	/**
	 * Makes `blessings` the active ones; the answer comes as `DarkCarnivalBlessingsSaved`.
	 * {@link CanActivate} checks them against the tree's rules first.
	 */
	SaveBlessings(blessings: readonly DarkCarnivalBlessing[]): void
	/**
	 * Buys `unlock`'s hero; the answer comes as `DarkCarnivalHeroUnlocked`. False while its hero
	 * ID is not known.
	 */
	UnlockHero(unlock: DarkCarnivalHeroUnlock): boolean
	/**
	 * The affix named `name` (`DarkCarnivalShopItem.AffixName`, or the `ItemName` of an enchantment
	 * scroll); `undefined` for a name the game's data does not define.
	 * @example
	 * const affix = DarkCarnivalSDK.GetAffix(offer.AffixName ?? "")
	 * const gold = affix?.GoldCost(offer.AffixLevel) ?? 0
	 */
	GetAffix(name: string): Nullable<DarkCarnivalAffix>
	/** Opens the local player's shop. */
	OpenShop(): void
	/**
	 * Buys component `component` of slot `slot` of the local player's shop
	 * (`DarkCarnivalPlayerData.ShopItems`). False when there is no such component.
	 */
	BuyShopItem(slot: number, component: number): boolean
	/**
	 * Buys recipe `index` of `DarkCarnivalPlayerData.Recipes`, which builds its item, as the
	 * shop's own button does: by the recipe alone, named by no slot or component. False when
	 * there is no such recipe.
	 */
	BuyRecipe(index: number): boolean
	/**
	 * Buys the recipe of slot `slot`'s item (`DarkCarnivalPlayerData.ShopItems`) once no component
	 * of it is left to buy, as the card's own button does: by the item, named by no slot or
	 * component. A slot rolled with every component already in the inventory shows its recipe
	 * there and nowhere in `DarkCarnivalPlayerData.Recipes`. False when the item is bought, takes
	 * no recipe, or a component is still for sale.
	 */
	BuyShopItemRecipe(slot: number): boolean
	/** Rolls new items into the local player's shop for `DarkCarnivalPlayerData.RerollCost`. */
	RerollShop(): void
	/** Pins slot `slot` of the local player's shop, or unpins a pinned one. */
	ToggleShopItemLock(slot: number): void
	/** Buys the local player a life. */
	PurchaseLife(): void
	/**
	 * Closes the notice of the gold the game took to buy the local player a life
	 * (`DarkCarnivalPlayerData.AutoReviveGoldCharged`), as its button does.
	 */
	DismissAutoReviveNotice(): void
	/**
	 * Buys scroll `index` of `DarkCarnivalPlayerData.EnchantmentScrollOffers`; its affix waits in
	 * `DarkCarnivalAffixManager.StashedItems` until {@link MoveAffix} puts it into a socket.
	 */
	PurchaseEnchantmentScroll(index: number): void
	/** Buys offer `index` of `DarkCarnivalPlayerData.LimitedTimeOffers`. */
	PurchaseLimitedTimeOffer(index: number): void
	/**
	 * Puts `affix` into socket `socket` of `item`, the socket's index in
	 * `DarkCarnivalItemSockets.AffixHandles`, and closes the game's socket picker as a click on a
	 * socket does.
	 */
	MoveAffix(affix: Item, item: Item, socket: number): void
	/**
	 * Whether item `name` is an Augment Upgrader, one of the game mode's
	 * `m_LimitedTimeOfferAugmentUpgraders` a limited-time offer sells: used on a socketed affix
	 * ({@link UseSocketTool}), it raises the affix's level.
	 */
	IsAugmentUpgrader(name: string): boolean
	/**
	 * Whether item `name` is an Augment Cleanser, one of the game mode's
	 * `m_LimitedTimeOfferAugmentCleansers` a limited-time offer sells: used on a socketed affix
	 * ({@link UseSocketTool}), it takes off the eldritch affix the affix carries beside its own
	 * (`item_dark_carnival_affix.EldritchAffixID`), and destroys an eldritch affix of its own
	 * (`DarkCarnivalAffix.IsEldritch`).
	 */
	IsAugmentCleanser(name: string): boolean
	/**
	 * Uses `tool`, an Augment Extractor, Upgrader, Duplicator or Cleanser waiting in
	 * `DarkCarnivalAffixManager.StashedItems`, on the affix in socket `socket` of `item`, the
	 * socket's index in `DarkCarnivalItemSockets.AffixHandles`, as dropping the tool on the socket
	 * does.
	 * @example
	 * DarkCarnivalSDK.UseSocketTool(upgrader, blink, 0)
	 */
	UseSocketTool(tool: Item, item: Item, socket: number): void
	/**
	 * Takes option `option` of `npc`, its index in the local player's
	 * `DarkCarnivalEventNPC.GetPlayerOptions`; the answer comes as `DarkCarnivalEventNPCResponded`.
	 * The dialog has to be open (`DarkCarnivalEventNPCInteracted`). False when there is no such
	 * option.
	 */
	PickEventOption(npc: DarkCarnivalEventNPC, option: number): boolean
}
/** The account's Dark Carnival progress: the one {@link CDarkCarnival}. */
declare const DarkCarnivalSDK: CDarkCarnival
