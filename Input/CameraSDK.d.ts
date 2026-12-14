// AUTO-GENERATED - do not edit.
/**
 * The game's camera, asked of the engine anew on every read of a property. Use the game's
 * `CameraSDK` instance.
 */
declare class CCameraManager {
	/**
	 * The manager the SDK's own projection reads the camera through. A game may put its own
	 * manager here in place of the base one.
	 */
	public static Current: CCameraManager
	/** The camera's field of view in degrees, as the game reports it. */
	public get FoV(): number
	/**
	 * The camera distance the game reports. What it measures is the game's own; the SDK only
	 * hands it to the engine's projection along with the position and the angles.
	 */
	public get Distance(): number
	/**
	 * The camera's view angles in degrees: pitch in `x`, yaw in `y`, roll in `z`. A new object on
	 * every read.
	 */
	public get Angles(): QAngle
	/** Where the camera is in the world. A new vector on every read. */
	public get Position(): Vector3
}

/** The game's camera: its angles, distance and position, and the defaults a game starts with. */
interface CCameraSDK {
	/**
	 * The camera distance a game starts with: `dota_camera_distance`, 1200 when it cannot be read.
	 * Read again as each game starts and ends.
	 * @readonly
	 */
	DefaultDistance: number
	/**
	 * The camera angles a game starts with, in degrees: pitch `dota_camera_pitch_max` (60 when it
	 * cannot be read), yaw `dota_camera_yaw` (90), roll 0. Read again as each game starts and ends.
	 */
	readonly DefaultAngles: QAngle
	/**
	 * The ground the humanizer's camera shows: the world points under the four corners of the
	 * screen, or the level of the ground it looks at where a corner shows no part of the map.
	 * Updated only while the humanizer runs; empty until it has placed its camera.
	 */
	readonly Polygon: WorldPolygon
	/**
	 * The view angles in degrees, a new `QAngle` per read; (0, 0, 0) before there is a view.
	 * Setting it fixes the camera's pitch to `x` and its yaw to `y`; `z` is ignored.
	 */
	get Angles(): QAngle
	set Angles(value: QAngle)
	/**
	 * The view's horizontal field of view in degrees at the window's aspect, as the engine renders
	 * it; -1 before there is a view.
	 */
	get FoV(): number
	/** The camera's distance; -1 without a camera or while none is set. Setting it zooms. */
	get Distance(): number
	set Distance(value: number)
	/** Where the view is in the world, a new `Vector3` per read; (0, 0, 0) before there is one. */
	get Position(): Vector3
	/**
	 * Reads the camera's defaults from the game's console variables. They hold for a whole game,
	 * so this runs when one starts or ends and not every frame; a value changed from the console
	 * in a game with cheats on is taken by calling it again.
	 */
	UpdateDefaultValues(): void
}
/** The game's camera, read and set through the SDK. */
declare const CameraSDK: CCameraSDK
