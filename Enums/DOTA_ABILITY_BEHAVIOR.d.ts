// AUTO-GENERATED - do not edit.
/**
 * Behaviour flags of an ability under the game's names, as bits of a bigint. The data's
 * `AbilityBehavior` is read into `AbilityData.AbilityBehavior`, a name missing here counting as no
 * bit; `Ability.AbilityBehaviorMask` holds the flags as the ability's class reckons them, and
 * `Ability.HasBehavior` tests them.
 */
declare const DOTA_ABILITY_BEHAVIOR: {
	/**
	 * No bit: `AbilityData.AbilityBehavior` when the data names no behaviour. `HasBehavior` with
	 * it is true for every ability.
	 */
	DOTA_ABILITY_BEHAVIOR_NONE: bigint
	DOTA_ABILITY_BEHAVIOR_HIDDEN: bigint
	/**
	 * `Ability.IsPassive` answers from it. An innate with it or `DOTA_ABILITY_BEHAVIOR_INNATE_UI`
	 * and neither `FORCE_` flag sits in the innate slot (`AbilityData.InInnateSlot`).
	 */
	DOTA_ABILITY_BEHAVIOR_PASSIVE: bigint
	/**
	 * `Ability.NoTarget` answers from it; `Unit.UseSmartAbility` casts an ability with it at
	 * nothing even when it also takes a point or a unit.
	 */
	DOTA_ABILITY_BEHAVIOR_NO_TARGET: bigint
	/**
	 * With it, `Ability.CanTarget` also refuses a unit that is untargetable, or invulnerable where
	 * the target flags lack `DOTA_UNIT_TARGET_FLAG_INVULNERABLE`.
	 */
	DOTA_ABILITY_BEHAVIOR_UNIT_TARGET: bigint
	/**
	 * `Unit.UseSmartAbility` casts an ability with it at a point, an entity passed standing for
	 * its position, before it tries a unit target.
	 */
	DOTA_ABILITY_BEHAVIOR_POINT: bigint
	DOTA_ABILITY_BEHAVIOR_AOE: bigint
	/** `Ability.IsNotLearnable` answers from it. */
	DOTA_ABILITY_BEHAVIOR_NOT_LEARNABLE: bigint
	DOTA_ABILITY_BEHAVIOR_CHANNELLED: bigint
	DOTA_ABILITY_BEHAVIOR_ITEM: bigint
	/**
	 * `Unit.UseSmartAbility` with `checkToggled` toggles an ability with it on, when it is off,
	 * instead of casting it.
	 */
	DOTA_ABILITY_BEHAVIOR_TOGGLE: bigint
	/** `Ability.SkillShotType` reads an ability with it as cast at a point. */
	DOTA_ABILITY_BEHAVIOR_DIRECTIONAL: bigint
	/**
	 * A cast of an ability with it cuts no cast point short (`ExecuteOrder.BreaksCast`), and
	 * `Ability.GetCastTimeline` counts no turn to the target for it.
	 */
	DOTA_ABILITY_BEHAVIOR_IMMEDIATE: bigint
	/**
	 * `Unit.UseSmartAbility` with `checkAutoCast` switches the autocast of an ability with it on,
	 * when it is off, instead of casting it.
	 */
	DOTA_ABILITY_BEHAVIOR_AUTOCAST: bigint
	/** `Ability.SkillShotType` reads an ability with it as cast at a point. */
	DOTA_ABILITY_BEHAVIOR_OPTIONAL_UNIT_TARGET: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_ABILITY_BEHAVIOR_OPTIONAL_POINT: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_ABILITY_BEHAVIOR_OPTIONAL_NO_TARGET: bigint
	DOTA_ABILITY_BEHAVIOR_AURA: bigint
	/**
	 * `Ability.IsAttack` answers from it, and `Ability.Speed` gives an ability with it its owner's
	 * attack projectile speed.
	 */
	DOTA_ABILITY_BEHAVIOR_ATTACK: bigint
	DOTA_ABILITY_BEHAVIOR_DONT_RESUME_MOVEMENT: bigint
	/** `Ability.CanBeCastedAt` refuses an ability with it at a time its owner is still rooted. */
	DOTA_ABILITY_BEHAVIOR_ROOT_DISABLES: bigint
	DOTA_ABILITY_BEHAVIOR_UNRESTRICTED: bigint
	/** `Ability.CanBeCastedAt` lets an ability with it be cast through a stun, not a hex. */
	DOTA_ABILITY_BEHAVIOR_IGNORE_PSEUDO_QUEUE: bigint
	/**
	 * A cast of an ability with it cuts no channel short (`ExecuteOrder.BreaksChannel`), and no
	 * channel holds it back (`Unit.CastBusyTimeFor`).
	 */
	DOTA_ABILITY_BEHAVIOR_IGNORE_CHANNEL: bigint
	DOTA_ABILITY_BEHAVIOR_DONT_CANCEL_MOVEMENT: bigint
	DOTA_ABILITY_BEHAVIOR_DONT_ALERT_TARGET: bigint
	DOTA_ABILITY_BEHAVIOR_DONT_RESUME_ATTACK: bigint
	DOTA_ABILITY_BEHAVIOR_NORMAL_WHEN_STOLEN: bigint
	/** `Ability.IgnoreBackSwing` answers from it; `Ability.CastBackswing` does not read it. */
	DOTA_ABILITY_BEHAVIOR_IGNORE_BACKSWING: bigint
	DOTA_ABILITY_BEHAVIOR_RUNE_TARGET: bigint
	DOTA_ABILITY_BEHAVIOR_DONT_CANCEL_CHANNEL: bigint
	/** `Ability.SkillShotType` reads an ability with it as `Vector` unless passive or an attack. */
	DOTA_ABILITY_BEHAVIOR_VECTOR_TARGETING: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_ABILITY_BEHAVIOR_LAST_RESORT_POINT: bigint
	DOTA_ABILITY_BEHAVIOR_CAN_SELF_CAST: bigint
	DOTA_ABILITY_BEHAVIOR_SHOW_IN_GUIDES: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_ABILITY_BEHAVIOR_UNLOCKED_BY_EFFECT_INDEX: bigint
	DOTA_ABILITY_BEHAVIOR_SUPPRESS_ASSOCIATED_CONSUMABLE: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_ABILITY_BEHAVIOR_FREE_DRAW_TARGETING: bigint
	DOTA_ABILITY_BEHAVIOR_IGNORE_SILENCE: bigint
	DOTA_ABILITY_BEHAVIOR_OVERSHOOT: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_ABILITY_BEHAVIOR_IGNORE_MUTED: bigint
	DOTA_ABILITY_BEHAVIOR_ALT_CASTABLE: bigint
	DOTA_ABILITY_BEHAVIOR_SKIP_FOR_KEYBINDS: bigint
	/**
	 * `Ability.IsUIInnate` answers from it. An innate with it or `DOTA_ABILITY_BEHAVIOR_PASSIVE`
	 * and neither `FORCE_` flag sits in the innate slot (`AbilityData.InInnateSlot`), where
	 * `ImageData.GetSpellTexture` gives it the innate icon unless `AbilityData.ShouldBeDrawable`
	 * holds its name.
	 */
	DOTA_ABILITY_BEHAVIOR_INNATE_UI: bigint
	DOTA_ABILITY_BEHAVIOR_UNSWAPPABLE: bigint
	/**
	 * An ability with it triggers no spell block (`Ability.TriggersSpellBlock`) unless its class
	 * decides otherwise.
	 */
	DOTA_ABILITY_BEHAVIOR_DONT_PROC_OTHER_ABILITIES: bigint
	DOTA_ABILITY_BEHAVIOR_IGNORE_INVISIBLE: bigint
	DOTA_ABILITY_BEHAVIOR_AFFECTED_BY_MUTE: bigint
	DOTA_ABILITY_BEHAVIOR_IS_FAKE_ITEM: bigint
	/**
	 * Keeps an innate out of the innate slot (`AbilityData.InInnateSlot`), so
	 * `ImageData.GetSpellTexture` gives it its own icon.
	 */
	DOTA_ABILITY_BEHAVIOR_FORCE_NO_INNATE_UI: bigint
	/**
	 * Keeps an innate out of the innate slot (`AbilityData.InInnateSlot`), so
	 * `ImageData.GetSpellTexture` gives it its own icon.
	 */
	DOTA_ABILITY_BEHAVIOR_FORCE_KEYBIND: bigint
	/** No entry of the game's `scripts/npc` files names it. */
	DOTA_ABILITY_BEHAVIOR_ITEM_IMBUE: bigint
	DOTA_ABILITY_BEHAVIOR_HAS_DETAILS_UI: bigint
	/**
	 * A spell that takes a key of its own whatever slot it sits in: Invoker's invoked spells,
	 * Kez's and Largo's sets.
	 */
	DOTA_ABILITY_BEHAVIOR_DIRECT_KEYBIND: bigint
}
/** Several `DOTA_ABILITY_BEHAVIOR` flags OR-ed into one bigint; `hasMask` tests them. */
type DOTA_ABILITY_BEHAVIOR = bigint
