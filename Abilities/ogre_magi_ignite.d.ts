// AUTO-GENERATED - do not edit.
declare class ogre_magi_ignite extends Ability {
	public get ProjectileAttachment(): string
	/**
	 * Ignite deals its damage only as it burns: `burn_damage` each second, the first as it lands,
	 * the last as `duration` runs out. Its ticks are the server's, not in the data: the first comes
	 * 0.1 s after the burn is laid, counted here as it lands, then one every 1 s. A further landing
	 * on a burning unit (a multicast's, or the other unit a cast sets alight) ticks as it lands,
	 * runs the ticks on from it and adds `duration` to the burn: the modifier the game sends
	 * carries that (`Modifier.DamageUntil`), a cast's forecast only the one landing it surely has.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseSpeedForLevel(level: number): number
}
