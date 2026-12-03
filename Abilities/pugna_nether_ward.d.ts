// AUTO-GENERATED - do not edit.
declare class pugna_nether_ward extends Ability {
	/**
	 * The point its self-cast goes at, with no cursor - its key tapped twice, or Alt with it: its cast
	 * range ahead of its owner, the way it faces, so the owner does not turn. None with no owner.
	 * @example
	 * const ahead = ward.DoubleTapPoint
	 * if (ahead !== undefined) {
	 * 	hero.CastPosition(ward, ahead)
	 * }
	 */
	public get DoubleTapPoint(): Nullable<Vector3>
	/** A cast at the point of its self-cast (`DoubleTapPoint`), within 32 of it. */
	public IsDoubleTapAt(point: Vector3): boolean
	/** An order at the point of its self-cast (`IsDoubleTapAt`): it needs no cursor. */
	public IsDoubleTap(order: ExecuteOrder): boolean
	public GetBaseAOERadiusForLevel(level: number): number
}
