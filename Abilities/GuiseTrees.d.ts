// AUTO-GENERATED - do not edit.
/**
 * The standing trees round Treant Protector under Nature's Guise, as
 * `treant_natures_guise.TreesAround` fills it: those holding his invisibility and the others near.
 * @example
 * const trees = guise.TreesAround(500, new GuiseTrees())
 */
declare class GuiseTrees {
	/**
	 * The standing trees round Treant Protector: first the {@link Held} of them he is in reach of
	 * now, then the others within the distance `TreesAround` was asked to list them.
	 */
	public readonly Trees: (Tree | TempTree)[]
	/** How many of {@link Trees}, counted from the first, Treant Protector is in reach of now. */
	public Held: number
	/**
	 * Units of open ground Treant Protector crosses from where he stands to the reach of a tree
	 * with the invisibility kept: by the time it has left when he is in reach of no tree, by a
	 * whole `GraceTime` otherwise - `treant_natures_guise.CrossWalk`.
	 */
	public Spare: number
}
