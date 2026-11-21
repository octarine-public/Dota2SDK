// AUTO-GENERATED - do not edit.
/**
 * Through the Realm, of Aghanim's Shard, cast by Dazzle's soul during Nothl Projection: pulls his
 * body to the soul at `PullSpeed` (`modifier_dazzle_through_the_realm`), and the projection ends as
 * they meet. The game turns it down while the body is rooted or leashed.
 */
declare class dazzle_through_the_realm extends Ability {
	/** Dazzle's body the cast pulls, as the server names it; `undefined` while it names none the SDK has. */
	public get PhysicalBody(): Nullable<Unit>
	/**
	 * Units a second the body travels to the soul: Nothl Projection's `initial_travel_speed`, the
	 * speed the cast gives the pull; 0 while the SDK has no body.
	 */
	public get PullSpeed(): number
	/** Usable while the body is neither rooted nor leashed (`Unit.IsTethered`). */
	public get CanBeUsable(): boolean
}
