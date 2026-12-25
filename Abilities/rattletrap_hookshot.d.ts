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
}
