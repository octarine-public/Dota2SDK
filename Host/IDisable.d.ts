// AUTO-GENERATED - do not edit.
/**
 * A modifier its class files as a disable, such as a stun or a fear; `Modifier.IsDisable`
 * narrows to it.
 */
declare interface IDisable {
	/** The modifier's own name. */
	readonly DebuffModifierName: string
	/** Whether it disables now: always for most classes, for some only in a state of theirs. */
	IsDisable(): this is IDisable
}
