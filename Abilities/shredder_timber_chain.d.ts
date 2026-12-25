// AUTO-GENERATED - do not edit.
/**
 * Timber Chain: the chain flies its whole range the way it is cast, whatever point it is cast at,
 * and latches the first living tree within `LatchRadius` of its line; Timbersaw is pulled onto
 * the tree, harming every enemy within its radius of his way. With no tree on its line the chain
 * comes back and the cast is spent for nothing.
 */
declare class shredder_timber_chain extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** How near the chain's line a tree is for the chain to latch it: the data's `chain_radius`. */
	public get LatchRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** Whether Timbersaw's chain is on its way to a tree, its pull still to come. */
	public get ChainFlies(): boolean
	/** For an enemy's chain in its cast point, the seconds it flies to its tree (`AimedTree`) before the pull. */
	public get ActivationDelay(): number
	/**
	 * An enemy's chain in its cast point pulls him past no one beyond the tree it latches, or with
	 * none before him; one that has gone off, no one but while it flies to a tree or he rides.
	 */
	public TargetsAt(target: Unit, time: number): boolean
	/**
	 * The chain is cast at the tree whose pull takes Timbersaw past the target (`ChainTree`); with
	 * none, it comes back having hit no one, so such a cast cannot hit.
	 */
	public ModifyOutput(output: PredictionOutput): void
	/**
	 * The chain on its way pulls him to its tree from wherever he is set down meanwhile. A return
	 * landing once it pulls ends the pull: only its flight keeps the course (`GuardDuration`).
	 */
	public get KeepsCourse(): boolean
	/** Cast to keep his course, it goes at the farthest tree it latches (`FarthestTree`). */
	public StatesSpotOf(_caster: Unit): Nullable<Vector3>
	/** Seconds the chain flies to the farthest tree it latches; 0 with none. */
	public GuardDuration(target: Unit): number
	/**
	 * The farthest tree in range that a chain cast at it latches, no other before it on its line;
	 * none without one.
	 * @example
	 * const tree = chain.FarthestTree()
	 * if (tree !== undefined) {
	 * 	chain.UseAbility(tree.Position)
	 * }
	 */
	public FarthestTree(): Nullable<Tree | TempTree>
	/**
	 * The tree a chain cast at it latches whose pull takes Timbersaw within the chain's radius of
	 * `position` on his way; of such, the one nearest `position`, where he lands, or none. Cast at
	 * another tree, the chain may latch one before it on its line: the tree returned is the one
	 * latched. Map trees and temporary ones (a Sprout's) count alike.
	 * @example
	 * const tree = chain.ChainTree(enemy.Position)
	 * if (tree !== undefined) {
	 * 	chain.UseAbility(tree.Position)
	 * }
	 */
	public ChainTree(position: Vector3): Nullable<Tree | TempTree>
}
