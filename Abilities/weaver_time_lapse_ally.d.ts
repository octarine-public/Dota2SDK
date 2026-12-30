// AUTO-GENERATED - do not edit.
/**
 * Time Lapse at an ally hero, Aghanim's Scepter's: rewinds the ally as Time Lapse rewinds
 * Weaver, its cooldown shared with his.
 */
declare class weaver_time_lapse_ally extends Ability implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** Time Lapse's own: its data names none. */
	public GetBaseCastPointForLevel(level: number): number
	/** Time Lapse sets the health the ally had: nothing cuts or amplifies it. */
	public get HealIsAmplified(): boolean
	/** What the ally had some five seconds before over what `target` has now; 0 for less. */
	public GetHealthRestore(target: Unit): number
	/** Its cast lays a strong dispel on the ally: stuns and hexes go too. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** Its cast dodges the projectiles flying at the ally. */
	public get Disjoints(): boolean
	/** The ally goes back where he stood some five seconds before, at once. */
	public get MovesTarget(): boolean
	/** The way back of `target` at `landsAt`, from `toward`, where he is; none not seen. */
	public MotionOn(target: Unit, _from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
