// AUTO-GENERATED - do not edit.
/**
 * Bloodlust: Ogre Magi drives an ally into a frenzy of attack and movement speed for `duration`,
 * himself first, with `self_bonus` more attack speed on him. A buff cast at a unit of his side.
 */
declare class ogre_magi_bloodlust extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_ogre_magi_bloodlust"
	public IsBuff(): this is IBuff
	/**
	 * Its movement speed serves the walk into Fireblast's 525 and its attack speed the swings after
	 * the stuns: cast as the fight begins.
	 */
	public get IsCombatBuff(): boolean
}
