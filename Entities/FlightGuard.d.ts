// AUTO-GENERATED - do not edit.
/**
 * An ability that flies its caster to the unit it is cast at, its states on him for the way: a
 * guard of his own as long as the flight (`GuardDuration`) - Life Break, Death Seeker, Storm Hammer
 * ridden with the Scepter. The unit walks on while the cast winds up, so the flight is the one to
 * where he meets it.
 */
declare abstract class FlightGuard extends Ability {
	/** Seconds of flight a cast for its states alone looks for first (`StatesTargetOf`). */
	public static readonly GuardFlight = 0.25
	/** The states are the caster's own, whomever he flies to. */
	public get StatesOnCaster(): boolean
	/** They last the flight to the unit it is cast at for them (`StatesTargetOf`); 0 with none. */
	public GuardDuration(target: Unit): number
	/**
	 * The nearest unit in sight within its cast range whose flight takes `GuardFlight`, else the one
	 * whose flight takes the longest; `undefined` with none. Kept for the world as it stands
	 * (`SharedSDK.WorldVersion`): a guard is weighed many times over in a frame.
	 */
	public StatesTargetOf(caster: Unit): Nullable<Unit>
}
