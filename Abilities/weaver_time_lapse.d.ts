// AUTO-GENERATED - do not edit.
declare class weaver_time_lapse extends Ability implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** Time Lapse sets the health he had: nothing cuts or amplifies it. */
	public get HealIsAmplified(): boolean
	/** What Weaver had some five seconds before over what he has now; 0 for less. */
	public GetHealthRestore(target: Unit): number
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/** Its cast lays a strong dispel on Weaver: stuns and hexes go too. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** Weaver goes back where he stood some five seconds before. */
	public get MovesCaster(): boolean
	/** It takes Weaver to a spot he has been at (`MovesTo`). */
	public get NeedsAnchor(): boolean
	/** The one spot a cast going off as its cast point ends takes Weaver back to; none not seen. */
	public MovesTo(caster: Unit): readonly Vector3[]
	/** The way back at `landsAt`, wherever it is aimed. */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
}
