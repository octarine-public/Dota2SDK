// AUTO-GENERATED - do not edit.
/**
 * Where the game's HUD is on screen, read from Panorama rather than guessed.
 *
 * Every rectangle comes from the panel the game itself lays out, so resolution, HUD scale, a
 * flipped minimap, an extra-large minimap, a hero with six abilities or a courier with none all
 * report correctly with nothing to configure. A rectangle is undefined while the panel behind it
 * is gone or takes part in no layout — that is the signal to skip drawing, not a reason to fall
 * back on a guess.
 * @example
 * const inventory = GUIInfo.LowerHUD.MainInventorySlots[0]
 * if (inventory !== undefined) {
 * 	RendererSDK.OutlinedRect(inventory.pos1, inventory.Size)
 * }
 */
interface CGUIInfo {
	/** While true, {@link CGUIInfo.DebugDraw} runs every frame. False by default. */
	debugDraw: boolean
	/**
	 * The factor {@link CGUIInfo.ScaleWidthMenu} and {@link CGUIInfo.ScaleHeightMenu} multiply by:
	 * the menu's own scale setting, 1 at 100%.
	 */
	MenuScale: number
	/** The root of the HUD window, the entry point for any panel the SDK does not name. */
	get HUD(): HUDPanel
	/** The top bar: both teams' player slots, the scores, the clock and the event timers. */
	get TopBar(): CTopBar
	/** The minimap with the glyph and scan buttons and the Roshan and Tormentor timers. */
	get Minimap(): CMinimap
	/** The quickbuy, courier and stash block at the right of the lower HUD. */
	get Shop(): CShop
	/** The shop the game opens over the HUD. */
	get OpenShop(): COpenShop
	/** The shop the shopkeeper of a Dark Carnival match opens over the HUD. */
	get DarkCarnivalShop(): CDarkCarnivalShop
	/**
	 * The Dark Carnival affixes on the HUD: the pile of those waiting in the stash and the grid
	 * that puts one into a socket.
	 */
	get DarkCarnivalAffixes(): CDarkCarnivalAffixes
	/** The dialog of the Dark Carnival event NPC the player talks to, with a card per option. */
	get DarkCarnivalEventDialog(): CDarkCarnivalEventDialog
	/**
	 * The same section as {@link CGUIInfo.OpenShop}.
	 * @deprecated the game lays out one shop — read {@link CGUIInfo.OpenShop}.
	 */
	get OpenShopMini(): COpenShop
	/**
	 * The same section as {@link CGUIInfo.OpenShop}.
	 * @deprecated the game lays out one shop — read {@link CGUIInfo.OpenShop}.
	 */
	get OpenShopLarge(): COpenShop
	/** The hero selection screen: the roster header, its clock, and the pick and draft screens. */
	get PreGame(): CPreGame
	/** The scoreboard the game folds out over the HUD; its rectangles are undefined while shut. */
	get Scoreboard(): CScoreboard
	/** The lower HUD of the unit the game currently has selected. */
	get LowerHUD(): CLowerHUD
	/**
	 * True while the player keeps the minimap on the right-hand side: the game marks its HUD with
	 * the `HUDFlipped` class and mirrors the minimap and the lower HUD to the other side.
	 */
	get HUDFlipped(): boolean
	/**
	 * The root of any Panorama window, for panels outside the HUD.
	 * @example
	 * const dashboard = GUIInfo.Root(PanoramaWindow.Dashboard)
	 */
	Root(window: PanoramaWindow): HUDPanel
	/**
	 * A panel under the HUD reached by walking direct children — the cheap lookup, and the one
	 * to prefer whenever the layout is known.
	 * @example
	 * const chat = GUIInfo.Panel("HUDElements", "HudChat")
	 */
	Panel(...path: string[]): HUDPanel
	/**
	 * A panel under the HUD found by id at any depth. The lookup is cached, but the first one
	 * walks the whole window: prefer {@link CGUIInfo.Panel} where the path is known.
	 * @example
	 * const buffs = GUIInfo.Find("buffs")
	 */
	Find(id: string): HUDPanel
	/**
	 * Counts the times what {@link CGUIInfo.Contains} answers may have changed: the HUD laid out
	 * anew, the window resized, the shop or the stats panel opened or closed. While it holds, and the camera with it
	 * (`Source2SDK.Projection.ViewEpoch`), a point that stands still in the world is still under
	 * the HUD or still clear of it.
	 * @example
	 * if (this.checkedAt !== GUIInfo.Epoch) {
	 * 	this.checkedAt = GUIInfo.Epoch
	 * 	this.underHUD = GUIInfo.Contains(screen)
	 * }
	 */
	get Epoch(): number
	/**
	 * Watches what moves the HUD without a reading noticing it: the shop or the stats panel
	 * opening, another unit selected, the game's UI or rules state changing. Any of them has
	 * the passes read the HUD for a moment. Also draws the debug overlay from what the last
	 * reading found.
	 */
	OnDraw(): void
	/**
	 * Starts a reading of the HUD unless one is under way; the SDK calls it on every `Draw2D` pass.
	 * Every rectangle, and every panel state but {@link HUDPanel.Attribute}, is as of the last one.
	 * It reads every 250 ms, and every 25 ms for 500 ms after the HUD may have moved (a resize, a new
	 * selection, the shop or the scoreboard toggled) or while a panel waits for its first answer; one
	 * that finds a panel moved, shown or hidden hands out new sections and emits `GUIChanged`. The
	 * game answers for all panels at once where the host can, with no main-thread session taken.
	 */
	OnDraw2D(): void
	/** Drops every cached panel; the next readings look them up in the game's tree again. */
	Invalidate(): void
	/**
	 * Hands out new sections and bumps {@link CGUIInfo.Epoch}, then has the HUD read as often as
	 * every 25 ms for 500 ms; the SDK calls it on `WindowSizeChanged`. A script that keeps numbers
	 * worked out from a section, such as a size through {@link CGUIInfo.ScaleHeight} or a copied
	 * rectangle, can tell by either that they are due again.
	 */
	OnWindowSizeChanged(): void
	/**
	 * Paints a translucent box over the sections' rectangles: the hero selection screen's during
	 * player draft, loading, hero selection and strategy time, the rest of the HUD's otherwise.
	 */
	DebugDraw(): void
	/** How many abilities the game is showing for the selected unit. */
	GetVisibleAbilities(): number
	/**
	 * {@link CGUIInfo.GetVisibleAbilities}, whatever unit is passed.
	 * @deprecated the game lays out the abilities of the unit it has selected, so the argument
	 * cannot change the answer — read {@link CGUIInfo.GetVisibleAbilities}.
	 */
	GetVisibleAbilitiesForUnit(_ent?: Nullable<Entity>): number
	/**
	 * {@link CGUIInfo.LowerHUD}, whatever unit is passed.
	 * @deprecated the game lays out one lower HUD, for the unit it has selected, so the argument
	 * cannot change the answer — read {@link CGUIInfo.LowerHUD}.
	 */
	GetLowerHUDForUnit(_unit?: Nullable<Unit>): CLowerHUD
	/** True when the position falls on any part of the HUD that swallows a click. */
	Contains(position: Vector2): boolean
	/**
	 * True when `position`, in screen pixels, falls on the clock, {@link CTopBar.RadiantTeamScore},
	 * {@link CTopBar.DireTeamScore} or a hero portrait of the top bar.
	 */
	ContainsTopBar(position: Vector2): boolean
	/** True when `position`, in screen pixels, falls in {@link CLowerHUD.FullHUDContainer}. */
	ContainsLowerHUD(position: Vector2): boolean
	/** True when `position`, in screen pixels, falls in {@link CMinimap.FullHUDContainer}. */
	ContainsMiniMap(position: Vector2): boolean
	/**
	 * True while the shop is open and `position`, in screen pixels, falls on its item grid,
	 * header, guide, pinned items or combines strip, or on the stash or its take-all button; or
	 * while the Dark Carnival shop is open and it falls on that shop, its tab, its close button,
	 * the stash or its take-all button.
	 */
	ContainsShop(position: Vector2): boolean
	/**
	 * True when `position`, in screen pixels, falls on the shop button, the courier gold bar, the
	 * quickbuy strip, the sticky slot, the buyback protection toggle or the clear-quickbuy button.
	 */
	ContainsShopButtons(position: Vector2): boolean
	/**
	 * True while the scoreboard is open and `position`, in screen pixels, falls on
	 * {@link CScoreboard.Background}.
	 */
	ContainsScoreboard(position: Vector2): boolean
	/**
	 * True while ALT is held and `position`, in screen pixels, falls on
	 * {@link CTopBar.TimeOfDayTimeUntil}.
	 */
	ContainsTimeOfDayTimeUntil(position: Vector2): boolean
	/**
	 * What a width given for a 1080-high window is multiplied by on `screenSize`, the window by
	 * default: its height over 1080, with 1280x1024 counted as 960 high and 720x576 as 540.
	 */
	GetWidthScale(screenSize?: Vector2): number
	/**
	 * What a height given for a 1080-high window is multiplied by on `screenSize`, the window by
	 * default: its height over 1080.
	 */
	GetHeightScale(screenSize?: Vector2): number
	/**
	 * `w`, a width given for a 1080-high window, times {@link CGUIInfo.GetWidthScale} and rounded
	 * to whole pixels.
	 */
	ScaleWidth(w: number, screenSize?: Vector2): number
	/**
	 * `h`, a height given for a 1080-high window, times {@link CGUIInfo.GetHeightScale} and
	 * rounded to whole pixels.
	 */
	ScaleHeight(h: number, screenSize?: Vector2): number
	/**
	 * A new vector of `w` through {@link CGUIInfo.ScaleWidth} and `h` through
	 * {@link CGUIInfo.ScaleHeight}.
	 */
	ScaleVector(w: number, h: number, screenSize?: Vector2): Vector2
	/**
	 * `w` times {@link CGUIInfo.MenuScale}, through {@link CGUIInfo.ScaleWidth}: a size that grows
	 * with the menu's scale setting.
	 */
	ScaleWidthMenu(w: number, screenSize?: Vector2): number
	/**
	 * `h` times {@link CGUIInfo.MenuScale}, through {@link CGUIInfo.ScaleHeight}: a size that
	 * grows with the menu's scale setting.
	 */
	ScaleHeightMenu(h: number, screenSize?: Vector2): number
}
/** The SDK's {@link CGUIInfo}: where the parts of the game's HUD are on screen. */
declare const GUIInfo: CGUIInfo
