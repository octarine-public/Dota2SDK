// AUTO-GENERATED - do not edit.
declare class chaos_knight_reality_rift extends Ability {
	public get CanHitSpellImmuneEnemy(): boolean
	/** Its target is set down between it and Chaos Knight at once. */
	public get MovesTarget(): boolean
	/** He goes where he pulls his target to. */
	public get MovesCaster(): boolean
	/**
	 * Where the rift sets down `target`, he or the unit it is cast at, at `landsAt`: the two meet
	 * `pull_distance` from that unit toward him, no farther than he stands, their hulls side by side.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
