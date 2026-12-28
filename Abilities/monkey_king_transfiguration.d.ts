// AUTO-GENERATED - do not edit.
/**
 * Changing of the Guard, shown while Wukong's Command lasts: Monkey King takes the place of his
 * soldier nearest the point it is cast at and stands there as one of them for
 * `transfiguration_duration`, invulnerable, with no attack and no spell of his own meanwhile.
 */
declare class monkey_king_transfiguration extends Ability {
	/** Among his soldiers Monkey King is invulnerable. */
	public get AppliesUnitState(): bigint
	/** The invulnerability is Monkey King's own. */
	public get StatesOnCaster(): boolean
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/** Its cast moves its caster: to his soldier's place. */
	public get MovesCaster(): boolean
	/** Cast for its invulnerability, it takes the place of his soldier nearest `caster`; none without one. */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/** It takes him to a soldier of his (`MovesTo`). */
	public get NeedsAnchor(): boolean
	/** Where his soldiers stand: a cast nearest one takes him there. */
	public MovesTo(caster: Unit): Nullable<readonly Vector3[]>
	/** Where a cast toward `toward` sets Monkey King down: at his soldier nearest it. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
