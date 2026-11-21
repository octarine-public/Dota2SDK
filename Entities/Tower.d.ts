// AUTO-GENERATED - do not edit.
/**
 * A tower (`CDOTA_BaseNPC_Tower`). Sets `IsTower`; `Target` is {@link TowerAttackTarget} and
 * `IsAttacking` whether it has one, and `IsDeniable` holds at 10% health or less.
 */
declare class Tower extends Building {
	public readonly Index: number
	public get Target(): Nullable<Unit>
	/**
	 * The unit the tower attacks, as the server sends it; `undefined` while it attacks none or
	 * this client has no entity for that unit.
	 */
	public get TowerAttackTarget(): Nullable<Unit>
	public get IsDeniable(): boolean
}
