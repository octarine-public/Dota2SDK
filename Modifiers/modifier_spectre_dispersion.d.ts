// AUTO-GENERATED - do not edit.
declare class modifier_spectre_dispersion extends Modifier {
	public PostDataUpdate(): void
	/**
	 * What it takes off a hit sends back at `source` as pure damage - the whole of it within
	 * `min_radius` of Spectre, less as `source` stands farther, none from `max_radius` on: the
	 * share of the damage Spectre would take beside it. It comes with no damage event.
	 */
	public DamageReturnedTo(source: Unit, raw: number, damageType: DAMAGE_TYPES): number
	/**
	 * What every hurt on its way to Spectre within `horizon` seconds sends at `victim` in reach
	 * (`max_radius`) as it lands, whoever deals it - `victim`'s own hurts are told apart
	 * (`Unit.OwnAttackHits`), and damage sent back is not sent on.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/** Pure, whatever the hit was. */
	public ReturnedType(_damageType: DAMAGE_TYPES): DAMAGE_TYPES
}
