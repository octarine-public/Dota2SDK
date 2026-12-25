// AUTO-GENERATED - do not edit.
/** On the Side Gunner of Gyrocopter: every `sidegunner_fire_rate` it attacks a unit in its reach for him. */
declare class modifier_gyrocopter_side_gunner extends Modifier {
	/** Notes a shot for the Gyrocopter of index `gyro` that struck the unit of index `victim` now. */
	public static Shot(gyro: number, victim: number): void
	/** Forgets every shot: the game is over. */
	public static Forget(): void
	/**
	 * Its next shot at `victim`, `sidegunner_fire_rate` after the last one that struck it, up to two
	 * server ticks more as the flights differ, while it stands in reach: none at the lowest roll, as
	 * the gunner may take another.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
