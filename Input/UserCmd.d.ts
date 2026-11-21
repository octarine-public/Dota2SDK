// AUTO-GENERATED - do not edit.
/**
 * A user command as the humanizer builds it for the next move message: the cursor, the camera,
 * the unit under the cursor and the panels open. The humanizer's is `ExecuteOrder.LastUserCmd`.
 */
interface UserCmd {
	/** The cursor as a fraction of the window, 0 to 1 on each axis; sent clamped to that range. */
	readonly MousePosition: Vector2
	/** The camera's X and Y on the map in world units, sent truncated to whole units. */
	readonly CameraPosition: Vector2
	/** The world point under the cursor. */
	readonly VectorUnderCursor: Vector3
	/** The view angles the command carries, in degrees; (60, 90, 0) unless changed. */
	readonly ViewAngles: QAngle
	/** Not sent as set: the command number is assigned as the command goes out. */
	ComandNumber: number
	/** The tick the command is stamped with; the humanizer writes `GameState.CurrentServerTick`. */
	TickCount: number
	/** Forward movement the command carries; 0 unless set. */
	ForwardMove: number
	/** Sideways movement the command carries; 0 unless set. */
	SideMove: number
	/** Upward movement the command carries; 0 unless set. */
	UpMove: number
	/**
	 * The click mode the command reports. The humanizer writes 2 for an attack order, 8 for
	 * patrol, 11 for a radar scan and 0 for any other order.
	 */
	ClickBehaviors: number
	/** Whether the command reports the scoreboard open. */
	ScoreboardOpened: boolean
	/**
	 * The shop panel state the command reports. The humanizer writes 15 with the shop closed, 12
	 * with it open within 720 units of a secret shop, 13 with it open elsewhere.
	 */
	ShopMask: number
	/** The spectator stats category the command reports; the humanizer writes 0. */
	SpectatorStatsCategoryID: number
	/** The spectator stats sort order the command reports; the humanizer writes 0. */
	SpectatorStatsSortMethod: number
	/** Bit mask of the buttons the command holds; 0 unless set. */
	Buttons: bigint
	/** The command's impulse; 0 unless set. */
	Impulse: number
	/** The pawn the command is for, sent by its handle; the humanizer writes the local player's. */
	Pawn: Nullable<Entity>
	/**
	 * The unit queried in the HUD, sent by its index, 0 for none; the humanizer writes
	 * `InputManager.QueryUnit`.
	 */
	QueryUnit: Nullable<Entity>
	/** The unit under the cursor, sent by its index, 0 for none. */
	WeaponSelect: Nullable<Entity>
	/**
	 * Copies the command into the buffer the next queued user command is taken from; it sends
	 * nothing on its own.
	 */
	Write(): void
}
