// AUTO-GENERATED - do not edit.
/** An optional objective of a Dark Carnival round: hold a point until it is captured. */
declare class DarkCarnivalCapturePointObjective extends DarkCarnivalOptionalObjective {
	/** How far the capture has come. */
	public readonly Progress: number
	/** How many heroes stand on the point. */
	public readonly HeroesInside: number
	/** The players whose heroes are on the point, a bit for each player ID. */
	public readonly HeroesInsidePlayerMask: number
	/** The point to stand on, where its VIP stands; `undefined` while it is not seen. */
	public get Point(): Nullable<Unit>
}
