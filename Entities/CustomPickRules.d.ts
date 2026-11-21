// AUTO-GENERATED - do not edit.
/**
 * The hero pick rules of a custom game: whether heroes are being banned or picked, and how many
 * bans each team has.
 */
declare class CCustomHeroPickRules extends Entity {
	/** Whether heroes are being banned or picked now. */
	public Phase: DOTACustomHeroPickRulesPhase
	/** How many heroes each team may ban. */
	public NumBansPerTeam: number
	/** When the current {@link Phase} began, as the server sends it. */
	public EnterTime: number
}
