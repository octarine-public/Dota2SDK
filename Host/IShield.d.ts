// AUTO-GENERATED - do not edit.
/**
 * A shield, as its class files it: a modifier that is one, or an ability or item that lays
 * one. `Modifier.IsShield` and `Ability.IsShield` narrow to it.
 */
declare interface IShield {
	/** Name of the shield modifier: as a rule a modifier's own, on an ability the one it lays. */
	readonly ShieldModifierName: string
	/**
	 * Whether it shields now: always for most classes, for some only in a state of theirs, such
	 * as with stacks on or an upgrade owned.
	 */
	IsShield(): this is IShield
}
