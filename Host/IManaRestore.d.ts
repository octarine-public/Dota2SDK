// AUTO-GENERATED - do not edit.
/**
 * An ability or item that restores mana, saying how much; `Ability.IsManaRestore` narrows to
 * it.
 */
declare interface IManaRestore<Unit> extends IRestore {
	/**
	 * Name of the modifier it puts on the unit it restores; `undefined` where its class names
	 * none.
	 */
	readonly ManaRestoreModifierName?: Nullable<string>
	/** Always true: every class that implements it files itself so. */
	IsManaRestore(): this is IManaRestore<Unit>
	/** Mana one use gives `target`, the whole of it for a restore over time. */
	GetManaRestore(target: Unit): number
}
