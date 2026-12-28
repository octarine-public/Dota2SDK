// AUTO-GENERATED - do not edit.
declare class modifier_monkey_king_bounce_leap extends StatModifier {
	public get InvisibilityLevel(): number
	public get DeltaZ(): number
	/**
	 * The leap stuns Monkey King and flies him, and both end as he lands. Declared, as he lands on
	 * a tree out of sight (`modifier_monkey_king_tree_dance_hidden`) and the game goes on showing
	 * the states of the leap: undeclared, its stun stayed on him for as long as he sat there.
	 */
	public get States(): Nullable<bigint>
	/**
	 * Tree Dance's leap: straight at the tree in its way, step after step of its first (taken in
	 * the tick the modifier comes) until the step that passes the tree's middle; neither pace nor
	 * time is the data's. The tree is the one within the ability's `range` nearest the line of the
	 * leap. Primal Spring's leap comes by the same modifier, at about `spring_leap_speed`, to a
	 * point shown only as it lands: a first step nearer that pace than `leap_speed` is told apart,
	 * and nothing is laid for it.
	 */
	public CreateMotion(): Nullable<Motion>
	/** His own leap, at a tree or, by Primal Spring, at the ground. */
	public get IsOwnLeap(): boolean
	public get IsPurgable(): boolean
}
