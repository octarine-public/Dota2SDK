// AUTO-GENERATED - do not edit.
/**
 * Petrify, a Spawnlord Master's: the attack that carries it roots its target for `duration` and
 * hurts it all along. Nothing of it but the attack itself lands at once.
 */
declare class spawnlord_master_freeze extends Ability {
	/**
	 * `damage` a second over each `tick_interval` of the root; the unit's status resistance brings
	 * the ticks closer together as it shortens the root.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public get HitUnitState(): bigint
}
