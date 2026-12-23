// AUTO-GENERATED - do not edit.
/**
 * An observer ward. A sentry ward (`WardTrueSight`) extends it, so `instanceof WardObserver`
 * holds for both.
 */
declare class WardObserver extends Unit {
	/** Always `true`, for a sentry ward too. */
	public readonly IsWard: boolean
	/** A fixed 64, whatever the model. */
	public get RingRadius(): number
	/**
	 * Wards can be denied at any health: an ally's attack takes its share of a pip off them as an
	 * enemy's does ({@link modifier_item_buff_ward}).
	 */
	public get IsDeniable(): boolean
	/**
	 * Wards stand invisible by their own class - no modifier and no networked state says so: an
	 * enemy sees one only through true sight (`IsTrueSightedForEnemies`).
	 */
	public get IsInvisible(): boolean
	/** A unit's activity modifiers, then `observer`. */
	public CalculateActivityModifiers(activity: GameActivity, ar: string[]): void
}
