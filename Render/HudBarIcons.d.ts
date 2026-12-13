// AUTO-GENERATED - do not edit.
/**
 * An icon's place in the row a script continues after the game's own buttons of the screen's
 * top left corner, handed out by {@link CHudBarIcons.Add}.
 */
interface HudBarIcon {
	/** The icon's `order` as given to {@link CHudBarIcons.Add}. */
	readonly Order: number
	/**
	 * Whether the icon is in the row. One that is not leaves no gap: the icons after it stand
	 * closer to the game's buttons. False until set.
	 */
	Shown: boolean
	/**
	 * Where the icon stands on screen now, in px. Undefined while a game is on and its HUD has
	 * not been read yet. The rectangle is the same instance at every read: read it, do not
	 * keep it.
	 */
	get Rect(): Nullable<Rectangle>
}
/**
 * The row of script icons that continues the game's own buttons of the screen's top left corner
 * (dashboard, settings, scoreboard): each icon stands after the rightmost game button on screen
 * and after the shown icons before it, at the row's own step, so a button the game adds or
 * hides moves the icons and never ends up under one. In hero selection the row follows the
 * buttons the game lays out there instead. Where the game shows no button at all (the
 * dashboard, a game that hides its HUD) the row starts at a fixed place of that corner.
 * @example
 * const icon = HudBarIcons.Add(10)
 * EventsSDK.on("Draw2D", () => {
 * 	icon.Shown = state.value
 * 	const rect = icon.Rect
 * 	if (icon.Shown && rect !== undefined) {
 * 		RendererSDK.Image(path, rect.pos1, -1, rect.Size)
 * 	}
 * })
 */
interface CHudBarIcons {
	/**
	 * Adds an icon to the row and answers its place. Icons stand left to right by ascending
	 * `order`, those of one `order` in the order they were added. It starts out not shown.
	 */
	Add(order: number): HudBarIcon
}
/** The one {@link CHudBarIcons}. */
declare const HudBarIcons: CHudBarIcons
