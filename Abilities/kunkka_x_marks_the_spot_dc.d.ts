// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's X Marks the Spot: Kunkka marks where he stands, cast at nothing and at once,
 * gains armor and move speed while marked (`modifier_kunkka_x_marks_the_spot_dc`) and is returned
 * to the mark after `duration`, enemies on his way back taking `return_damage`.
 */
declare class kunkka_x_marks_the_spot_dc extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_kunkka_x_marks_the_spot_dc"
	public IsBuff(): this is IBuff
	/**
	 * Its armor and speed serve the fight he stands in, and the return brings him back to where
	 * it began: cast as the fight begins, not as a nuke for the return.
	 */
	public get IsCombatBuff(): boolean
}
