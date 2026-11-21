// AUTO-GENERATED - do not edit.
/**
 * One region of the game's HUD, backed by the panels Panorama lays out for it. Its rectangles are
 * in screen pixels as of the last reading of the HUD; one read off a panel is undefined while the
 * panel is gone or takes part in no layout. GUIInfo hands out new section objects whenever a
 * reading finds the HUD moved; a rectangle kept from an old one that the section worked out
 * itself (mirrored, shifted, borrowed or merged) is no longer brought up to date.
 */
interface CHUDSection {
	/** Outlines every panel the section knows about, for `GUIInfo.debugDraw`. */
	DebugDraw(): void
	/**
	 * Works out again the rectangles the section owns rather than reads off a panel: those
	 * mirrored or shifted to where the game paints them, borrowed from another slot, or merged
	 * from several panels. GUIInfo calls it during every reading of the HUD, so such a rectangle
	 * held from the current section follows the HUD like one read off a panel.
	 */
	Refresh(): void
}
