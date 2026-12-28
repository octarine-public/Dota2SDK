// AUTO-GENERATED - do not edit.
/** Blast Off: Techies leaps to the point under `modifier_techies_suicide_leap` and blows up where he lands. */
declare class techies_suicide extends Ability implements INuke {
	/**
	 * Where Techies' running Blast Off leap began, worked back from how far he moves from one
	 * tick to the next while he is seen in it; invalid until then and once the leap ends.
	 */
	public readonly StartPosition: Vector3
	/**
	 * Where the running leap comes down, on the ground: his pace from one seen tick to the next
	 * carried on to the ability's `duration`. Invalid until then and once the leap ends.
	 */
	public readonly TargetPosition: Vector3
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public GetRawDamage(target: Unit): number
	public get AppliesUnitState(): bigint
	/** Its cast moves its caster: Techies leaps to the point and lands with the blast. */
	public get MovesCaster(): boolean
	/**
	 * The leap cast from `from` at `toward`, landing with the blast at `landsAt` after `duration` in
	 * the air, however far: at the point, or at the cast range that way when the point lies further,
	 * set down where he can stand (`PathfinderSDK.Standable`).
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
