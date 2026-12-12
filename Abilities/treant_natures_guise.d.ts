// AUTO-GENERATED - do not edit.
/**
 * Nature's Guise: Treant Protector moves faster with a standing tree within `AOERadius` of him,
 * and cast there it makes him invisible for as long as one is. With no tree in reach the
 * invisibility has `GraceTime` left, and a tree in reach again before it runs out keeps it
 * (`CrossWalk`, `TreesAround`).
 */
declare class treant_natures_guise extends Ability {
	public get IsInvisibility(): boolean
	/** Seconds the invisibility lasts with no tree in reach (`grace_time`). */
	public get GraceTime(): number
	/**
	 * Units Treant Protector walks with no tree in reach before the invisibility ends: his speed
	 * there over a whole `GraceTime`.
	 */
	public get FreeWalk(): number
	/**
	 * Units of open ground between the reach of two trees Treant Protector crosses with the
	 * invisibility kept: a server tick short of {@link FreeWalk}.
	 */
	public get CrossWalk(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The standing trees round Treant Protector, written into `out`: those he is in reach of first,
	 * then the others within `around` units of him, and the open ground he crosses from where he
	 * stands with the invisibility kept.
	 * @example
	 * const trees = guise.TreesAround(500, new GuiseTrees())
	 */
	public TreesAround(around: number, out: GuiseTrees): GuiseTrees
}
