// AUTO-GENERATED - do not edit.
/**
 * The Howling Mass: after a cast point of a second and `transform_duration` more, Bex rolls as a
 * mass of tentacles for `duration`, burning the enemies within `damage_radius` every
 * `damage_tick_rate`; Engorge comes in its place on the bar for that time. Bex holds
 * `modifier_bex_howling_mass` for `transform_duration` and `duration` together.
 */
declare class bex_howling_mass extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** The transformation before the mass rolls: `transform_duration`. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** Whether Bex rolls as the mass now. */
	public get IsRolling(): boolean
}
