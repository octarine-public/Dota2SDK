// AUTO-GENERATED - do not edit.
declare class skeleton_king_bone_guard extends Ability {
	/**
	 * How many skeletons a cast raises now: the charges Wraith King gathered by kills, the stacks
	 * of his `modifier_skeleton_king_bone_guard`, but no fewer than `min_skeleton_spawn` (a
	 * talent's). At none the cast still spends its mana and its cooldown and raises nothing.
	 * @example
	 * const worthIt = boneGuard.SkeletonCount > 0
	 */
	public get SkeletonCount(): number
}
