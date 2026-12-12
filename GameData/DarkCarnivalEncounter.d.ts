// AUTO-GENERATED - do not edit.
/**
 * A fight or sideshow a Dark Carnival round can roll (`DarkCarnivalRound.Encounters`), from the
 * game's encounter data. The game picks one of a round's encounters when the round starts, and
 * `DOTADarkCarnivalGameMode.EncounterID` names it from then on.
 * @example
 * const id = DarkCarnivalSDK.GameMode?.EncounterID ?? -1
 * const bosses = DarkCarnivalSDK.EncounterByID(id)?.Bosses ?? []
 */
declare class DarkCarnivalEncounter {
	/** Its ID, the one `DOTADarkCarnivalGameMode.EncounterID` gives while it is on. */
	public readonly ID: number
	/** The unit names of its bosses, each once; empty for an encounter without one. */
	public readonly Bosses: readonly string[]
	/**
	 * What runs it when an entity of its own does, as for a sideshow: that entity's class, as
	 * `EntityManager.GetEntitiesByClass` takes it. `undefined` for a plain fight.
	 */
	public readonly LogicClass: Nullable<Constructor<DarkCarnivalLogicEntity>>
}
