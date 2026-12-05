// AUTO-GENERATED - do not edit.
/**
 * Every effect on its way, from any caster, as the SDK sees it: what a script reads about threats,
 * the same for every script. The store has no way to add or remove one: the SDK's monitor adds
 * them as casts, projectiles, spawned units, particles and modifiers reveal them, and tells of
 * them by the events `ThreatAdded`, `ThreatRemoved` and `ThreatLanded`. Every script reads the
 * same `Threat` objects, so what one writes on a threat the others see; a script that answers
 * one marks it (`Threat.Answer`) so the others leave it be.
 * @example
 * for (const threat of PredictionSDK.Threats.For(hero, 3)) {
 * 	console.log(threat.Ability.Name, threat.ImpactTime(hero, 3) - GameState.RawGameTime)
 * }
 */
declare class ThreatStore {
	/** Every threat on its way now. */
	public get Threats(): readonly Threat[]
	/**
	 * The fields among the threats (`Threat.Lingers`): Shrapnel on the ground, Scorched Earth round
	 * Doom - what keeps ticking on the units that stand in it (`Threat.Holds`,
	 * `Threat.FieldDamageUntil`).
	 */
	public get Fields(): readonly Threat[]
	/** Bumped as a threat comes or goes: an answer worked out from the threats is stale once it moves. */
	public get Version(): number
	/**
	 * Whether a unit of hull `hull` standing at `position` at the game time `time` is inside what a
	 * threat not bound to it (`Threat.BoundTo`) covers then and gets to it (`Threat.ReachesAt`) -
	 * one of the other side's; one landing later or gone by then not. With `leaving`, where the
	 * unit stands now, a field that covers that spot too (`Ability.LingersFor`) is not counted.
	 */
	public CoversAt(unit: IPredictionTarget, position: Vector3, time: number, hull: number, leaving?: Vector3): boolean
	/**
	 * Whether a threat a walk can answer covers the spot `position` for `unit` of hull `hull` over
	 * its whole life, and can affect the unit when it gets there, or now when it already has. Such
	 * a threat is one of the other side's not bound to `unit` (`Threat.BoundTo`), the area one
	 * bound to another unit lays round it included. The threats reaching the unit where it stands
	 * are not the only ones a spot has to be clear of.
	 */
	public Covers(unit: IPredictionTarget, position: Vector3, hull: number): boolean
	/**
	 * The threats that reach `unit` within `horizon` seconds along its predicted path and get to
	 * it when they do (`Threat.ReachesAt`), earliest first, written into `into`. `unit.Threats` gives the same
	 * at the threat horizon, worked out once a tick for every reader.
	 */
	public For(unit: IPredictionTarget, horizon: number, into?: Threat[]): Threat[]
}
