// AUTO-GENERATED - do not edit.
declare class viper_corrosive_skin extends Ability {
	/**
	 * The toxin it lays on an enemy that damages Viper within `max_range`: `damage` a second, a
	 * tick each second, the last as it ends `duration` after the latest hit. The first ticks a
	 * second after the first hit, at once with Aghanim's Scepter (and as Nosedive lays it). A hit
	 * renews the time but keeps the ticks' phase; the one second is not in the data. The Scepter's
	 * rise inside Nethertoxin comes on top (`TickBonus`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** With the Scepter each tick rises by up to `nethertoxin_bonus_pct` percent while Viper stands in his Nethertoxin. */
	public TickBonus(_target: Unit): number
}
