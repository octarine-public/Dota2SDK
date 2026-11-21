// AUTO-GENERATED - do not edit.
/**
 * Stands in for a unit the server names by handle, in a particle, a projectile, a sound or an
 * animation among others, while this client has no entity for it. `FakeUnitCreated` fires as one
 * is made and `FakeUnitDestroyed` as its entity arrives or the game reports it killed; the end of
 * the game drops them all without that event.
 */
declare class FakeUnit {
	/** The entity index the unit's handle names. */
	public readonly Index: number
	/** Where the SDK predicts the unit faces; only Roshan's prediction sets it, else invalid. */
	public readonly PredictionAngles: Vector3
	/**
	 * Where the unit was last placed: by a particle tied to it, or for Roshan by the SDK's
	 * prediction. Invalid until then.
	 */
	public readonly PredictedPosition: Vector3
	/**
	 * The unit's name: a hero's once a player's selected hero matches its handle, `npc_dota_roshan`
	 * for Roshan; "" until known.
	 */
	public Name: string
	/**
	 * 1 for a player's selected hero when the unit is made, then each level the hero gains
	 * (`dota_player_gained_level`); 0 for any other unit.
	 */
	public Level: number
	/** The unit's model path: set for Roshan, "" for any other unit. */
	public ModelName: string
	/** Path of the particle whose message named the unit first; "" when something else did. */
	public ParticlePath: string
	/**
	 * Id of the player whose selected hero the unit is, found as it is made; -1 for any other unit
	 * and once it is destroyed.
	 */
	public PlayerID: number
	/** Move speed the SDK predicts for the unit; only Roshan's prediction sets it, 0 otherwise. */
	public PredictionMoveSpeed: number
	/**
	 * Game time (`GameState.RawGameTime`) the unit was last placed by a particle, or for Roshan
	 * last moved by the prediction; 0 before either.
	 */
	public LastPredictedPositionUpdate: number
	/** Always equal to {@link LastPredictedPositionUpdate}: a fake unit sets both together. */
	public LastRealPredictedPositionUpdate: number
	/** {@link PredictionAngles}, the only angles a fake unit has. */
	public get Angles(): Vector3
	/**
	 * The data of the player whose hero the unit is ({@link PlayerID}); `undefined` for any other
	 * unit.
	 */
	public get PlayerCustomData(): Nullable<PlayerCustomData>
	/**
	 * Attack range from the unit's data by its {@link Name}, no modifiers counted; 0 when the name
	 * holds no `npc_dota_` or no data is found.
	 */
	public get BaseAttackRange(): number
	/**
	 * Base move speed from the unit's data by its {@link Name}, no modifiers counted; 0 when the
	 * name holds no `npc_dota_` or no data is found.
	 */
	public get MoveSpeed(): number
	/** Whether `serial` can be this unit's: the same, or either one 0 as a serial not known. */
	public SerialMatches(serial: number): boolean
	/**
	 * Whether `handle` names this unit: its {@link Index}, and a serial that {@link SerialMatches}.
	 * While the unit's own serial is 0, the handle's becomes it.
	 */
	public HandleMatches(handle: number): boolean
	/** Whether `ent` answers to this unit's index and serial (`Entity.HandleMatches`). */
	public EntityMatches(ent: Entity): boolean
	/**
	 * While {@link Name} is "", takes it from the player whose selected hero the unit's handle
	 * names. The SDK calls it on every data update.
	 */
	public UpdateName(): void
}
/** Every fake unit the SDK holds now. */
declare const FakeUnits: FakeUnit[]
