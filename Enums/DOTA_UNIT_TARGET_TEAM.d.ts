// AUTO-GENERATED - do not edit.
/**
 * The teams an ability targets under the game's names, as bits of a bigint. The data's
 * `AbilityUnitTargetTeam` is read into `AbilityData.TargetTeam`, a name missing here counting as
 * no bit; `Ability.TargetTeamMask` holds the teams as the ability's class reckons them
 * (`Ability.TargetTeamOf`), `Ability.HasTargetTeam` tests them and `Ability.MayAimAt` applies them.
 */
declare const DOTA_UNIT_TARGET_TEAM: {
	/**
	 * No bit: `AbilityData.TargetTeam` when the data names no team. With no team,
	 * `Ability.MayAimAt` takes enemies only.
	 */
	DOTA_UNIT_TARGET_TEAM_NONE: bigint
	/** `Ability.MayAimAt` takes the caster's allies with it, the caster included. */
	DOTA_UNIT_TARGET_TEAM_FRIENDLY: bigint
	/** `Ability.MayAimAt` takes any unit of another team with it, neutrals included. */
	DOTA_UNIT_TARGET_TEAM_ENEMY: bigint
	/**
	 * `DOTA_UNIT_TARGET_TEAM_FRIENDLY | DOTA_UNIT_TARGET_TEAM_ENEMY`: `HasTargetTeam` with it asks
	 * for both.
	 */
	DOTA_UNIT_TARGET_TEAM_BOTH: bigint
	/** `Ability.MayAimAt` takes any unit but the caster with it. */
	DOTA_UNIT_TARGET_TEAM_CUSTOM: bigint
}
/** Several `DOTA_UNIT_TARGET_TEAM` bits OR-ed into one bigint; `hasMask` tests them. */
type DOTA_UNIT_TARGET_TEAM = bigint
