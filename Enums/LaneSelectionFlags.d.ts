// AUTO-GENERATED - do not edit.
/**
 * The lanes and roles a player picked, a bit each; `Core` is the three lanes, `SUPPORT` both
 * supports (`PlayerCustomData.LaneSelectionFlags`, `PlayerTeamData.LaneSelectionFlags`,
 * `PlayerTeamData.PlayerDraftPreferredRoles`).
 */
declare const enum LaneSelectionFlags {
	None = 0,
	SAFE_LANE = 1,
	OFF_LANE = 2,
	MID_LANE = 4,
	Core = 7,
	SOFT_SUPPORT = 8,
	HARD_SUPPORT = 16,
	SUPPORT = 24,
	ALL = 31
}
