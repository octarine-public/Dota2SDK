// AUTO-GENERATED - do not edit.
/** Paths to the game's Panorama images and to the images and menu files this SDK ships. */
declare namespace PathData {
	/**
	 * This SDK's path under the packages root, the `__OCT_PACKAGE_ROOT__` of its own bundle: where the
	 * paths to the files it ships start.
	 */
	const WrapperPath: string
	/** The images this SDK ships: `<WrapperPath>/scripts_files/images`. */
	const WrapperImagePath: string
	/** The menu files this SDK ships, its menu icons among them: `<WrapperPath>/scripts_files/menu`. */
	const WrapperMenuPath: string
	/**
	 * The rune images this SDK ships, `<rune>.png`, with the small ones under `mini/`
	 * (`ImageData.GetRuneTexture`).
	 */
	const RunePath: string
	/** `panorama/images`: the game's own Panorama images, which the game paths below start from. */
	const ImagePath = "panorama/images"
	/** The game's hero portraits, `<hero name>_png.vtex_c`: `panorama/images/heroes`. */
	const HeroImagePath = "panorama/images/heroes"
	/** The game's small hero icons, `<hero name>_png.vtex_c`: `panorama/images/heroes/icons`. */
	const HeroIconsPath = "panorama/images/heroes/icons"
	/**
	 * The game's item images, named after the item without `item_`: `panorama/images/items`
	 * (`ImageData.GetItemTexture`).
	 */
	const ItemImagePath = "panorama/images/items"
	/**
	 * The game's ability icons, `<ability name>_png.vtex_c`: `panorama/images/spellicons`
	 * (`ImageData.GetSpellTexture`).
	 */
	const AbilityImagePath = "panorama/images/spellicons"
}
