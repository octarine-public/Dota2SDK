// AUTO-GENERATED - do not edit.
/**
 * A spell let go as its channel ends, however far it got, its hit the stronger the longer its caster
 * channelled (`Charged`): the crack of Tame the Beasts, the root of Fortune's End.
 */
declare abstract class ChargedChannel extends Ability {
	/**
	 * Share of its channel, 0 to 1, the one under way, else the last one let go, has gone through;
	 * 1 before any.
	 */
	public get Charged(): number
}
