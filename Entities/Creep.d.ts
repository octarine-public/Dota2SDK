// AUTO-GENERATED - do not edit.
/**
 * A creep: lane and siege creeps, neutral camp creeps, and the summons the game makes creeps of,
 * such as Brewmaster's spirits, Beastmaster's boar and hawk or Broodmother's spiderlings. Its
 * `IsCreep` is true.
 */
declare class Creep extends Unit {
	public readonly Index: number
	/**
	 * The lane the creep walks: `MapArea.Top`, `Middle` or `Bottom`, from where it stood when it
	 * was first found in one ({@link TryAssignLane}). `MapArea.Unknown` for a neutral or an owned
	 * creep and for one not placed yet.
	 */
	public Lane: MapArea
	/**
	 * Whether the SDK still takes the creep to be waiting to spawn. It turns false once the game
	 * says the creep spawned, or, for a lane creep out of sight, as a wave sets off: each time the
	 * game time passes a multiple of 30 seconds.
	 */
	public PredictedIsWaitingToSpawn: boolean
	/**
	 * The neutral camp a lane creep is fighting the creeps of, pulled off its lane; `undefined`
	 * otherwise. Told by the blows, so a creep out of sight has it too, and with it the rest of its
	 * wave out of sight: `Position` then is where the fight stands, and the walk down the lane goes
	 * on once the blows stop.
	 * @example
	 * const pulled = EntityManager.GetEntitiesByClass(Creep).filter(x => x.PulledTo !== undefined)
	 */
	public PulledTo: Nullable<NeutralSpawner>
	/**
	 * Health the creep regenerates a second, as the server sends it: for a lane or siege creep, the
	 * rate before its modifiers. Any other creep gets two rates here, this one and the one any
	 * other unit's `BaseHPRegen` holds, and keeps whichever of them changed last.
	 */
	public readonly BaseHPRegen: number
	/**
	 * Health regenerated a second: for a lane creep, {@link BaseHPRegen} with its modifiers
	 * applied; for any other creep, {@link BaseHPRegen} as it is.
	 */
	public get HPRegen(): number
	/** Whether the creep is one of Enigma's Eidolons: its name ends in `_lesser_eidolon`. */
	public get IsEidolon(): boolean
	/** Whether the creep is a lane creep, siege creeps included. */
	public get IsLaneCreep(): boolean
	/**
	 * Whether the creep is on the neutral or the shop team, or is a creep of a neutral camp on any
	 * team.
	 */
	public get IsNeutral(): boolean
	/**
	 * Whether the creep is a super creep, by its name ending in `_upgraded`; a mega creep is not
	 * one.
	 */
	public get IsSuperCreep(): boolean
	/** Whether the creep is a mega creep, by its name ending in `_upgraded_mega`. */
	public get IsMegaCreep(): boolean
	/**
	 * Whether the creep can be denied: at 50% health or below, or at any health under
	 * `MODIFIER_STATE_SPECIALLY_DENIABLE`.
	 */
	public get IsDeniable(): boolean
	/** A fixed 60 rather than one from the model. */
	public get RingRadius(): number
	/**
	 * Sets {@link Lane} from the map area at the creep's position when that is a lane and the creep
	 * has none yet; a neutral or an owned creep is left alone. The SDK calls it on its own.
	 */
	public TryAssignLane(): void
}
