// AUTO-GENERATED - do not edit.
/**
 * An icon of the game's minimap (`scripts/mod_textures.txt`, `minimap_*`): the texture it is cut
 * from and, for one of a sheet, where on the sheet it stands, in the texture's own pixels.
 */
interface MinimapIcon {
	/** The texture the icon is drawn from. */
	readonly path: string
	/** The icon's top-left corner on the texture; `undefined` for the whole texture. */
	readonly sourcePosition?: Vector2 | undefined
	/** The icon's size on the texture; `undefined` for the whole texture. */
	readonly sourceSize?: Vector2 | undefined
	/**
	 * The icon's size in the texture's pixels: `sourceSize`, or the whole texture's, which is
	 * (0, 0) while it is not known yet.
	 */
	get size(): Vector2
	/**
	 * Draws the icon for this frame with its top-left corner at `pos`, `size` big, in screen
	 * pixels, tinted `color` and clipped to the minimap. Call it every frame it should show.
	 */
	Draw(pos: Vector2, size: Vector2, color: Color): void
}
/**
 * The map's overview image the minimap draws (`resource/overviews/<map>.txt`), and the world square
 * it covers.
 */
interface MinimapOverview {
	/** The texture of the overview; empty when the overview file names none. */
	readonly material: string
	/** The texture of the overview's simple variant; `material` when the file names none. */
	readonly simpleMaterial: string
	/** The world position of the overview's top-left corner. */
	readonly pos: Vector2
	/** The world units the overview spans on each side. */
	readonly size: number
}
/**
 * The minimap: icons, pings and arrows drawn on it, the player's map pings, and the mapping
 * between world and minimap positions.
 */
interface CMinimapSDK {
	/**
	 * The world X and Y the minimap covers: the overview's square, or without an overview the span
	 * between the map's `dota_minimap_boundary` entities. Updated as world layers show and hide.
	 */
	readonly MinimapBounds: Rectangle
	/**
	 * The current map's overview; `undefined` for a map without an overview file or before one is
	 * read. Cleared when the game ends.
	 */
	CurrentMinimapOverview: Nullable<MinimapOverview>
	/**
	 * Draws icon at minimap
	 *
	 * @param icon_name can be found at https://github.com/SteamDatabase/GameTracking-Dota2/blob/master/game/dota/pak01_dir/scripts/modTextures.txt
	 * @param size you can get that value for heroes from ConVarsSDK.GetFloat("dota_minimap_hero_size")
	 * @param endTime Must be for ex. Game.RawGameTime + ConVarsSDK.GetFloat("dota_minimap_ping_duration").
	 * @param endTime Changing it to 0 will hide icon from minimap if you're not calling it repeatedly in Draw event
	 * @param uid you can use this value to edit existing uid's location/color/icon/endTime
	 */
	DrawIcon(name: string, worldPos: Vector3, size?: number, color?: Color, endTime?: number, uid?: any, minSizeAnimated?: number, animationCycle?: number, priority?: number): void
	/** Stops drawing the icon `DrawIcon` keeps under `uid`. */
	DeleteIcon(uid: any): void
	/**
	 * The size of the minimap's icon `name` (without its `minimap_` prefix) in its texture's
	 * pixels; `undefined` before the server's info or for an unknown name.
	 */
	GetIconSize(name: string): Nullable<Vector2>
	/**
	 * The minimap's icon `name` (without its `minimap_` prefix): its texture and its place on the
	 * sheet, to draw it as the minimap does - e.g. a neutral camp's `creepcamp`, `creepcamp_mid`,
	 * `creepcamp_big`, `creepcamp_ancient`; none before the server's info or for an unknown name.
	 */
	GetIcon(name: string): Nullable<MinimapIcon>
	/**
	 * Draws ping at minimap
	 *
	 * @param endTime Must be for ex. Game.RawGameTime + ConVarsSDK.GetFloat("dota_minimap_ping_duration").
	 * @param endTime Changing it to 0 will hide icon from minimap if you're not calling it repeatedly in Draw event
	 * @param uid you can use this value to edit existing uid's location/color/icon, or specify 0x80000000 to make it unique
	 */
	DrawPing(worldPos: Vector3, color?: Color, endTime?: number, uid?: any): void
	/**
	 * Draws an arrow for this frame on the minimap from the world point `start` to `end`.
	 * `width` and `arrowLength` are screen pixels, `rotationDeg` the angle in degrees between
	 * the shaft and each stroke of the head. Call it every frame it should show; nothing is
	 * drawn while the game lays out no minimap.
	 */
	DrawLineArrow(start: Vector3, end: Vector3, color?: Color, width?: number, arrowLength?: number, rotationDeg?: number): void
	/** Stops drawing the ping `DrawPing` keeps under `uid`. */
	DeletePing(uid: any): void
	/**
	 * Sends the game a map ping of `type` at the world X and Y of `location`, as the player's
	 * own; with `target`, a ping on that entity.
	 */
	SendPing(location: Vector2, type?: PingType, directPing?: boolean, target?: Entity): void
	/**
	 * Draws a point on the team's minimap at the world X and Y of `pos`, joined to the player's
	 * previous one unless `initial` starts a new line. It shows for 5 seconds, then fades over 3.
	 *
	 * The server takes 30 points at once and 30 more each second of game time, and drops the rest.
	 * The game joins nothing to the oldest point it holds: send a drawing's first point twice.
	 *
	 * @example
	 * const start = new Vector2(-1000, 0)
	 * MinimapSDK.SendMapLine(start, true)
	 * MinimapSDK.SendMapLine(start, true)
	 * MinimapSDK.SendMapLine(new Vector2(1000, 0))
	 */
	SendMapLine(pos: Vector2, initial?: boolean): void
	/**
	 * Where a world position lands on the minimap, or undefined while the game lays out no
	 * minimap — there is then nothing to put it on.
	 */
	WorldToMinimap(pos: Vector3): Nullable<Vector2>
	/** The world position under a minimap point, or undefined while it is not laid out. */
	MinimapToWorld(pos: Vector2): Nullable<Vector3>
}
/** The minimap, to draw on and to map positions to and from. */
declare const MinimapSDK: CMinimapSDK
