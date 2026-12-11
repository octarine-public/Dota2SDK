// AUTO-GENERATED - do not edit.
/**
 * Axe's Culling Blade in Dark Carnival: he leaps to the point it is cast at, `leap_speed` fast and
 * its cast range far at most, and strikes `leap_radius` round where he lands.
 */
declare class axe_culling_blade_dc extends Ability {
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its cast moves its caster: Axe leaps to the point. */
	public get MovesCaster(): boolean
	/** The leap cast from `from` at `toward`, starting at `landsAt`: `leap_speed` fast to the point, its cast range that way at most. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
