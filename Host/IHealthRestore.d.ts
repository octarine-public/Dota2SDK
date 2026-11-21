// AUTO-GENERATED - do not edit.
/**
 * An ability or item that restores health, saying how much; `Ability.IsHealthRestore` narrows
 * to it.
 */
declare interface IHealthRestore<Unit> extends IRestore {
	/**
	 * Name of the modifier it puts on the unit it heals; `undefined` where its class names none.
	 */
	readonly HealthRestoreModifierName?: Nullable<string>
	/** Always true: every class that implements it files itself so. */
	IsHealthRestore(): this is IHealthRestore<Unit>
	/** Health one use gives `target`, the whole of it for a restore over time. */
	GetHealthRestore(target: Unit): number
}
