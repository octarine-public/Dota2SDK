// AUTO-GENERATED - do not edit.
declare class centaur_mount extends Ability {
	/** In the cart the ally is invulnerable, and no one can target him. */
	public get AppliesUnitState(): bigint
	/**
	 * They are his once he drops into the cart: thrown as high as `air_height` pulls him in
	 * `air_duration`, no lower than its seat, and back down to that.
	 */
	public get StateDelay(): number
	/** He rides no longer than the cart out still stands. */
	public GuardDuration(target: Unit): number
	/** An ally, never Centaur himself: he pulls the cart. */
	public get MayAimAtCaster(): boolean
	/** The states are the riding ally's: an enemy takes none. */
	public get HitUnitState(): bigint
}
