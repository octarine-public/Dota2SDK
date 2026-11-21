// AUTO-GENERATED - do not edit.
/**
 * A modifier its class files as its parent's channelling, such as Fiend's Gate's warp or
 * Burning Barrage; `Modifier.IsChannel` narrows to it.
 */
declare interface IChannel {
	/** The modifier's own name. */
	readonly ChannelModifierName: string
	/**
	 * Whether it is a channelling now: always for most classes, for some only in a state of
	 * theirs.
	 */
	IsChannel(): this is IChannel
}
