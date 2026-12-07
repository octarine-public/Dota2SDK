// AUTO-GENERATED - do not edit.
/**
 * One of Largo's three songs (Fight Song, Double Time, Good Vibrations), strummed on the beat of
 * Amphibian Rhapsody (`largo_amphibian_rhapsody.OnBeatAt`) round him. Each strum on the beat adds
 * a stack of groove (`modifier_largo_groovin`), and each stack makes the songs cheaper.
 */
declare class largo_song_extends extends Ability {
	/** Stacks of groove on its owner (`modifier_largo_groovin`); 0 with none. */
	public get GrooveStacks(): number
	/**
	 * Mana cost before its owner's reductions: its data's at its level less
	 * `song_cost_reduction_per_stack` for each stack of groove (`GrooveStacks`). Only the songs get
	 * this cut, not Largo's items or other abilities. `NetworkedManaCost` is left out: it lags
	 * behind the groove and can hold the cost of stacks already gone.
	 */
	public get BaseManaCost(): number
	/** The radius round Largo it takes, the rhapsody's. */
	public GetBaseAOERadiusForLevel(level: number): number
}
