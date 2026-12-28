// AUTO-GENERATED - do not edit.
declare class largo_catchy_lick extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** The lick deals `damage` to an enemy as it lands. */
	public GetBaseDamageForLevel(level: number): number
	/** The lick lays a basic dispel on the ally it is cast at. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** The lick pulls the unit it is cast at toward Largo. */
	public get MovesTarget(): boolean
	/** The pull lasts `pull_duration`. */
	public MovesTargetFor(_target: Unit): number
	/**
	 * The pull a cast from `from` at a unit at `toward` gives it at `landsAt`: `pull_distance` toward
	 * Largo, an ally `pull_distance_ally`, never past him; none for himself.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** It pulls its target toward its caster. */
	public get PullsTarget(): boolean
}
