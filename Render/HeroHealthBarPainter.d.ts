// AUTO-GENERATED - do not edit.
/**
 * Paints an enemy hero's health bar as the game draws it onto a menu page's HUD surface, where no
 * unit stands: level box, frame, health rows with dividers, mana row, icon backing and icon, on a
 * layout from `Unit.LayHeroHealthBar`. The tints are the defaults of
 * `dota_hud_new_healthbar_enemy_*`; the level is set in {@link HeroHealthBarPainter.LevelFont}, a
 * face the script loads itself. The bar's sheet is sampled again whenever `Draw` gets another bar
 * object, so keep one between frames.
 * @example
 * const painter = new HeroHealthBarPainter(surface)
 * const bar = Unit.LayHeroHealthBar(anchor, true, 13)
 * painter.Draw(bar, 1100, 2000, 0.6)
 * painter.Dress(bar, "13", ImageData.GetHeroTexture("npc_dota_hero_warlock"))
 */
declare class HeroHealthBarPainter {
	/** Dota Hypatia Bold, the level's face: its family, its weight - a script loads the face file under them. */
	public static readonly LevelFont = "Dota Hypatia Bold"
	/**
	 * The weight the level is drawn at, 800: load the `LevelFont` file at it with
	 * `MenuSDK.LoadFontFace`.
	 */
	public static readonly LevelWeight = 800
	/** Paints onto `surface`, the HUD surface of the page that shows the bar. */
	constructor(surface: MenuSDK.CHudSurface)
	/** `bar` of a hero at `health` of `maxHealth`, a share `mana` of its mana: everything under the icon. */
	public Draw(bar: IHeroHealthBar, health: number, maxHealth: number, mana: number): void
	/** The level `level` in its box, and the icon backing with the hero's icon `icon` over it. */
	public Dress(bar: IHeroHealthBar, level: string, icon: string): void
}
