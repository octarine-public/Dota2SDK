// AUTO-GENERATED - do not edit.
/**
 * One unit's shields as a forecast spends them blow by blow (`IDamageContext.Shields`): `Fill`
 * reads what is left of each as it stands, and each blow takes off what it blocks (`Take`), so a
 * later one finds less. Blows are spent in the order the forecast takes them, not as they land.
 * A kind's own pool adds to the larger of `Total` and the block of each blow (`Each`,
 * `Decaying`), and is assumed to be spent first.
 */
declare class ShieldLedger {
	/** What is left of the pools taking any damage, the block of each blow among them. */
	public Total: number
	/** What is left of those taking magical damage alone - a Pipe's barrier. */
	public Magical: number
	/** What is left of those taking physical damage alone - a Crystal Nova barrier. */
	public Physical: number
	/** The block of each blow alone, taking any damage - Meat Shield's: never spent. */
	public Each: number
	/**
	 * What is left of the largest block of each blow that falls with every blow it blocks
	 * (Living Armor's, `Modifier.BlockLossPerHit`).
	 */
	public Decaying: number
	/** What each blow `Decaying` blocks takes off it. */
	public DecayLoss: number
	/** Game time the last pool of `Total` ends; `Infinity` for one without an end. */
	public TotalUntil: number
	/** Game time the last pool of `Magical` ends; `Infinity` for one without an end. */
	public MagicalUntil: number
	/** Game time the last pool of `Physical` ends; `Infinity` for one without an end. */
	public PhysicalUntil: number
	/** Game time the last block of `Each` ends; `Infinity` for one without an end. */
	public EachUntil: number
	/** Game time the `Decaying` block ends; `Infinity` for one without an end. */
	public DecayUntil: number
	/** Damage they took off the blows so far. */
	public Absorbed: number
	/**
	 * Whether a pool took part of the last blow (`Take`), so the blow deals its whole part less
	 * what was taken; after a block of each blow alone, what is left is rounded up instead.
	 */
	public Pooled: boolean
	/** Reads the shields of `target` as they stand: nothing taken off them yet. */
	public Fill(target: Unit): this
	/** Takes what is left of `other`'s shields as its own. */
	public CopyFrom(other: ShieldLedger): this
	/**
	 * What the shields take off a blow of `type` landing at game time `at`, as they are left then:
	 * no more than `block`, and no more than they still give. They lose the whole part of `block`,
	 * at most what they take, as the game takes it off them.
	 * @param block What the shields as they stand take off the blow, no more than the blow.
	 */
	public Take(block: number, type: DAMAGE_TYPES, at: number): number
}
