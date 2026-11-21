// AUTO-GENERATED - do not edit.
/**
 * The kinds of unit an ability targets under the game's names, as bits of a bigint. The data's
 * `AbilityUnitTargetType` is read into `AbilityData.TargetType`, a name missing here counting as
 * no bit; `Ability.TargetTypeMask` holds the kinds as the ability's class reckons them
 * (`Ability.TargetTypeOf`), and `Ability.HasTargetType` tests them.
 */
declare const DOTA_UNIT_TARGET_TYPE: {
	/**
	 * No bit: `AbilityData.TargetType` when the data names no type. With no type,
	 * `Ability.CanTarget` lets any unit but a building pass its type check.
	 */
	DOTA_UNIT_TARGET_NONE: bigint
	DOTA_UNIT_TARGET_HERO: bigint
	DOTA_UNIT_TARGET_CREEP: bigint
	DOTA_UNIT_TARGET_BUILDING: bigint
	/**
	 * What `Ability.CanTarget` asks of a courier. No entry of the game's `scripts/npc` files names
	 * it alone: `DOTA_UNIT_TARGET_BASIC` holds it.
	 */
	DOTA_UNIT_TARGET_COURIER: bigint
	/**
	 * `DOTA_UNIT_TARGET_HERO | DOTA_UNIT_TARGET_CREEP | DOTA_UNIT_TARGET_COURIER`. No entry of the
	 * game's `scripts/npc` files names it.
	 */
	DOTA_UNIT_TARGET_HEROES_AND_CREEPS: bigint
	/**
	 * What `Ability.CanTarget` asks of a unit that is no hero, creep, building or courier. No entry
	 * of the game's `scripts/npc` files names it.
	 */
	DOTA_UNIT_TARGET_OTHER: bigint
	/**
	 * The hero, creep, building, courier and other bits, without `DOTA_UNIT_TARGET_TREE`,
	 * `DOTA_UNIT_TARGET_CUSTOM` and `DOTA_UNIT_TARGET_SELF`. No entry of the game's `scripts/npc`
	 * files names it.
	 */
	DOTA_UNIT_TARGET_ALL: bigint
	DOTA_UNIT_TARGET_TREE: bigint
	/** With it, `Ability.CanTarget` lets any hero or creep but the caster pass its type check. */
	DOTA_UNIT_TARGET_CUSTOM: bigint
	/**
	 * With it, `Ability.CanTarget` lets the caster pass its type check, and `Ability.MayAimAt` its
	 * team check unless the ability names no team.
	 */
	DOTA_UNIT_TARGET_SELF: bigint
	/**
	 * `DOTA_UNIT_TARGET_CREEP | DOTA_UNIT_TARGET_COURIER`: `HasTargetType` with it asks for both.
	 */
	DOTA_UNIT_TARGET_BASIC: bigint
}
/** Several `DOTA_UNIT_TARGET_TYPE` bits OR-ed into one bigint; `hasMask` tests them. */
type DOTA_UNIT_TARGET_TYPE = bigint
