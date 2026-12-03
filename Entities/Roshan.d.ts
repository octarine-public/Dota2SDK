// AUTO-GENERATED - do not edit.
/**
 * Roshan (`CDOTA_Unit_Roshan`). Sets `IsRoshan`; out of sight and with a {@link Roshan.Spawner},
 * `Position`, `Angles` and `MoveSpeed` answer the SDK's prediction of him. The statics follow
 * Roshan even while this client has no entity for him.
 */
declare class Roshan extends Unit {
	public readonly Index: number
	/**
	 * Roshan's health as the SDK keeps it: his entity's `HP` while he is seen; out of sight, the
	 * last value plus {@link Roshan.HPRegen} a second up to {@link Roshan.MaxHP}, less the damage
	 * `entity_hurt` reports on him, and scaled with `MaxHP` at each upgrade. 0 while there is no
	 * Roshan to track and once his entity dies.
	 */
	public static HP: number
	/**
	 * Roshan's max health as the SDK keeps it: {@link Roshan.BaseHP} plus
	 * {@link Roshan.HPChangedPerMinute} for each upgrade so far, counted again at every upgrade,
	 * and his entity's own `MaxHP` from its arrival to the next upgrade. 0 while there is no
	 * Roshan to track.
	 */
	public static MaxHP: number
	/**
	 * Regenerated health {@link Roshan.HP} has not taken yet: the SDK moves it over a whole point
	 * at a time, so it stays below 1.
	 */
	public static HPRegenCounter: number
	/** The map's `RoshanSpawner`; `undefined` while this client has none. */
	public static Spawner: Nullable<RoshanSpawner>
	/**
	 * The Roshan the SDK follows: his entity, or a `FakeUnit` standing in for him while this client
	 * has none; `undefined` before the SDK learns of him and once his entity is gone.
	 */
	public static Instance: Nullable<Unit | FakeUnit>
	/** Roshan's max health before any upgrade: 6000. */
	public static readonly BaseHP = 6000
	/**
	 * The speed the SDK walks Roshan at until it sees him, 270; {@link Roshan.MoveSpeed} while
	 * there is no {@link Roshan.Instance}.
	 */
	public static readonly StaticMoveSpeed = 270
	/**
	 * Max health Roshan gains at each upgrade, every `RoshanSpawner.UpgradeRate` seconds of game
	 * time: 130, which the SDK doubles in Turbo.
	 */
	public static readonly HPChangedPerMinute = 130
	/**
	 * Where the SDK predicts Roshan faces: a fixed facing in his pit, along his path while he walks
	 * to the other. {@link Roshan.Angles} while there is no {@link Roshan.Instance}.
	 */
	public static readonly StaticAngles: QAngle
	/**
	 * Where Roshan faces: the `Angles` of {@link Roshan.Instance}, or {@link Roshan.StaticAngles}
	 * while there is no instance.
	 */
	public static get Angles(): Vector3
	/**
	 * Roshan's move speed: the `MoveSpeed` of {@link Roshan.Instance}, or 270
	 * ({@link Roshan.StaticMoveSpeed}) while there is no instance.
	 */
	public static get MoveSpeed(): number
	/** Health a second the SDK adds to {@link Roshan.HP} while he is out of sight: 20. */
	public static get HPRegen(): number
	/**
	 * The speed the SDK walks this Roshan at out of sight: the last `MoveSpeed` it saw him at, 270
	 * ({@link Roshan.StaticMoveSpeed}) before that, 0 before its first prediction; what a walk
	 * between the pits added to it (`modifier_roshan_moving.SpeedBonus`) ends with that walk.
	 * `MoveSpeed` answers it while he is unseen and there is a {@link Roshan.Spawner}.
	 */
	public PredictionMoveSpeed: number
	/**
	 * Where the SDK predicts this Roshan faces, as {@link Roshan.StaticAngles}; `Angles` answers it
	 * while he is unseen and there is a {@link Roshan.Spawner}.
	 */
	public readonly PredictionAngles: QAngle
	/** Whether the server flags this Roshan as golden. */
	public GoldenRoshan: boolean
	public get Angles(): QAngle
	public get MoveSpeed(): number
	public get RingRadius(): number
	public get Position(): Vector3
}
