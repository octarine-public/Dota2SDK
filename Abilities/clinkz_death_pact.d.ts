// AUTO-GENERATED - do not edit.
/**
 * Death Pact: Clinkz consumes an enemy creep or a Skeleton Archer of his side and gains
 * `health_gain` health and max health for `duration`. The data names no target team or type: the
 * game refuses a cast at an enemy hero and takes one at his own archer.
 */
declare class clinkz_death_pact extends Ability implements IBuff, IHealthRestore<Unit> {
	public readonly BuffModifierName = "modifier_clinkz_death_pact"
	public IsBuff(): this is IBuff
	/** Cast from Skeleton Walk, it keeps Clinkz hidden ("Does not take Clinkz out of Skeleton Walk"). */
	public get KeepsInvisibility(): boolean
	/**
	 * Whether it may be cast at `unit`: a Skeleton Archer of its caster's side, or an enemy creep
	 * of `creep_level` at most that is not an ancient, and either one alive, targetable and not
	 * invulnerable. The data names no team, which the base reads as enemies only.
	 * @example
	 * const victim = archers.find(archer => pact.CanTarget(archer))
	 */
	public CanTarget(unit: Unit): boolean
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** `health_gain` for Clinkz, with one to consume in reach (`StatesTargetOf`). */
	public GetHealthRestore(target: Unit): number
	/** The nearest archer or creep in his cast range he may consume. */
	public StatesTargetOf(caster: Unit): Nullable<Unit>
}
