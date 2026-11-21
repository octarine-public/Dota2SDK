// AUTO-GENERATED - do not edit.
/**
 * A buff, as its class files it: a modifier that is one, or an ability or item whose effect is
 * one. `Modifier.IsBuff` and `Ability.IsBuff` narrow to it.
 */
declare interface IBuff {
	/** Name of the buff modifier: as a rule a modifier's own, on an ability the one it lays. */
	readonly BuffModifierName: string
	/**
	 * Whether it is a buff now: always for most classes, for some only in a state of theirs, such
	 * as with stacks on or an upgrade owned.
	 */
	IsBuff(): this is IBuff
}
