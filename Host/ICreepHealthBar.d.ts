// AUTO-GENERATED - do not edit.
/**
 * The plain bar the game draws over a creep, a summon or any other unit that is no hero, no
 * building and counts no attacks, laid out on this screen the way the game lays it out
 * ({@link Unit.GetCreepHealthBar}).
 *
 * Rectangles are in screen pixels and hold the whole pixels the game paints for that part: its
 * sprites are stretched over {@link Sprite} and are clear around what they show, so the bar seen
 * on screen is {@link Frame}, which is what to stand something beside the bar against.
 */
declare interface ICreepHealthBar {
	/** The projected health bar point the bar stands on */
	readonly Anchor: Vector2
	/** What one of the game's layout pixels, given at 768px of screen height, measures on this screen */
	readonly Scale: number
	/** The rectangle the game stretches the sprites of its health bar sheet over */
	readonly Sprite: Rectangle
	/** The bar as it is seen: the dark backing with its end caps, the health row inside it */
	readonly Frame: Rectangle
	/** The health row at full health, its darker lower edge included */
	readonly Health: Rectangle
	/**
	 * The square the game stretches the lifetime timer's sprites over, left of {@link Sprite}: the
	 * disc of a unit with a lifetime ({@link Unit.LifetimeFraction}). The disc itself is 1/16 of
	 * the side in from every edge.
	 */
	readonly Timer: Rectangle
}
