// AUTO-GENERATED - do not edit.
/**
 * Return: the unit his X Marks the Spot is on is set back on the mark at once - Kunkka himself, once
 * he put it on himself.
 */
declare class kunkka_return extends Ability {
	/** It moves him while his own mark is on him; at its best, before any unit carries it. */
	public get MovesCaster(): boolean
	/** It takes him to his own mark (`MovesTo`). */
	public get NeedsAnchor(): boolean
	/** The mark on him, the one spot it takes him to; none without it. */
	public MovesTo(caster: Unit): Nullable<readonly Vector3[]>
	/** `target` set back on the mark on it at `landsAt`, wherever it is aimed; none with no mark on it. */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
}
