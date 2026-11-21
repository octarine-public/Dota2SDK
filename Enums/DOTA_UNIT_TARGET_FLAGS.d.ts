// AUTO-GENERATED - do not edit.
/**
 * Target flags of an ability under the game's names, as bits of a bigint. The data's
 * `AbilityUnitTargetFlags` is read into `AbilityData.TargetFlags`, a name missing here counting
 * as no bit; `Ability.TargetFlagsMask` holds the flags as the ability's class reckons them, and
 * `Ability.HasTargetFlags` and `Modifier.HasTargetFlags` test them.
 */
declare const DOTA_UNIT_TARGET_FLAGS: {
	/**
	 * No bit: `AbilityData.TargetFlags` when the data names no flags. `HasTargetFlags` with it is
	 * true for every ability.
	 */
	DOTA_UNIT_TARGET_FLAG_NONE: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_RANGED_ONLY: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_MELEE_ONLY: bigint
	DOTA_UNIT_TARGET_FLAG_DEAD: bigint
	/**
	 * `Modifier.PiercesDebuffImmunity` holds for a modifier whose ability carries it;
	 * `Ability.CanTarget` goes by `Ability.AbilityImmunityType` instead.
	 */
	DOTA_UNIT_TARGET_FLAG_MAGIC_IMMUNE_ENEMIES: bigint
	DOTA_UNIT_TARGET_FLAG_NOT_MAGIC_IMMUNE_ALLIES: bigint
	/**
	 * `Ability.HitsInvulnerable` reads it, and with it `Ability.CanTarget` lets an invulnerable
	 * unit through for a cast at a unit.
	 */
	DOTA_UNIT_TARGET_FLAG_INVULNERABLE: bigint
	DOTA_UNIT_TARGET_FLAG_FOW_VISIBLE: bigint
	DOTA_UNIT_TARGET_FLAG_NO_INVIS: bigint
	/**
	 * `DOTA_UNIT_TARGET_FLAG_FOW_VISIBLE | DOTA_UNIT_TARGET_FLAG_NO_INVIS`: `HasTargetFlags` with
	 * it asks for both. No entry of the game's `scripts/npc` files names it.
	 */
	DOTA_UNIT_TARGET_FLAG_CAN_BE_SEEN: bigint
	/**
	 * With it, `Ability.CanTarget`, `Ability.CanHitAt` and `Ability.TargetsAt` refuse a unit the
	 * game counts an ancient (`Unit.IsAncient`).
	 */
	DOTA_UNIT_TARGET_FLAG_NOT_ANCIENTS: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_PLAYER_CONTROLLED: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_NOT_DOMINATED: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_NOT_SUMMONED: bigint
	/**
	 * With it, `Ability.CanTarget` refuses an illusion. No entry of the game's `scripts/npc` files
	 * names it.
	 */
	DOTA_UNIT_TARGET_FLAG_NOT_ILLUSIONS: bigint
	/** With it, `Ability.CanTarget` refuses a unit immune to attacks (`Unit.IsAttackImmune`). */
	DOTA_UNIT_TARGET_FLAG_NOT_ATTACK_IMMUNE: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_MANA_ONLY: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_CHECK_DISABLE_HELP: bigint
	DOTA_UNIT_TARGET_FLAG_NOT_CREEP_HERO: bigint
	DOTA_UNIT_TARGET_FLAG_OUT_OF_WORLD: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_NOT_NIGHTMARED: bigint
	DOTA_UNIT_TARGET_FLAG_PREFER_ENEMIES: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_UNIT_TARGET_FLAG_RESPECT_OBSTRUCTIONS: bigint
}
/** Several `DOTA_UNIT_TARGET_FLAGS` flags OR-ed into one bigint; `hasMask` tests them. */
type DOTA_UNIT_TARGET_FLAGS = bigint
