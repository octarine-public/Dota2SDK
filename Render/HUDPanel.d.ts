// AUTO-GENERATED - do not edit.
/**
 * How a {@link HUDPanel} finds its panel: as the root of a Panorama window, as the direct child
 * with an id, as the child at an index, or as a descendant with an id at any depth.
 */
type PanelLookup = PanelLookup.WindowRoot | PanelLookup.Child | PanelLookup.ChildIndex | PanelLookup.Descendant
declare namespace PanelLookup {
	type WindowRoot = 0
	type Child = 1
	type ChildIndex = 2
	type Descendant = 3
}
/**
 * A live reference to one Panorama panel, resolved lazily and kept across frames.
 *
 * The reference is what you hold onto; the panel behind it may come and go. Asking for
 * {@link HUDPanel.Rect} measures it against the game's own layout, so every number is the one
 * the game laid out at the last reading — nothing is guessed from the screen resolution.
 * @example
 * const slot = GUIInfo.HUD.Path("Hud", "HUDElements", "lower_hud").Descendant("inventory_slot_0")
 * const rect = slot.Rect
 * if (rect !== undefined) {
 * 	RendererSDK.OutlinedRect(rect.pos1, rect.Size)
 * }
 */
declare class HUDPanel {
	/**
	 * Made by {@link CPanelTree.Root} and by a panel's own lookups, which cache what they make. A
	 * script gets its references from `GUIInfo` and from the lookups of a panel it holds, such as
	 * {@link HUDPanel.Child}.
	 */
	constructor(tree: CPanelTree, parent: Nullable<HUDPanel>, lookup: PanelLookup, id: string, index: number)
	/** True while the game holds a panel for this reference. */
	public get IsValid(): boolean
	/**
	 * The id the game gave the panel, empty while it has none or is gone. Some ids carry state: a
	 * top bar slot's ends in `Player-1` while no player is in it.
	 *
	 * The id is read from the game only once something has asked for it, so the first ask reads
	 * empty until a later reading of the HUD.
	 */
	public get Id(): string
	/**
	 * True while the panel and every panel above it are visible, as of the last reading; false
	 * while it is gone or takes part in no layout. A hidden panel can stay laid out and keep its
	 * {@link HUDPanel.Rect}, and this is what tells it from a shown one.
	 */
	public get IsVisible(): boolean
	/** True while the panel takes part in layout, whether or not it is visible. */
	public get IsLaidOut(): boolean
	/**
	 * True when the last reading's measurement differs from the one before it — the panel moved,
	 * resized, or came into or went out of layout.
	 *
	 * It answers for the last reading. GUIInfo reads the HUD whenever something says it may have
	 * moved, and a few times a second otherwise.
	 * @example
	 * if (GUIInfo.HUD.Descendant("inventory").HasChanged) { rebuildOverlay() }
	 */
	public get HasChanged(): boolean
	/**
	 * The panel's layout rectangle in screen pixels as of the last reading of the HUD, or undefined
	 * while the panel is gone or takes part in no layout. A hidden panel can still have one:
	 * {@link HUDPanel.IsVisible} tells whether it is shown. A reference made outside a reading
	 * has none until the next one.
	 *
	 * The same instance is rewritten at every reading: `Clone()` it to keep or change it.
	 */
	public get Rect(): Nullable<Rectangle>
	/**
	 * How many children the panel currently has, 0 while it is gone. Read only for a panel
	 * something has asked about, like {@link HUDPanel.Id}: a first ask made outside a reading
	 * reads 0 until the next one.
	 */
	public get ChildCount(): number
	/**
	 * A reference to the direct child with this id. The reference is cached, so asking twice
	 * hands back the same instance and costs nothing.
	 * @example
	 * const abilities = center.Child("AbilitiesAndStatBranch")
	 */
	public Child(id: string): HUDPanel
	/**
	 * A reference to the child at this index, for panels whose id does not single them out: every
	 * empty top bar slot's id ends in `Player-1`.
	 * @example
	 * const slot = playersContainer.ChildAt(2)
	 */
	public ChildAt(index: number): HUDPanel
	/**
	 * A reference to a descendant at any depth. Prefer {@link HUDPanel.Path} where the layout is
	 * known: a direct child lookup costs well under a microsecond, while this walks the subtree.
	 * @example
	 * const tp = hud.Descendant("inventory_tpscroll_slot")
	 */
	public Descendant(id: string): HUDPanel
	/**
	 * A reference reached by walking direct children in order — the cheap way to address a panel
	 * whose layout you know.
	 * @example
	 * const lowerHUD = hud.Path("Hud", "HUDElements", "lower_hud")
	 */
	public Path(...ids: string[]): HUDPanel
	/** True when the panel carries the given CSS class. */
	public HasClass(name: string): boolean
	/** True when the panel or any of its ancestors carries the given CSS class. */
	public AscendantHasClass(name: string): boolean
	/**
	 * The panel's attribute `name` as the game's layout or script set it, or `fallback` when it
	 * has none or is gone. Main thread only.
	 */
	public Attribute(name: string, fallback?: string): string
	/**
	 * Runs `script` as JavaScript in the game's own Panorama, as `Panel.RunScript` does; nothing
	 * while the panel is gone. Main thread only.
	 */
	public RunScript(script: string): void
	/**
	 * Calls the handler of `script` with `payload` in this panel's layout context, as
	 * `Panel.Call` does. False while the panel is gone. Main thread only.
	 * @example
	 * await MainThread.Queue(() => row.Call(runtime, { names }))
	 */
	public Call<TPayload>(script: PanoramaScript<TPayload>, payload: TPayload): boolean
}
/**
 * Owns the panel cache: the window roots, the interned CSS class symbols, and the two epochs
 * that decide when a cached lookup and a cached measurement have gone stale.
 */
interface CPanelTree {
	/**
	 * True while {@link CPanelTree.Snapshot} is under way, inside the main-thread session: the
	 * one stretch where a panel may be read out of the game directly. A batched reading never
	 * sets it.
	 */
	get Reading(): boolean
	/**
	 * True when a panel was built or first asked about outside a session reading since the last
	 * one, or a batched reading came back without an answer for a panel. What waits takes a
	 * session reading, so GUIInfo takes one on the next pass.
	 */
	get Wanted(): boolean
	/** Bumped whenever every cached lookup has to be made again. */
	get ResolveEpoch(): number
	/**
	 * Bumped whenever Panorama made or destroyed panels: a {@link HUDPanel.Descendant} not
	 * found before is looked for again.
	 */
	get StructureEpoch(): number
	/** Counts every panel measurement that came out different from the one before it. */
	get Changes(): number
	/** Bumped once a reading; the first read of a panel after it re-measures. */
	get FrameEpoch(): number
	/**
	 * The root of a Panorama window. The reference is cached and survives the window being torn
	 * down and built again.
	 * @example
	 * const hud = GUIInfo.Root(PanoramaWindow.Hud)
	 */
	Root(window: PanoramaWindow): HUDPanel
	/** The symbol of a name {@link CPanelTree.Symbol} has interned, undefined before that. */
	KnownSymbol(name: string): Nullable<PanoramaSymbol>
	/**
	 * Interns a CSS class name once; Panorama's symbol table holds 65535 of them. The first call
	 * for a name needs a main-thread session.
	 */
	Symbol(name: string): PanoramaSymbol
	/** Recorded by a panel whose rectangle came out different from the previous reading's. */
	NoteChange(): void
	/** Drops every cached lookup, so the next read walks the game's tree again. */
	Invalidate(): void
	/** Notes that Panorama made or destroyed panels ({@link StructureEpoch}). */
	Restructure(): void
	/** Opens a new frame: the next read of any panel measures it again. */
	Tick(): void
	/**
	 * The session reading: reads the whole tree out of the game panel by panel, then runs
	 * `during` with the reading still open, so whatever it asks about for the first time is read
	 * on the spot rather than a reading later. It looks up every panel that is not resolved,
	 * interns every class name and reads every id asked for, which is what a batched reading
	 * needs done before it can take over.
	 *
	 * Run this inside a main-thread session: every read is a call into Panorama.
	 */
	Snapshot(during: () => void): void
	/**
	 * The batched reading: the game answers for every panel in one call, with no main-thread
	 * session, and the answers go through the steps of {@link CPanelTree.Snapshot} before `during`.
	 * Undefined, nothing started, when a session reading is needed (no such call on the host,
	 * {@link CPanelTree.Wanted} set, a panel to look up); else true once it lands, false when it was
	 * dropped whole and {@link CPanelTree.Wanted} set. `during` runs with the reading closed: what it
	 * builds or first asks about sets {@link CPanelTree.Wanted} for the session reading after.
	 */
	SnapshotBatched(during: () => void): Nullable<Promise<boolean>>
}
