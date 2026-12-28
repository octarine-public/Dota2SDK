// AUTO-GENERATED - do not edit.
declare class enchantress_bunny_hop extends Ability {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/** Leap distance backwards. */
	public GetBaseRangeForLevel(level: number): number
	/** Reach of the Impetus attacks the hop launches: attack range plus the bonus. */
	public GetBaseAOERadiusForLevel(level: number): number
	/** She leaps back, away from where she faces. */
	public get MovesCaster(): boolean
	public get MoveLength(): number
	/** The one spot her leap takes her to as she faces now: `hop_distance` straight behind her. */
	public MovesTo(caster: Unit): readonly Vector3[]
	/** The leap back over `hop_duration`, wherever it is aimed. */
	public MotionOn(target: Unit, _from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
}
