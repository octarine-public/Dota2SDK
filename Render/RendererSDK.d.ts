// AUTO-GENERATED - do not edit.
/**
 * The Dota view of the shared renderer: the same instance, plus the projections that take an
 * explicit camera.
 */
type IDotaRenderer = CRenderer & {
	/** Camera distance the game is actually using, falling back to `dota_camera_distance`. */
	readonly CameraDistance: number
	/**
	 * Projects a world position through a camera given explicitly rather than the live one.
	 * @returns screen position with x and y in `0..1`, or `undefined` when it falls too far out
	 */
	WorldToScreenCustom(position: Vector2 | Vector3, cameraPosition: Vector2 | Vector3, cameraDistance?: number, cameraAngles?: QAngle, windowSize?: Vector2): Nullable<Vector2>
	/** Projects a screen position onto a camera given explicitly rather than the live one. */
	ScreenToWorldCustom(screen: Vector2, cameraPosition: Vector2 | Vector3, cameraDistance?: number, cameraAngles?: QAngle, windowSize?: Vector2): Vector3
	/**
	 * The world points the game's own cursor pick meets under several screen positions (shares of
	 * the window) through a camera given explicitly, in one native call; not valid (`IsValid`)
	 * where the ray meets no part of the map.
	 */
	ScreenToWorldFar(screens: Vector2[], cameraPosition: Vector2 | Vector3, cameraDistance?: number, cameraAngles?: QAngle, windowSize?: Vector2, fov?: number): Vector3[]
}
/**
 * The renderer, the same object as `Source2SDK.Renderer`, with Dota's projections through a camera
 * given explicitly.
 */
declare const RendererSDK: IDotaRenderer
