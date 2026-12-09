// AUTO-GENERATED - do not edit.
/**
 * The optional objective of a Dark Carnival round (`DOTADarkCarnivalGameMode.OptionalObjective`):
 * a task beside the fight, such as an escort, a rescue or a capture point.
 */
declare class DarkCarnivalOptionalObjective extends DarkCarnivalLogicEntity {
	/** How it stands; it fails when the round ends before it is done. */
	public readonly State: EDarkCarnivalOptionalObjectiveState
	/** Which creature is its VIP (`npc_dota_creature_dc.OptionalObjectiveVIPIndex`). */
	public readonly VIPIndex: number
	/**
	 * Its VIP: the captive of a rescue, the one to defend, to escort or to bring crystals to;
	 * `undefined` while none is seen.
	 */
	public get VIP(): Nullable<npc_dota_creature_dc>
}
