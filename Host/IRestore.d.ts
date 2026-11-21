// AUTO-GENERATED - do not edit.
/** Whom a restore reaches and how fast: what `IHealthRestore` and `IManaRestore` share. */
declare interface IRestore {
	/** Whether it restores an allied unit other than its caster. */
	readonly RestoresAlly: boolean
	/** Whether it restores its caster. */
	readonly RestoresSelf: boolean
	/** Whether the whole of it comes at once rather than over time. */
	readonly InstantRestore: boolean
}
