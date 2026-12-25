// AUTO-GENERATED - do not edit.
/**
 * Witchcraft on Death Prophet: as an attack of hers lands, `spirits` ghosts set out from her at the
 * unit it struck, each dealing `attack_damage_pct` percent of her attack damage.
 */
declare class modifier_death_prophet_witchcraft extends Modifier {
	/**
	 * The ghosts of her attacks on `victim`, those on their way and those of her next: each sets out
	 * from her as its attack lands and flies at `spirit_speed`. None while she is broken or an illusion.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
