// AUTO-GENERATED - do not edit.
/**
 * Hookshot: the hook catches the first unit on its way (`latch_radius`), then Clockwerk rides to it
 * (`Riding`) and hurts and stuns every enemy he comes within `stun_radius` of, once. Overclocking
 * widens the ride's reach and lengthens its stun.
 */
declare class rattletrap_hookshot extends Ability implements INuke {
	/** Whether Clockwerk rides to what his hook caught. */
	public get Riding(): boolean
	public IsNuke(): this is INuke
	/** The hook's width, or in the ride how near Clockwerk an enemy is struck. */
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** The hook latches onto the first unit on its way, allied or not. */
	public get CollisionTeam(): CollisionTeam
	/** The hook stops at a unit, the ride at none. */
	public get CollisionFlags(): CollisionFlag
	public get AppliesUnitState(): bigint
	/** The hook takes Clockwerk to what it catches (`MovesTo`, `MotionOn`). */
	public get MovesCaster(): boolean
	/** The hook must catch a unit to take him anywhere (`MovesTo`). */
	public get NeedsAnchor(): boolean
	/** Where the units its hook gets to stand, none nearer in its way: a cast at one takes him there. */
	public MovesTo(caster: Unit): Nullable<readonly Vector3[]>
	/**
	 * Clockwerk's ride to the first unit a hook thrown from `from` toward `toward` meets: once the
	 * hook has flown there, as fast as it flies, until the two all but touch (`RideGap`). None with
	 * no one in its way.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** Half the hook's `speed`: it flies to the unit and takes him there as fast. */
	public get RideSpeed(): number
}
